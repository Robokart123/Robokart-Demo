# Deploying the website

The website is a static site. After `npm run build` inside `web/`, the folder **`web/dist`** is the complete website
(HTML, CSS, JS, images, PDF, favicon, robots.txt, sitemap.xml). Upload that folder to any static host.

## Option A — Netlify (simplest, free tier, automatic HTTPS)
1. Go to https://app.netlify.com/drop and drag the `web/dist` folder onto the page.
2. The site is live at a `*.netlify.app` address within a minute.
3. Domain: *Site configuration → Domain management → Add a domain* → enter `robokart.com` (or `www.robokart.com`).
4. Follow Netlify's DNS instructions (point the domain's nameservers to Netlify, or add the A / CNAME record it shows).
5. HTTPS: Netlify issues a free Let's Encrypt certificate automatically once DNS resolves. Turn on *Force HTTPS*.

For automatic deploys from Git: connect the repository, set **Base directory** `web`, **Build command** `npm run build`,
**Publish directory** `web/dist`, and add the environment variable `VITE_WEB3FORMS_KEY` (see below).

<<<<<<< HEAD
## Option B — Vercel (from GitHub)
The repository already contains `vercel.json`, so no build settings need to be typed in:

1. Push this repository to GitHub.
2. In Vercel: **Add New… → Project → Import** the GitHub repository.
3. Leave **Root Directory** as the repository root (`./`). Vercel reads `vercel.json`, which:
   - installs only the website (`npm --prefix web ci`) — the Electron app is not installed on Vercel,
   - builds with `npm --prefix web run build`,
   - publishes `web/dist`, with long-term caching for assets and basic security headers.
4. Optional: *Settings → Environment Variables* → add `VITE_WEB3FORMS_KEY` (see "Enquiry form key" below), then redeploy.
5. Click **Deploy**. Every push to `main` redeploys automatically; pull requests get preview URLs.
6. Domain: *Settings → Domains* → add `robokart.com` / `www.robokart.com` and create the DNS records Vercel shows. HTTPS is automatic.
=======
## Option B — Vercel
Import the repository with the repository root selected (leave Root Directory blank or set it to `./`).
The root `vercel.json` installs the website dependencies, builds the website and publishes `web/dist`.
Select Node.js 22.x or 24.x in Vercel project settings. You can also select `web` as Root Directory;
in that case `web/vercel.json` automatically uses the local build and `dist` output.
Do not select the desktop folder. Push the configuration files to GitHub and redeploy the new commit.
Add your domain under *Settings → Domains*; HTTPS is automatic.
>>>>>>> bee447b53eaf9c89a69654961e4161e0c0f07443

## Option C — Existing hosting / cPanel / Plesk
Upload the **contents** of `web/dist` into `public_html` (or the domain's document root) using File Manager or FTP.
Enable the free SSL certificate in the control panel (cPanel: *SSL/TLS Status → Run AutoSSL*; Plesk: *SSL/TLS Certificates → Let's Encrypt*),
then turn on the HTTPS redirect.

## Domain connection — DNS records
If you keep DNS with your registrar instead of moving nameservers:

| Type  | Name | Value                                   |
|-------|------|-----------------------------------------|
| A     | @    | the IP address your host gives you      |
| CNAME | www  | the hostname your host gives you        |

DNS changes can take from a few minutes up to 48 hours.

## Before going live — checklist
- [ ] **Domain in SEO files.** The site assumes `https://robokart.com/`. If you use a different domain, replace it in
      `web/index.html` (canonical, og:url, og:image, twitter:image, JSON-LD), `web/public/robots.txt` and `web/public/sitemap.xml`.
- [ ] **Enquiry form key** (recommended). Without a key, the form opens the visitor's email app with the enquiry already
      written. To receive enquiries directly in your inbox:
      1. Get a free access key at https://web3forms.com using the inbox that should receive enquiries.
      2. Create `web/.env` containing `VITE_WEB3FORMS_KEY=your-key` (or add it as an environment variable on Netlify/Vercel).
      3. Rebuild (`npm run build`) and redeploy.
- [ ] **Social profiles** — add URLs in `web/src/content/company.ts` → `company.social` (icons appear automatically).
- [ ] Submit `https://robokart.com/sitemap.xml` in Google Search Console after launch.

## What's already included
- SEO title, description, keywords, canonical URL, structured data (EducationalOrganization) and `<noscript>` fallback
- Open Graph / Twitter share image (`og-image.jpg`, 1200×630)
- Favicons (ICO, PNG, Apple touch icon) and web manifest
- `robots.txt` and `sitemap.xml`
- WebP images in two sizes and ~27 short silent video clips (≈10 MB total, H.264, load only when hovered); images lazy-loaded
- Self-hosted fonts (no Google Fonts requests), relative paths (works from any folder or sub-path)
- Respects the visitor's "reduce motion" setting; keyboard and screen-reader friendly navigation
