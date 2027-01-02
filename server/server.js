const express = require('express');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const Database = require('better-sqlite3');
const nodemailer = require('nodemailer');
const crypto = require('node:crypto');
const path = require('node:path');
const fs = require('node:fs');

try { process.loadEnvFile(path.join(__dirname, '.env')); } catch { /* use variables set by the host */ }

const app = express();
const PORT = Number(process.env.PORT || 3000);
const ROOT = path.resolve(__dirname, '..');
const DB_PATH = path.resolve(__dirname, process.env.DB_PATH || './data/mda-enquiries.sqlite');
const ADMIN_USER = process.env.ADMIN_USER || 'admin';
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD;
const SESSION_SECRET = process.env.SESSION_SECRET;
const EMAIL_TO = process.env.ENQUIRY_TO || 'mdaexporters.com@mdaexporters.com';

if (!ADMIN_PASSWORD || ADMIN_PASSWORD.length < 14 || ADMIN_PASSWORD.startsWith('replace-with')) throw new Error('Set ADMIN_PASSWORD to a strong password of at least 14 characters.');
if (!SESSION_SECRET || SESSION_SECRET.length < 32 || SESSION_SECRET.startsWith('replace-with')) throw new Error('Set SESSION_SECRET to a random secret of at least 32 characters.');

fs.mkdirSync(path.dirname(DB_PATH), {recursive:true});
const db = new Database(DB_PATH);
db.pragma('journal_mode = WAL');
db.exec(`CREATE TABLE IF NOT EXISTS enquiries (
 id INTEGER PRIMARY KEY AUTOINCREMENT,
 created_at TEXT NOT NULL DEFAULT (datetime('now')),
 name TEXT NOT NULL, email TEXT NOT NULL, company TEXT, country TEXT,
 category TEXT NOT NULL, message TEXT NOT NULL,
 status TEXT NOT NULL DEFAULT 'New',
 notes TEXT NOT NULL DEFAULT ''
)`);
// Add the newer columns to databases made by the earlier version.
const EXTRA = {quantity:100, port:100, needed:60, design:300};
const have = new Set(db.prepare('PRAGMA table_info(enquiries)').all().map(c => c.name));
for (const c of Object.keys(EXTRA)) if (!have.has(c)) db.exec(`ALTER TABLE enquiries ADD COLUMN ${c} TEXT NOT NULL DEFAULT ''`);
const insert = db.prepare(`INSERT INTO enquiries (name,email,company,country,category,message,quantity,port,needed,design) VALUES (@name,@email,@company,@country,@category,@message,@quantity,@port,@needed,@design)`);
const getAll = db.prepare('SELECT * FROM enquiries ORDER BY id DESC');
const getOne = db.prepare('SELECT * FROM enquiries WHERE id=?');
const updateLead = db.prepare('UPDATE enquiries SET status=?, notes=? WHERE id=?');

const allowedCategories = new Set(['Printed Bedding Linens','Puffs & Ottomans','Shaped Cushion Covers','Table Covers','Table Runners','Throws','Multiple categories','Other / Not sure yet']);
const statuses = new Set(['New','Contacted','Qualified','Quoted','Won','Lost']);
const cookieName = 'mda_admin';
const safeEqual = (a,b) => { const aa=Buffer.from(a); const bb=Buffer.from(b); return aa.length===bb.length && crypto.timingSafeEqual(aa,bb); };
const sign = value => crypto.createHmac('sha256', SESSION_SECRET).update(value).digest('hex');
const makeCookie = username => { const payload=Buffer.from(JSON.stringify({u:username,exp:Date.now()+8*60*60*1000})).toString('base64url'); return payload+'.'+sign(payload); };
const isAuthed = req => {
 const raw=(req.headers.cookie||'').split(';').map(x=>x.trim()).find(x=>x.startsWith(cookieName+'='));
 if(!raw) return false;
 const value=decodeURIComponent(raw.slice(cookieName.length+1)); const parts=value.split('.');
 if(parts.length!==2 || !safeEqual(sign(parts[0]),parts[1])) return false;
 try { const data=JSON.parse(Buffer.from(parts[0],'base64url').toString()); return data.u===ADMIN_USER && data.exp>Date.now(); } catch { return false; }
};
const requireAuth=(req,res,next)=>isAuthed(req)?next():res.status(401).json({error:'Please sign in again.'});

