{
const $ = s => document.querySelector(s), C = window.MDA || {};
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt()};`);

/* ---------- Dyes, cloths and hand-drawn motifs (all original) ---------- */
const DYE = {indigo:['Indigo','#1d2766'], madder:['Madder red','#b3193b'], haldi:['Turmeric','#f0a310'], leaf:['Leaf green','#0c6650'], rani:['Rani pink','#d4186c'], neel:['Sky blue','#2b7fc4'], kohl:['Black','#26222b']};
const GROUND = {natural:['Natural','#fbf3e1'], white:['White','#ffffff'], haldi:['Turmeric','#f5b01f'], blush:['Blush','#f9d3da'], indigo:['Indigo','#1d2766'], mint:['Mint','#cfe9d8']};
const spin = (n, d, x = 50, y = 50, o = 0) => Array.from({length:n}, (_, i) => `<g transform="rotate(${o + i * 360 / n} ${x} ${y})">${d}</g>`).join('');
const fan = (as, d, x, y) => as.map(a => `<g transform="rotate(${a} ${x} ${y})">${d}</g>`).join('');
const both = d => d + `<g transform="matrix(-1 0 0 1 100 0)">${d}</g>`;
// Each motif returns three layers, one per carved block: main, second colour, outline.
const MOTIF = {
  boota: ['Flower', () => ({
    b: fan([-84,-42,0,42,84], '<path d="M50 42C39 34 41 17 50 10 59 17 61 34 50 42Z"/>', 50, 40),
    a: '<path d="M48.4 97C47 80 48 64 49 44H51C52 64 53 80 51.6 97Z"/>' + both('<path d="M50 88C34 90 21 80 17 66 33 65 46 73 50 88Z"/><path d="M50 69C40 69 32 62 29 53 40 53 48 59 50 69Z"/>') + '<path d="M36 97C44 93 56 93 64 97Z"/><circle cx="50" cy="40" r="6.5"/>',
    o: fan([-84,-42,0,42,84], '<path d="M50 34V19"/><circle cx="50" cy="15" r=".9"/>', 50, 40) + both('<path d="M46 85C38 80 29 74 22 69M47 67C42 62 37 58 33 56"/>')})],
  ambi: ['Paisley', () => ({
    a: '<path d="M50 94C22 94 11 69 23 48 34 28 62 30 64 6 84 20 93 47 84 69 78 84 66 94 50 94Z"/>',
    b: '<path d="M51 84C32 84 24 67 32 52 41 38 61 40 68 26 78 40 80 54 74 66 70 77 62 84 51 84Z"/>',
    o: '<path d="M52 76C40 76 35 65 40 56 46 47 58 48 65 40 70 50 70 58 66 65 63 72 58 76 52 76Z"/>' + spin(6, '<path d="M53 61C50 57 51 53 53 51 55 53 56 57 53 61Z"/>', 53, 62)})],
  kamal: ['Lotus', () => ({
    b: fan([-74,-38,0,38,74], '<path d="M50 78C37 62 39 32 50 18 61 32 63 62 50 78Z"/>', 50, 80),
    a: fan([-56,-19,19,56], '<path d="M50 78C41 66 42 44 50 34 58 44 59 66 50 78Z"/>', 50, 80) + '<path d="M18 86C30 80 38 90 50 84 62 90 70 80 82 86 72 94 60 90 50 94 40 90 28 94 18 86Z"/>',
    o: fan([-74,-38,0,38,74], '<path d="M50 34V26"/>', 50, 80)})],
  chakra: ['Wheel', () => ({
    a: spin(8, '<path d="M50 46C40 34 42 14 50 4 58 14 60 34 50 46Z"/>'),
    b: spin(8, '<path d="M50 40C45 33 46 21 50 15 54 21 55 33 50 40Z"/>') + spin(8, '<circle cx="50" cy="8" r="3.4"/>', 50, 50, 22.5),
    o: '<circle cx="50" cy="50" r="8"/><circle cx="50" cy="50" r="3"/>'})],
  ikat: ['Ikat diamond', () => ({
    a: '<path d="M50 2 57 15 54 15 66 30 62 30 78 46 92 50 78 54 62 70 66 70 54 85 57 85 50 98 43 85 46 85 34 70 38 70 22 54 8 50 22 46 38 30 34 30 46 15 43 15Z"/>',
    b: '<path d="M50 22 55 32 53 32 62 42 60 42 74 50 60 58 62 58 53 68 55 68 50 78 45 68 47 68 38 58 40 58 26 50 40 42 38 42 47 32 45 32Z"/>',
    o: '<path d="M50 40 60 50 50 60 40 50Z"/>'})]
};
const light = h => parseInt(h.slice(1,3),16)*.3 + parseInt(h.slice(3,5),16)*.59 + parseInt(h.slice(5,7),16)*.11 > 150;
function stamp(m, a, b, g, upto = 3) {
  const L = MOTIF[m][1]();
  return (upto > 0 ? `<g fill="${a}">${L.a}</g>` : '') + (upto > 1 ? `<g fill="${b}">${L.b}</g>` : '') +
    (upto > 2 ? `<g fill="none" stroke="${g}" stroke-width="2.2" stroke-linecap="round">${L.o}</g>` : '');
}
// A tile of two rows; each stamp sits slightly off, as a hand-placed block does.
function tile(m, a, b, g, half, s = 100) {
  const k = [[0,0,-1.2],[1,0,.9],[half ? .5 : 0,1,1.1],[half ? 1.5 : 1,1,-.8]], gap = 128, out = [];
  for (const [x, y, r] of k) for (const dx of half && y && x > 1 ? [0, -2] : [0]) out.push(`<g transform="translate(${(x + dx) * gap + 14 + r} ${y * gap + 14 - r}) rotate(${r * 1.6} 50 50)">${stamp(m, a, b, g)}</g>`);
  return {w: gap * 2, svg: out.join('')};
}
const uri = s => `url("data:image/svg+xml,${encodeURIComponent(s)}")`;
function paint(el, m, a, b, g, size, half = true, alpha = 1) {
  const t = tile(m, a, b, g, half);
  el.style.backgroundImage = uri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${t.w} ${t.w}" width="${size}" height="${size}"><g opacity="${alpha}">${t.svg}</g></svg>`);
  el.style.backgroundSize = size + 'px';
}
function running(a, b, c, g) { // printed border strip
  return uri(`<svg xmlns="http://www.w3.org/2000/svg" width="92" height="46" viewBox="0 0 92 46"><path fill="${g}" d="M0 0H92V46H0Z"/><path fill="${a}" d="M0 3H92V7H0ZM0 39H92V43H0Z"/><path fill="${b}" d="M0 39C2 20 16 11 23 11S44 20 46 39ZM46 39C48 20 62 11 69 11S90 20 92 39Z"/><g fill="${c}"><path d="M23 36C15 30 17 20 23 16 29 20 31 30 23 36ZM69 36C61 30 63 20 69 16 75 20 77 30 69 36Z"/><circle cx="0" cy="17" r="4"/><circle cx="46" cy="17" r="4"/><circle cx="92" cy="17" r="4"/></g></svg>`);
}
const D = Object.fromEntries(Object.entries(DYE).map(([k, v]) => [k, v[1]]));
const BORDER = {madder:[D.haldi, D.madder, '#fff', D.indigo], haldi:[D.madder, D.haldi, D.rani, '#fffdf9'], neel:[D.indigo, D.rani, '#fff', D.haldi]};
document.querySelectorAll('[data-border]').forEach(e => e.style.backgroundImage = running(...BORDER[e.dataset.border]));
paint($('.hero'), 'boota', '#e08f00', '#e9780f', '#f5b01f', 150, true, .34);
paint($('.hand'), 'ambi', '#e64f92', '#c00f5d', '#e64f92', 120, true, .6);

