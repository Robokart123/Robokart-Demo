# Robokart Windows app

## Files
| File | What it is |
|------|------------|
| `Robokart-Setup-1.0.0.exe` | Installer. Installs for the current user (no admin rights needed), lets you choose the folder, adds Desktop and Start Menu shortcuts, and registers an uninstaller in *Settings → Apps*. |
| `Robokart-Portable-1.0.0.exe` | Single-file app. Double-click to run from anywhere (USB drive, laptop for presentations). Nothing is installed. |

Requirements: 64-bit Windows 10 or Windows 11. The site's photos, text and PDF are packaged inside the app;
an internet connection is only needed for the map, WhatsApp, and sending the enquiry form.

## First launch — SmartScreen notice
The EXEs are **not code-signed**, so Windows SmartScreen will show "Windows protected your PC" the first time.
Click **More info → Run anyway**. To remove this notice for clients, sign the app (below).

## Features
- Branded window and icon, title "Robokart", no browser address bar
- Menu: **File** (Save company profile PDF — Ctrl+S, Exit) · **Go** (jump to any section — Ctrl+1…8) ·
  **View** (Reload, Zoom, **Full screen — F11**) · **Help** (website, email, About)
- Remembers window size and position; only one copy runs at a time
- Website links, email, phone and WhatsApp open in the system's default browser / mail app
- Locked down: no Node access from the page, sandboxed renderer, all device permissions refused, dev tools disabled in the packaged app

## Rebuilding after content changes
On a Windows PC with Node.js 20+:

```bash
cd web && npm install && npm run build
cd ../desktop && npm install && npm run dist:win
```
Output appears in `desktop/release/`. `dist:win` creates both the installer (`nsis`) and the portable EXE.

On Linux/macOS: `npx electron-builder --win portable --x64` builds the portable EXE, and
`scripts/build-installer.sh` builds the installer from `release/win-unpacked` using NSIS (no Wine needed).

To change the version number, edit `"version"` in `desktop/package.json`.

## Code signing (optional, recommended for distribution)
Buy an OV or EV code-signing certificate (e.g. from Sectigo, DigiCert, or a reseller), then on Windows set:

```
set CSC_LINK=C:\path\to\certificate.pfx
set CSC_KEY_PASSWORD=your-password
npm run dist:win
```
electron-builder signs the app and installer automatically.

## Changing the icon
Replace `desktop/build/icon.ico` (multi-size: 16–256 px) and `desktop/build/icon.png` (1024 px), then rebuild.