app.disable('x-powered-by');
if (process.env.TRUST_PROXY) app.set('trust proxy', Number(process.env.TRUST_PROXY)); // 1 behind one host proxy
app.use(helmet({
 contentSecurityPolicy:{directives:{defaultSrc:["'self'"],scriptSrc:["'self'"],styleSrc:["'self'","'unsafe-inline'"],imgSrc:["'self'",'data:'],fontSrc:["'self'"],connectSrc:["'self'"],formAction:["'self'"],frameAncestors:["'none'"],upgradeInsecureRequests:process.env.NODE_ENV==='production'?[]:null}},
 crossOriginEmbedderPolicy:false
}));
app.use(express.json({limit:'20kb'}));
// Only these paths are public. Code, settings and the enquiry database are never served.
app.get('/assets/config.js',(req,res)=>res.type('js').set('Cache-Control','no-cache').send(fs.readFileSync(path.join(ROOT,'assets','config.js'),'utf8')+"\nwindow.MDA.api = '/api/enquiries';\n"));
app.use('/assets',express.static(path.join(ROOT,'assets'),{index:false}));
app.get('/',(req,res)=>res.sendFile(path.join(ROOT,'index.html')));
app.get('/MDA_Collection_Catalogue.pdf',(req,res)=>res.sendFile(path.join(ROOT,'MDA_Collection_Catalogue.pdf')));
app.use('/api/login',rateLimit({windowMs:15*60*1000,limit:8,standardHeaders:true,legacyHeaders:false}));
app.use('/api/enquiries',rateLimit({windowMs:60*60*1000,limit:10,standardHeaders:true,legacyHeaders:false}));

const transporter = process.env.SMTP_HOST ? nodemailer.createTransport({
 host:process.env.SMTP_HOST, port:Number(process.env.SMTP_PORT||587),
 secure:String(process.env.SMTP_SECURE||'false')==='true',
 auth:process.env.SMTP_USER?{user:process.env.SMTP_USER,pass:process.env.SMTP_PASS}:undefined
}) : null;

app.post('/api/enquiries', async (req,res)=>{
 const body=req.body||{};
 if(body.website) return res.status(201).json({ok:true,id:0}); // hidden field, filled only by bots
 const extra=Object.fromEntries(Object.entries(EXTRA).map(([k,n])=>[k,String(body[k]||'').trim().slice(0,n)]));
 const name=String(body.name||'').trim(), email=String(body.email||'').trim();
 const company=String(body.company||'').trim(), country=String(body.country||'').trim();
 const category=String(body.category||'').trim(), message=String(body.message||'').trim();
 if(name.length<2||name.length>120||!/^[-+.\w]+@[-\w.]+\.[A-Za-z]{2,}$/.test(email)||email.length>254||!allowedCategories.has(category)||message.length<10||message.length>5000||company.length>160||country.length>100) return res.status(400).json({error:'Please check the required fields and try again.'});
 const result=insert.run({name,email,company,country,category,message,...extra});
 if(transporter){
  try{
   await transporter.sendMail({from:process.env.MAIL_FROM||process.env.SMTP_USER,to:EMAIL_TO,replyTo:email,subject:`New MDA website enquiry: ${category}`,text:`New enquiry #${result.lastInsertRowid}\n\nName: ${name}\nEmail: ${email}\nCompany: ${company}\nCountry: ${country}\nCategory: ${category}\nQuantity: ${extra.quantity}\nPort or city: ${extra.port}\nNeeded by: ${extra.needed}\nPrint design: ${extra.design}\n\nMessage:\n${message}\n\nOpen the private dashboard to manage this lead.`});
  }catch(err){ console.error('Notification email failed:',err.message); }
 }
 res.status(201).json({ok:true,id:Number(result.lastInsertRowid)});
});

app.post('/api/login',(req,res)=>{
 const username=String(req.body?.username||''), password=String(req.body?.password||'');
 if(!safeEqual(username,ADMIN_USER)||!safeEqual(password,ADMIN_PASSWORD)) return res.status(401).json({error:'Incorrect username or password.'});
 res.setHeader('Set-Cookie',`${cookieName}=${encodeURIComponent(makeCookie(username))}; HttpOnly; SameSite=Strict; Path=/; Max-Age=28800${process.env.NODE_ENV==='production'?'; Secure':''}`);
 res.json({ok:true});
});
app.post('/api/logout',(req,res)=>{res.setHeader('Set-Cookie',`${cookieName}=; HttpOnly; SameSite=Strict; Path=/; Max-Age=0${process.env.NODE_ENV==='production'?'; Secure':''}`);res.json({ok:true});});
app.get('/api/session',(req,res)=>res.json({authenticated:isAuthed(req)}));
app.get('/api/admin/enquiries',requireAuth,(req,res)=>{
 const rows=getAll.all().map(x=>({...x}));
 res.json({enquiries:rows});
});
app.patch('/api/admin/enquiries/:id',requireAuth,(req,res)=>{
 const id=Number(req.params.id), status=String(req.body?.status||''), notes=String(req.body?.notes||'');
 if(!Number.isInteger(id)||id<1||!statuses.has(status)||notes.length>5000) return res.status(400).json({error:'Invalid update.'});
 if(!getOne.get(id)) return res.status(404).json({error:'Enquiry not found.'});
 updateLead.run(status,notes,id);res.json({ok:true});
});
app.get('/admin.js',(req,res)=>res.sendFile(path.join(__dirname,'admin.js')));
app.get('/admin',(req,res)=>res.sendFile(path.join(__dirname,'admin.html')));
app.get('/api/health',(req,res)=>res.json({ok:true,service:'MDA enquiry portal'}));
app.use((err,req,res,next)=>res.status(err.status||500).json({error:'Something went wrong. Please try again.'}));
app.listen(PORT,()=>console.log(`MDA enquiry portal listening on port ${PORT}`));