/* ---------- Collection ---------- */
const ITEMS = [
  ['Printed Bedding Linens','bedding','Bedsheets with matching pillow covers in flower, trellis and border prints.','indigo','boota','#2d3a86','#35459a','Cotton; single, queen and king; sheet with pillow covers','6302'],
  ['Puffs & Ottomans','poufs-ottomans','Square, round and drum shapes in patchwork, print and quiet stripe.','madder','chakra','#c52b4e','#a31031','Cotton base; square 28, 32, 35 in; round 28, 32 in; ottoman 14 × 18 or 14 × 22 in','9404'],
  ['Shaped Cushion Covers','shaped-cushions','Flowers, stars and animals with appliqué and embroidery. Or send your own shape.','rani','kamal','#e33d85','#bd0f5c','Your shape and size; cover only or with filling','6304 cover, 9404 filled'],
  ['Table Covers','table-covers','Round and rectangular covers in block print, solid colour and stripe.','leaf','boota','#1b7a62','#0a5744','Round or rectangular; print, solid, stripe or check','6302'],
  ['Table Runners','table-runners','Long, low-risk pieces that bring a pattern range to a table.','neel','ikat','#1f6cab','#3b8fd3','Width, length and tassels to your brief','6302'],
  ['Throws','throws','Printed throws with fringed ends, in earthy and high-contrast designs.','kohl','ikat','#3a3442','#463f50','Print design, size and fringe to your brief','6301 or 6304']
];
DYE.neel[1] = '#2b7fc4';
const CARD = {...D, neel:'#175a93'};
$('#cards').innerHTML = ITEMS.map(([n, img, t, c], i) => `<article class="card" style="background-color:${CARD[c]}"><div class="pic"><i><img src="assets/img/${img}.webp" alt="Illustration of ${esc(n.toLowerCase())}" loading="lazy" width="220" height="194"></i></div><div><h3>${esc(n)}</h3><p>${esc(t)}</p><button type="button" data-i="${i}" aria-label="Ask for a quote: ${esc(n)}">Ask for a quote</button></div></article>`).join('');
document.querySelectorAll('.card').forEach((e, i) => paint(e, ITEMS[i][4], ITEMS[i][5], ITEMS[i][6], CARD[ITEMS[i][3]], 130, true, .55));
$('#specs').innerHTML = ITEMS.map(i => `<tr><td>${esc(i[0])}</td><td>${esc(i[7])}</td><td>${esc(i[8])}</td></tr>`).join('');
$('#f-category').innerHTML = [...ITEMS.map(i => i[0]), 'Multiple categories', 'Other / Not sure yet'].map(n => `<option>${esc(n)}</option>`).join('');
const go = id => { $('#enquiry').scrollIntoView(); setTimeout(() => $(id).focus({preventScroll:true}), 500); };
$('#cards').onclick = e => { const b = e.target.closest('button'); if (b) { $('#f-category').value = ITEMS[b.dataset.i][0]; go('#f-name'); } };

