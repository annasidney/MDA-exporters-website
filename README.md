# MDA Exporters LLP website

Export website for Indian home textiles: block-printed bedding, patchwork poufs, shaped cushions, table linen and throws.

## Features

- Six product collections with quote requests
- Craft section showing how a block print is built, colour by colour
- Print studio: buyers choose a block, dyes, cloth and product, then attach the design to an enquiry
- Sourcing table with starting options and indicative HS headings
- Enquiry form with quantity, port, date and brief
- Optional server with a private enquiry dashboard

## Tech stack

HTML, CSS and JavaScript with no framework. The optional server uses Node.js, Express and SQLite.

## Run the website

Any static host works. To preview it on your computer:

```bash
python -m http.server 8000
```

Open http://localhost:8000. Without the server, the form emails each enquiry to the address in `assets/config.js` once a [Web3Forms](https://web3forms.com) access key made for that inbox is added as `formKey`. The key is designed to be public. Without a key, or if sending fails, the buyer gets the text to email themselves.

## Run it with the enquiry dashboard

Needs Node.js 20.12 or newer.

```bash
cd server
npm install
cp .env.example .env
```

Fill in `ADMIN_PASSWORD` (14 or more characters) and `SESSION_SECRET`. On your own computer, also set `NODE_ENV=development`, or sign-in will not work without HTTPS. Then:

```bash
npm start
```

- Website: http://localhost:3000
- Dashboard: http://localhost:3000/admin

The live server needs HTTPS and storage that survives restarts. Never upload `.env` or the database.

## Change company details

Edit `assets/config.js` for the email, WhatsApp number, LLPIN, IEC and GSTIN. Empty details stay hidden.

## Images and fonts

Product pictures are illustrative concepts, not photographs of stock. The print motifs were drawn for this site. Fonts are Rozha One and Mukta, under the SIL Open Font License.
