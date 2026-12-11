# SCANIO — QR Studio

A responsive SCANIO website plus an installable Progressive Web App (PWA), built with React, TypeScript, Vite and qrcode. The installed mobile experience uses a dedicated Home / Scan / Create / Settings shell; the desktop website retains its website layout.

## Included
- Website, plain text, Wi-Fi, WhatsApp, email, contact (vCard), SMS, USSD/number and event QR payloads
- Live QR preview while typing
- PNG and SVG export
- QR foreground/background colors, resolution, quiet zone and error correction
- Optional center logo upload (PNG/JPG/WebP; max 2 MB)
- Native share support on compatible browsers
- Desktop website layout and a separate mobile installed-app navigation
- PWA manifest, SCANIO install name/icon, standalone display and basic offline app-shell cache
- Camera and image scanning for QR codes and browser-supported product barcode formats (BarcodeDetector API)
- Product barcode creation for Code 128/39/93, EAN-13/8, UPC-A/E, ITF-14, Codabar, ISBN, GS1-128, PDF417, Data Matrix, Aztec and more
- No login, database, backend, analytics or QR redirect service

## Requirements
- Node.js 20.19+ or 22.12+
- npm

## Run in VS Code
1. Extract the ZIP.
2. Open the `scanio` folder in VS Code.
3. Open Terminal → New Terminal.
4. Run:

```bash
npm install
npm run dev
```

5. Open the `Local` URL printed by Vite, usually `http://localhost:5173`.

### Open the app on a phone on the same Wi-Fi
The dev script is configured to expose Vite on your local network. After `npm run dev`, look for a line like:

```text
Network: http://192.168.1.20:5173/
```

Open that network URL on your phone while the phone and computer are connected to the same Wi-Fi. If Windows Firewall asks, allow Node.js on your **Private network**. Do not expose the development server to public/untrusted networks.

If no Network URL appears, run:

```bash
npm run dev -- --host 0.0.0.0
```

The phone and PC must be on the same Wi-Fi, and the router must not have client/AP isolation enabled.

## Build and preview
```bash
npm run build
npm run preview
```

## Deploy to Vercel
1. Push this project to GitHub.
2. Sign in to Vercel and import the repository.
3. Use Vite as the framework.
4. Build command: `npm run build`
5. Output directory: `dist`
6. Deploy.

The `vercel.json` file is included.

## Install on a phone

Deploy the site over HTTPS, open it in a supported mobile browser, then use **Add to Home Screen / Install app**. The installed app name is SCANIO. Camera scanning requires HTTPS (or localhost) and camera permission. Scanner formats depend on the browser's BarcodeDetector implementation; browsers without it show a clear fallback message.

## Important payment / USSD limitation

The USSD/number generator encodes the entered USSD string (for example, a carrier-specific `*712*number*amount#` pattern) as QR text. It does **not** connect to a mobile operator, bank, wallet or payment gateway and cannot top up or transfer money automatically. After scanning, the user must review the code and explicitly confirm the action in the phone dialer/operator flow. Never assume a scan completed a payment. Confirm the exact USSD syntax with the relevant operator before use.

Barcode scanning is available only for formats exposed by the browser's BarcodeDetector API. Barcode Studio generates common linear and 2D formats through bwip-js; individual symbologies enforce their own input rules.

## QR behavior and privacy
- QR codes are static: the destination/content is encoded directly in the QR.
- URL QR codes open the encoded URL directly. They do not depend on SCANIO being online.
- Wi-Fi uses the standard `WIFI:` payload format.
- WhatsApp uses `https://wa.me/`.
- Email uses `mailto:`, contact uses vCard 3.0, and SMS uses `SMSTO:`.
- Content is generated locally in the browser and is not sent to a SCANIO backend.
- Anyone who scans a QR can read its encoded content. Do not encode private information into a QR code that will be shared publicly.
- A center logo may reduce scan reliability. The app switches to high error correction when a logo is used, but always test with multiple phone cameras before printing.
- SVG export does not include the optional center logo; PNG export does.

## Contact links
The footer includes the supplied contact details:
- Handle: @mowiilow
- Email: info.mowiilow@gmail.com
- WhatsApp: +252 611 393 244


## SCANIO 1.1 update

- Installed PWA uses standalone display (the browser address/title bar is removed after the user installs the app from a supported browser). A normal website tab cannot hide browser chrome.
- Mobile app shell uses a fixed viewport and safe-area-aware bottom navigation. QR Studio has a dedicated full-height mobile workspace and a working Back to Create action.
- USSD amount is optional: if entered, the code includes amount and ends with `#`; if omitted, it ends with `*` for manual amount entry in the dialer. The scan result offers an explicit Open dialer action. A scan never confirms or completes a payment.
- About includes developer details supplied by the owner: Mohamed Ahmed Isack, Full-stack Developer, info.mowiilow@gmail.com, github.com/mowiilow, mowiilow.netlify.app and WhatsApp +252611393244.
- Barcode Studio uses bwip-js and includes common retail, industrial and 2D formats (availability/validation depends on the selected symbology).
- Scan controls include camera lens, resolution preference, torch toggle where supported, vibration and sound feedback options. Device/browser capabilities can limit individual controls.

Install dependencies and run: `npm install` then `npm run build`. Camera access and PWA installation require HTTPS (or localhost).


## SCANIO 1.1.0 maintenance update

This package keeps the application version at **1.1.0**. The developer portrait is served from `public/developer-profile.webp`. Activity alerts cover QR creation, camera/image scanning, and PNG/SVG/barcode downloads. Notification preferences and recent activity are stored locally in the browser.

### Install and run

```bash
npm install
npm run dev
```

The `bwip-js` runtime dependency is declared in `package.json`; install project dependencies with `npm install` before opening/building the project. A TypeScript declaration shim is included under `src/types/bwip-js.d.ts` to prevent the missing type-declaration diagnostic when the package is installed.

### Notification limitations

Browser/system notifications require browser permission and a supported browser/PWA installation. They are generated while SCANIO is running; notifications while the app is fully closed require a push-notification service and server-side push subscription, which this offline/local-only project does not include. The optional in-app tone follows browser/media audio routing; the browser cannot reliably read or override every device's Silent Mode or Do Not Disturb state. Those modes remain controlled by the operating system.