/* ---------- Craft: one motif built block by block ---------- */
const g0 = '#fbf3e1', frame = x => `<svg viewBox="0 0 220 220" aria-hidden="true"><path fill="${g0}" d="M0 0H220V220H0Z"/>${x}</svg>`;
const grain = '<path fill="none" stroke="#5d3317" stroke-width="2" opacity=".5" d="M24 52C80 44 140 60 196 50M24 92C90 84 130 102 196 90M24 140C80 132 150 150 196 138M24 178C90 170 140 186 196 176"/>';
const big = n => `<g transform="translate(25 22) scale(1.7)">${stamp('boota', D.indigo, D.madder, g0, n)}</g>`;
const four = tile('boota', D.indigo, D.madder, g0, true);
const PASS = [
  ['Carve', 'The drawing is cut into seasoned wood. Every colour needs a separate block.', `<path fill="#6b3b1c" d="M26 30H202V206H26Z"/><path fill="#9a6237" d="M18 20H196V198H18Z"/>${grain}<g transform="translate(22 20) scale(1.7)">${stamp('boota', '#4a2610', '#4a2610', '#9a6237')}</g>`],
  ['First colour', 'The block is pressed into dye, set on the cloth and struck with the fist.', big(1)],
  ['Second colour', 'A new block drops into the gaps left by the first, lined up by eye.', big(2)],
  ['Repeat and border', 'Hundreds of stamps make the cloth. Then it is dried, fixed, washed and checked.', `<g transform="scale(.86)">${four.svg}</g><path fill="${D.madder}" d="M0 186H220V220H0Z"/>${Array.from({length:8}, (_, i) => `<path fill="${D.haldi}" d="M${i*28+10} 214C${i*28} 206 ${i*28+2} 196 ${i*28+10} 191 ${i*28+18} 196 ${i*28+20} 206 ${i*28+10} 214Z"/>`).join('')}`]
];
$('#passes').innerHTML = PASS.map(([h, t, s]) => `<li>${frame(s)}<h3>${h}</h3><p>${t}</p></li>`).join('');
const SW = {
  boota: e => { e.style.backgroundColor = '#f5b01f'; paint(e, 'boota', D.leaf, D.madder, '#f5b01f', 92); },
  ikat: e => { e.style.backgroundColor = '#fbf3e1'; paint(e, 'ikat', D.neel, '#a9cdec', D.neel, 100); },
  patch: e => { const k = ['#d4186c','#f5b01f','#0c6650','#b3193b','#2b7fc4','#f9d3da','#f5b01f','#1f7a6a'], m = Object.keys(MOTIF);
    e.style.backgroundImage = uri(`<svg xmlns="http://www.w3.org/2000/svg" width="184" height="92" viewBox="0 0 184 92">${k.map((c, i) => `<g transform="translate(${i%4*46} ${(i>>2)*46})"><path fill="${c}" d="M0 0H46V46H0Z"/><g transform="translate(6 6) scale(.34)">${stamp(m[i%5], light(c) ? D.madder : '#fff', light(c) ? D.indigo : '#f5b01f', c)}</g><path fill="none" stroke="#fff" stroke-dasharray="4 3" d="M2 2H44V44H2Z"/></g>`).join('')}</svg>`); },
  stripe: e => e.style.background = 'repeating-linear-gradient(90deg,#fbf3e1 0 14px,#2b7fc4 14px 18px,#fbf3e1 18px 24px,#b3193b 24px 26px)'
};
document.querySelectorAll('[data-sw]').forEach(e => SW[e.dataset.sw](e));

