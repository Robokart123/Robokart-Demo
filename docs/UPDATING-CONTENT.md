# Updating website content

Almost everything on the site is controlled by **one file: `web/src/content/company.ts`**.
Edit it in any text editor (VS Code recommended), save, then rebuild:

```bash
cd web
npm run dev      # check your change at http://localhost:5173
npm run build    # produce the updated web/dist for upload
```
Then redeploy `web/dist` (see DEPLOYMENT.md) and, if you distribute the desktop app, rebuild it (see WINDOWS-APP.md).

## Common changes

| To change… | Edit in `company.ts` |
|---|---|
| Phone numbers, emails, contact person | `company.contacts` |
| WhatsApp number | `company.whatsapp` — digits only with country code, e.g. `919152558593` |
| Inbox for enquiries | `company.enquiryEmail` |
| Address / map location | `company.address` |
| Social media links | `company.social` — paste full URLs; empty ones are hidden |
| Play Store link | `company.playStore` |
| Headline numbers (labs, students, cities…) | `stats` |
| About text | `about` |
| A lab solution (text, benefits, equipment, photos) | `solutions` — one block per lab |
| Add a new project | copy a block in `projects` |
| Achievements | `achievements` |
| Client logos | `clients` (logo files are in `web/public/clients/`) |
| Gallery photos | `gallery` |
| Downloadable PDF | replace `web/public/Robokart-Company-Profile.pdf` (keep the name), or set `company.profilePdf` to `''` to hide it |

Text inside quotes can be changed freely. Keep the quotes, commas and brackets as they are.
If you type an apostrophe inside single-quoted text, use the curly one (’) or escape it (`\'`).

## Adding or replacing photos
1. Convert the photo to WebP, about 1600 px wide (any online converter, or Squoosh at https://squoosh.app).
2. Save two copies into `web/public/images/`: `my-photo.webp` (1600 px) and `my-photo-sm.webp` (about 720 px).
3. Refer to it in `company.ts` by its name without the extension, e.g. `{ src: 'my-photo', alt: 'Students in our new lab' }`.
4. Always write a short `alt` description — it helps visually impaired visitors and search engines.

Equipment cut-out images live in `web/public/equipment/` and are referenced with `eq('file-name')`.

## Videos
Short silent clips live in `web/public/video/` as `name.mp4` plus a poster image `name.webp`. They were cut from the
Tinkering Lab (NMMC), Science Park (BMC), Astronomy & Social Science Lab (UP) and AR/VR showreel videos.

- Labs: `clips: ['atl-circuit', …]` in a `solutions` entry — the first clip plays on hover, all clips appear in the lab's detail panel.
- Projects: `clips` in a `projects` entry. Gallery: add `{ src: 'clip-name', alt: '…', cat: 'Labs', video: true }`.
- Hero montage: `video/hero-reel.mp4` (captions in `web/src/sections/Hero.tsx`).

To add a clip from a new video (needs ffmpeg):
```bash
ffmpeg -ss 12 -i input.mp4 -t 4 -an -vf "scale=960:540,fps=25,format=yuv420p" -c:v libx264 -crf 28 -movflags +faststart web/public/video/my-clip.mp4
ffmpeg -ss 2 -i web/public/video/my-clip.mp4 -frames:v 1 web/public/video/my-clip.webp
```
Keep clips 3–6 seconds, one shot each, no audio. Note: the astronomy clips are cropped to remove a portrait badge in the
corner of the original video.

## Light / dark theme
Visitors switch with the toggle in the header (the desktop app also has *View → Toggle Light / Dark Theme*, Ctrl+T).
The choice is remembered; the default is dark — change `'dark'` in the small script in `web/index.html` to default to light.
All theme colours are CSS variables at the top of `web/src/index.css` (`:root` = light, `[data-theme='dark']` = dark).

## Changing colours or fonts
Brand colours are defined at the top of `web/src/index.css` (`--color-brand`, `--color-mint`, `--color-teal`) and the
light/dark palettes in the `:root` and `[data-theme='dark']` blocks.
Fonts are Space Grotesk (headings) and Plus Jakarta Sans (body), self-hosted via `@fontsource-variable` packages.

## Items to confirm
These come straight from the source documents but differ between them, or are missing. Check and adjust in `company.ts`:

1. **Labs count** — the brochure says **9000+**, the intro deck says **9500+**. The site uses 9000+.
2. **Training records** — the brochure says "Training in **962 institutes**, completed in 6 months, average rating 4.6/5";
   the deck says "Gujarat: training across **481 colleges**, completed in 2 months, 4.6/5". The site shows the 962 figure under
   Achievements and the Gujarat 481 figure as a project. If these are the same programme, remove one.
3. **"2000+ Schools in 45 days"** (brochure) — the brochure doesn't say what was done in 45 days, so the site shows it as written.
4. **Contacts** — Business enquiries: Abhishek Rane, +91 91525 58593, abhishek@robokart.com; Job enquiries: Vaidehi Rane, +91 72080 15525, hr@robokart.com; Operations enquiries: Ankita Maral, +91 95031 34540, ankita@robokart.com.
   The WhatsApp button uses 91525 58593 — confirm that number is on WhatsApp.
5. **Client list** — the brochure labels two different logos "North West Education". The site shows the first one only; the
   second emblem is saved as `web/public/clients/delhi-education.webp` if you want to add it with the correct name.
6. **Vision statement** — the documents contain a mission but no separate vision statement, so none is shown.
7. **Social media and Play Store links** were taken from robokart.com (Facebook, X/Twitter, Instagram, YouTube, Google Play).
   Check they are still the right accounts. LinkedIn is empty.
8. **LEP** appears in the brochure offerings without explanation, so it isn't listed as a solution.

## Lab Demo section (added in v1.4)

The Demo button opens `#/demo` (all labs) and `#/demo/<lab-id>` (one lab, with five tabs:
Videos, BOQ, Where We Have Set It Up, How It Works, Book a Live Demo).

* All lab demo data lives in **`web/src/content/labs.json`**. To add a lab, copy the Astrophysics Lab
  object, give it a new `id`, fill in the fields and rebuild. No code changes are needed — the listing
  card, the lab page and every tab are generated from the JSON.
* Images for a lab go in `web/public/labs/<lab-id>/`. Videos can be local clips (`video/<name>.mp4`)
  or YouTube links (`https://youtu.be/...`). A video with an empty `url` is shown as "to be added".
* **Never add prices, rates, GST or OEM/vendor names** to `labs.json`.
* Anything written in square brackets, e.g. `[YEAR NEEDED]`, is shown on the site as an amber
  placeholder badge so missing data is obvious.
* After editing a BOQ, regenerate its PDF (needs Python + reportlab):
  `python3 scripts/build-boq-pdf.py web`

### Full-screen slideshow (v1.5)

"View Demo" opens `#/present/<lab-id>/1`: a full-screen, PPT-style slideshow built automatically from
`labs.json` (cover → videos → why this lab → highlights → outcomes → curriculum →
kits → AR charts → how it works → training → installations → book a demo).
Controls: round < > buttons, → ← Space PageUp PageDown, Home / End, F = full screen, section menu, X = exit.
