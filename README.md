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

<<<<<<< HEAD
Requires Node.js 20 or newer. Run these from the repository root (`robokart-digital`):
=======
Requires Node.js 20.19+ or 22.12+ (22.x or 24.x recommended).
>>>>>>> bee447b53eaf9c89a69654961e4161e0c0f07443

```bash
npm install        # installs both web/ and desktop/ dependencies
npm run dev        # local preview at http://localhost:5173
npm run build      # production build → web/dist
npm run app        # build the site and open it in the desktop app
npm run dist:win   # build Windows installer + portable EXE (run this on Windows)
```

## Deploy on Vercel

Import this repository in Vercel and click **Deploy** — `vercel.json` already sets the install command, build command and
output folder (`web/dist`). Details in [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md).

## Guides

- [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md) — putting the website online, domain, HTTPS, enquiry form
- [docs/WINDOWS-APP.md](docs/WINDOWS-APP.md) — installing, building and signing the Windows app
- [docs/UPDATING-CONTENT.md](docs/UPDATING-CONTENT.md) — changing text, numbers, photos and contacts

## Website sections

Hero (live video reel + key figures) · About & Mission · Why it matters (flip cards) · 12 labs (hover-to-play video tiles,
click for a detail panel with clips, benefits and equipment) · Modern School programme · In-house technology (AR & VR Content,
CodioKids, Robokart App) · Projects (video reels) · Achievements · Training · Who we serve · Government clients ·
Gallery (photos + videos, lightbox) · Contact & enquiry form · Footer

Light and dark themes with a header toggle (remembered per visitor). Light mode has a soft gradient with an original
robotics circuit-line pattern (`web/src/assets/circuit.svg`, softly blurred) behind every section; dark mode uses a
teal-to-blue gradient with a faint dark variant (`circuit-dark.svg`). Headings sit on soft gradient halos for readability. No scroll-triggered animations — motion comes from
hover, focus and click states (video previews, rotating glow borders, cursor spotlights, ripples, flips) and ambient loops.

## Content sources

All facts come from the Robokart brochure (A4 print) and the Robokart intro deck. Nothing was added that isn't in those documents.
Points to confirm are listed in docs/UPDATING-CONTENT.md under "Items to confirm".