/* ---------- Print studio ---------- */
const PRODUCT = {table:'Table cover', cushion:'Cushion cover', throw:'Throw'}, REPEAT = {half:'Staggered', straight:'In rows'}, SIZE = {s:['Small',.34], m:['Medium',.5], l:['Large',.74]};
let st = {product:'table', motif:'boota', a:'indigo', b:'madder', ground:'natural', repeat:'half', size:'m'}, saved = null;
function cloth(s, id) {
  const g = GROUND[s.ground][1], t = tile(s.motif, DYE[s.a][1], DYE[s.b][1], g, s.repeat === 'half'), k = SIZE[s.size][1];
  return `<pattern id="${id}" width="${t.w}" height="${t.w}" patternUnits="userSpaceOnUse" patternTransform="scale(${k})"><path fill="${g}" d="M0 0H${t.w}V${t.w}H0Z"/>${t.svg}</pattern>`;
}
const shade = (d, o = .16) => `<path fill="#2a1230" opacity="${o}" d="${d}"/>`;
function scene(s) {
  const a = DYE[s.a][1], b = DYE[s.b][1], f = 'url(#cl)', room = '<path fill="#f7c9d8" d="M0 0H600V400H0Z"/><path fill="#c9587f" d="M0 400H600V520H0Z"/>';
  const scallop = (x, y, w, n) => Array.from({length:n}, (_, i) => `<circle cx="${x + w/n*(i+.5)}" cy="${y}" r="${w/n/2.6}"/>`).join('');
  if (s.product === 'table') return room + `<path fill="#6b3b1c" d="M118 330H142L136 486H122ZM458 330H482L478 486H464Z"/><ellipse cx="300" cy="490" rx="230" ry="16" fill="#8f2f55" opacity=".55"/>
    <path id="dr" fill="${f}" d="M70 196C66 290 56 350 48 404 92 424 120 392 160 412 210 434 236 398 300 416 364 398 390 434 440 412 480 392 508 424 552 404 544 350 534 290 530 196Z"/>
    <path fill="none" stroke="${b}" stroke-width="13" d="M50 394C92 414 120 382 160 402 210 424 236 388 300 406 364 388 390 424 440 402 480 382 508 414 550 394"/><path fill="none" stroke="${a}" stroke-width="4" d="M52 378C92 398 120 366 160 386 210 408 236 372 300 390 364 372 390 408 440 386 480 366 508 398 548 378"/>
    ${shade('M70 196C66 290 56 350 48 404 92 424 104 400 128 400 112 330 110 260 112 196ZM214 196C218 280 214 350 196 418 226 414 240 404 262 406 256 330 250 260 250 196ZM372 196C372 280 384 350 404 418 420 420 430 414 444 410 424 340 414 270 412 196Z')}
    <ellipse cx="300" cy="196" rx="230" ry="62" fill="${f}"/><ellipse cx="300" cy="196" rx="230" ry="62" fill="#fff" opacity=".14"/><path fill="none" stroke="#2a1230" opacity=".22" stroke-width="3" d="M70 196C70 230 173 258 300 258S530 230 530 196"/>
    <ellipse cx="300" cy="196" rx="52" ry="14" fill="#2a1230" opacity=".25"/><path fill="#b8672f" d="M254 168H346C344 192 326 202 300 202S256 192 254 168Z"/><ellipse cx="300" cy="168" rx="46" ry="11" fill="#7c3f18"/><circle cx="280" cy="158" r="17" fill="#f5b01f"/><circle cx="316" cy="156" r="18" fill="#ef8f1c"/><circle cx="298" cy="146" r="17" fill="#f7c145"/>`;
  if (s.product === 'cushion') return room + `<ellipse cx="300" cy="452" rx="190" ry="20" fill="#8f2f55" opacity=".6"/><path fill="${b}" d="M110 82C180 96 420 96 490 82 476 160 476 370 490 452 420 438 180 438 110 452 124 370 124 160 110 82Z"/><path fill="${f}" d="M126 98C190 110 410 110 474 98 462 170 462 364 474 436 410 424 190 424 126 436 138 364 138 170 126 98Z"/>
    ${shade('M126 436C190 424 410 424 474 436 462 364 462 170 474 98 440 190 440 340 400 386 300 410 190 400 126 436Z', .13)}<path fill="#fff" opacity=".16" d="M126 98C190 110 410 110 474 98 380 130 220 130 168 200 150 260 150 330 138 364 138 300 138 170 126 98Z"/><g fill="${a}">${[[110,82],[490,82],[110,452],[490,452]].map(([x,y]) => `<circle cx="${x}" cy="${y}" r="13"/><path d="M${x-9} ${y+8}H${x+9}L${x+13} ${y+46}H${x-13}Z"/>`).join('')}</g>`;
  return room + `<path fill="#6b3b1c" d="M88 70H512V86H88ZM100 86H112V470H100ZM488 86H500V470H488Z"/><ellipse cx="300" cy="474" rx="220" ry="14" fill="#8f2f55" opacity=".55"/><path fill="${f}" d="M150 62H450L462 404H138Z"/><path fill="${b}" d="M140 356H460L461 376H139Z"/><g fill="${a}">${scallop(140, 390, 320, 20)}</g>
    ${shade('M150 62H186L180 404H138ZM262 62H292L286 404H250ZM388 62H410L424 404H396Z', .13)}<path fill="#fff" opacity=".22" d="M150 62H450L451 84H149Z"/><g stroke="${light(GROUND[s.ground][1]) ? '#e5d3ad' : GROUND[s.ground][1]}" stroke-width="5" stroke-linecap="round">${Array.from({length:27}, (_, i) => `<path d="M${142+i*12.2} 406L${140+i*12.3} ${438 + i%3*4}"/>`).join('')}</g>`;
}
const describe = s => `${PRODUCT[s.product]}: ${MOTIF[s.motif][0].toLowerCase()} block in ${DYE[s.a][0].toLowerCase()} and ${DYE[s.b][0].toLowerCase()} on ${GROUND[s.ground][0].toLowerCase()} cloth, ${REPEAT[s.repeat].toLowerCase()}, ${SIZE[s.size][0].toLowerCase()} print.`;
function options(id, key, map, cls, body) {
  const box = $(id); box.innerHTML = Object.keys(map).map(k => `<button type="button" class="${cls}" data-k="${k}" ${body(k)}</button>`).join('');
  box.onclick = e => { const b = e.target.closest('button'); if (b) { st = {...st, [key]: b.dataset.k}; draw(); } };
  return () => box.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.dataset.k === st[key]));
}
const word = m => k => `>${[m[k]].flat()[0]}`, dye = m => k => `style="background:${m[k][1]}" aria-label="${m[k][0]}" title="${m[k][0]}">`;
const sync = [
  options('#o-product', 'product', PRODUCT, '', word(PRODUCT)),
  options('#o-motif', 'motif', MOTIF, 'block', k => `aria-label="${MOTIF[k][0]}" title="${MOTIF[k][0]}"><svg viewBox="0 0 100 100" aria-hidden="true">${stamp(k, '#3b1c0a', '#54290f', '#8a5632')}</svg>`),
  options('#o-a', 'a', DYE, 'dye', dye(DYE)), options('#o-b', 'b', DYE, 'dye', dye(DYE)), options('#o-ground', 'ground', GROUND, 'dye', dye(GROUND)),
  options('#o-repeat', 'repeat', REPEAT, '', word(REPEAT)), options('#o-size', 'size', SIZE, '', word(SIZE))
];
function draw() {
  $('#preview').innerHTML = `<defs>${cloth(st, 'cl')}</defs>` + scene(st);
  sync.forEach(f => f());
  $('#sum').textContent = describe(st) + (DYE[st.a][1] === GROUND[st.ground][1] ? ' The main dye matches the cloth, so it will not show.' : '');
}
draw();
$('#tool').onsubmit = e => e.preventDefault();
const pick = o => { const k = Object.keys(o); return k[Math.random() * k.length | 0]; };
$('#shuffle').onclick = () => { do st = {...st, motif:pick(MOTIF), a:pick(DYE), b:pick(DYE), ground:pick(GROUND), repeat:pick(REPEAT), size:pick(SIZE)}; while (st.a === st.b || st.a === st.ground || st.b === st.ground); draw(); };
$('#attach').onclick = () => {
  saved = {...st}; $('#attached').hidden = false; $('#attachedtext').textContent = describe(saved);
  $('#mini').innerHTML = `<defs>${cloth(saved, 'mn')}</defs><path fill="url(#mn)" d="M0 0H120V120H0Z"/>`;
  $('#f-category').value = {table:'Table Covers', cushion:'Shaped Cushion Covers', throw:'Throws'}[saved.product]; go('#f-name');
};
$('#detach').onclick = () => { saved = null; $('#attached').hidden = true; };

