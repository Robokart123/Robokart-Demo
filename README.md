# Robokart — Corporate Website & Windows Desktop App

A one-page corporate website for Robokart, plus a Windows desktop app that shows the same site in its own branded window.

```
robokart-digital/
├── web/        Website source (React 19, TypeScript, Vite, Tailwind CSS 4, Framer Motion, Lucide)
│   ├── src/content/company.ts   ← ALL company text, figures, contacts and photo choices live here
│   ├── src/sections/            Page sections (Hero, About, Solutions, Platforms, Work, Clients, Contact)
│   ├── src/components/          Header, Footer, Lightbox, counters, reveal animations
│   └── public/                  Photos (WebP), logos, client emblems, favicons, PDF, robots.txt, sitemap.xml
├── desktop/    Electron app (main.js, electron-builder.yml, NSIS installer script, icons)
└── docs/       Deployment, desktop app and content-update guides
```

## Quick start

Requires Node.js 20.19+ or 22.12+ (22.x or 24.x recommended).

```bash
cd web
npm install
npm run dev        # local preview at http://localhost:5173
npm run build      # production build → web/dist
```

Desktop app (after building the website):

```bash
cd desktop
npm install
npm start          # run the app locally
npm run dist:win   # build Windows installer + portable EXE (run this on Windows)
```

## Guides

- [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md) — putting the website online, domain, HTTPS, enquiry form
- [docs/WINDOWS-APP.md](docs/WINDOWS-APP.md) — installing, building and signing the Windows app
- [docs/UPDATING-CONTENT.md](docs/UPDATING-CONTENT.md) — changing text, numbers, photos and contacts

## Website sections

Hero (live video reel + key figures) · About & Mission · Why it matters (flip cards) · 12 labs (hover-to-play video tiles,
click for a detail panel with clips, benefits and equipment) · Modern School programme · In-house technology (AR & VR Content,
CodioKids, Robokart App) · Projects (video reels) · Achievements · Training · Who we serve · Government clients ·
Gallery (photos + videos, lightbox) · Contact & enquiry form · Footer

Light and dark themes with a header toggle (remembered per visitor). No scroll-triggered animations — motion comes from
hover, focus and click states (video previews, rotating glow borders, cursor spotlights, ripples, flips) and ambient loops.

## Content sources

All facts come from the Robokart brochure (A4 print) and the Robokart intro deck. Nothing was added that isn't in those documents.
Points to confirm are listed in docs/UPDATING-CONTENT.md under "Items to confirm".
