# Vikash & Varsha — Royal Digital Wedding Invitation

A luxury, cinematic, static single-page Indian digital wedding invitation crafted for **Vikash Sharma & Varsha Sharma** (*Wednesday, 27th January, 2027*). Built with pure HTML, CSS, vanilla JavaScript, GSAP 3 + ScrollTrigger, an HTML5 Canvas petal & gold-dust engine, a pure-JS scannable venue QR generator, and a Web Audio ceremonial Shehnai & Tanpura soundscape.

---

## Folder Structure (Cloudflare Pages Ready)

When you deploy the static output (`dist/` after `npm run build`, or copy `index.html` alongside `public/` contents into a single folder), the live structure is:

```text
/
├── index.html               # Complete 9-scene semantic HTML + OpenGraph / Twitter / JSON-LD metadata
├── css/
│   └── style.css            # Royal maroon, crimson, antique gold & cream parchment design system
├── js/
│   ├── main.js              # CONFIG object (edit here!) + GSAP timelines, Canvas petals, Audio & i18n
│   ├── wedding-utils.js     # Countdown, .ics Calendar, Google Calendar, WhatsApp & Phone utilities
│   ├── qr-encoder.js        # Pure-JS ISO 18004 QR generator for the venue link
│   └── vendor/
│       ├── gsap.min.js
│       └── ScrollTrigger.min.js
└── assets/
    ├── images/
    │   ├── groom.jpg
    │   ├── bride.jpg
    │   ├── palace-skyline.jpg
    │   ├── elephant.jpg
    │   └── og-preview.jpg   # 1200x630 WhatsApp & social preview card
    └── audio/               # Optional: drop your custom shehnai.mp3 (< 1.5 MB) here
```

---

## 1. How to Edit Names, Dates, Venues & Contacts

Open **`public/js/main.js`** (or `js/main.js` in the exported folder) and edit the **`CONFIG`** object at the very top of the file. Everything on the page — names, parents/grandparents, ceremony times, addresses, Google Maps link, QR code, countdown target, 4 phone numbers, RSVP/W.B.C.F. lists, and both English and हिन्दी translations — automatically updates from `CONFIG`.

> **Spelling note:** Confirm the spelling of `"Sampoorna Bachat Bazar"` under `CONFIG.wbcf` before sending out your final link.

### Updating the Google Maps Venue Link
In `CONFIG.venue`:
- Replace `mapsUrl` with your exact Google Maps share URL (e.g. `https://maps.app.goo.gl/...`).
- Replace `directionsUrl` and `embedQuery` if you want to pin exact GPS coordinates.
- The **QR code** in Scene 5 automatically regenerates from `CONFIG.venue.mapsUrl`.

---

## 2. How to Swap Music & Images

### Background Music (Shehnai / Instrumental)
- By default, the site includes a gentle built-in Web Audio API Indian classical Shehnai & Tanpura synthesizer so music plays smoothly out of the box with zero external file weight.
- To use your own recorded MP3 (keep it under **1.5 MB** for instant WhatsApp loading):
  1. Place your file at `public/assets/audio/shehnai.mp3`.
  2. Set `CONFIG.audio.src = './assets/audio/shehnai.mp3'` in `js/main.js`.
  3. The player will automatically play, loop, fade in on door open, and smoothly mute/unmute via the top control button.

### Customizing Images
Replace any image inside `public/assets/images/` keeping the same filenames (or update `CONFIG.assets` in `js/main.js`):
- `groom.jpg` & `bride.jpg` — Couple illustrations (recommended ~840×1120px on `#FBF3E0` cream background)
- `palace-skyline.jpg` — Wide heritage palace illustration (recommended ~1400×788px)
- `elephant.jpg` — Left-facing royal elephant on `#FBF3E0` cream background (automatically mirrored for the right side)
- `og-preview.jpg` — Exact **1200×630px** preview image used when guests share the link on WhatsApp

---

## 3. Deploying to Cloudflare Pages (Zero Backend)

### Option A — Direct Drag & Drop (No Build Step)
1. Run `npm run build` once to produce the clean static `dist/` folder (or upload a folder containing `index.html`, `css/`, `js/`, and `assets/`).
2. Log into the **Cloudflare Dashboard** → **Workers & Pages** → **Create** → **Pages** → **Direct Upload**.
3. Name your project (e.g. `vikash-weds-varsha`) and drag-and-drop the `dist/` folder.
4. Click **Deploy site** — your invitation is live on global HTTPS in seconds.

### Option B — Connect a Git Repository
1. Push the folder to GitHub or GitLab.
2. In Cloudflare Pages, choose **Connect to Git**.
3. If deploying the standalone static folder (`index.html`, `css/`, `js/`, `assets/`), set **Build command** to empty and **Build output directory** to `/`. If deploying this full Vite repo, set **Build command** to `npm run build` and **Build output directory** to `dist`.

### Connecting a Custom Domain
1. In your Cloudflare Pages project, open the **Custom domains** tab.
2. Click **Set up a custom domain** and enter your domain (e.g. `vikashwedsvarsha.in` or `invite.yourdomain.com`).
3. Follow the one-click DNS CNAME record prompt (Cloudflare automatically provisions a free SSL certificate).
4. Update `<meta property="og:url">` and `<meta property="og:image">` in `index.html` to use your full `https://yourdomain.com/assets/images/og-preview.jpg` URL so WhatsApp fetches the rich preview card cleanly.