/* ---------- Company details ---------- */
document.querySelectorAll('[data-mail]').forEach(a => { a.href = 'mailto:' + C.email; a.textContent = C.email; });
if (/^\d{8,15}$/.test(C.whatsapp || '')) { $('#wa').hidden = false; $('#walink').href = 'https://wa.me/' + C.whatsapp; }
$('#ids').innerHTML = [['LLPIN', C.llpin], ['Import Export Code', C.iec], ['GSTIN', C.gstin]].filter(x => x[1]).map(([k, v]) => `<li>${k}: ${esc(v)}</li>`).join('');
$('#year').textContent = new Date().getFullYear();
const nav = $('#nav'), menu = $('#menu'), toggle = o => { nav.classList.toggle('open', o); menu.setAttribute('aria-expanded', o); };
menu.onclick = () => toggle(!nav.classList.contains('open'));
nav.onclick = e => e.target.closest('a') && toggle(false);
addEventListener('keydown', e => e.key === 'Escape' && toggle(false));

/* ---------- Enquiry ---------- */
const form = $('#form'), out = $('#result'), send = $('#send'), LABEL = {name:'Name', email:'Email', company:'Company', country:'Country', category:'Product', quantity:'Quantity', port:'Delivery port or city', needed:'Needed by', message:'Brief', design:'Print design'};
const target = C.api || (C.formKey && 'https://api.web3forms.com/submit');
if (target) send.textContent = 'Send my enquiry';
if (!C.api && C.formKey && $('#note')) $('#note').textContent = 'We use these details only to answer your enquiry. They reach us through Web3Forms, an email delivery service.';
form.oninput = e => e.target.removeAttribute('aria-invalid');
function fallback(d, lead) {
  const body = Object.entries(LABEL).filter(([k]) => d[k]).map(([k, l]) => `${l}: ${d[k]}`).join('\n');
  out.innerHTML = '<p><b></b></p><label>Your enquiry<textarea id="ready" readonly></textarea></label><div class="row"><a class="btn red" id="mailit">Open in my email app</a><button class="btn line" type="button" id="copy">Copy the text</button></div>';
  out.querySelector('b').textContent = lead; $('#ready').value = body;
  $('#mailit').href = `mailto:${C.email}?subject=${encodeURIComponent('Enquiry: ' + d.category)}&body=${encodeURIComponent(body)}`;
  $('#copy').onclick = async e => { const b = e.target; try { await navigator.clipboard.writeText(body); b.textContent = 'Copied'; } catch { $('#ready').select(); b.textContent = 'Press Ctrl+C to copy'; } };
  out.scrollIntoView({block:'nearest'});
}
form.onsubmit = async e => {
  e.preventDefault(); out.textContent = '';
  const bad = [...form.elements].filter(f => f.willValidate && !f.checkValidity());
  bad.forEach(f => f.setAttribute('aria-invalid', 'true'));
  if (bad.length) { out.textContent = bad[0].id === 'f-email' && bad[0].value ? 'Please check the email address.' : bad[0].id === 'f-message' && bad[0].value ? 'Please add a little more detail to your brief.' : 'Please fill in the highlighted fields.'; bad[0].focus(); return; }
  const d = Object.fromEntries(new FormData(form)); if (saved) d.design = describe(saved);
  if (!target) return fallback(d, `Not sent yet. Email this to ${C.email}:`);
  if (d.website) return; // hidden field, filled only by bots
  const body = C.api ? d : {...Object.fromEntries(Object.entries(LABEL).filter(([k]) => d[k]).map(([k, l]) => [k === 'email' ? 'email' : l, d[k]])), access_key:C.formKey, subject:`Website enquiry: ${d.category}`, from_name:'MDA website'};
  send.disabled = true; send.textContent = 'Sending…';
  try {
    const r = await fetch(target, {method:'POST', headers:{'Content-Type':'application/json', Accept:'application/json'}, body:JSON.stringify(body)}), j = await r.json().catch(() => ({}));
    if (!r.ok || (!C.api && String(j.success) !== 'true')) throw new Error(C.api && j.error || 'The mail service did not accept it.');
    form.reset(); $('#detach').onclick(); out.textContent = C.api ? `Thank you. We have received your enquiry (number ${j.id}).` : 'Thank you. Your enquiry has been sent to MDA Exporters LLP. We will reply by email.';
  } catch (err) { fallback(d, `We could not send this. ${err.message.startsWith('The ') ? err.message : 'Please check your connection.'} You can email it instead:`); }
  send.disabled = false; send.textContent = 'Send my enquiry';
};
}
