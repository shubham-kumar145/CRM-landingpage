# Beas Suite – Landing Page

React 18 + Vite 5 + Tailwind CSS 3. Single page, no backend.

## Run locally
```bash
npm install
npm run dev        # http://localhost:5173
```

## Build
```bash
npm run build      # output in /dist
npm run preview    # test the build
```

## Deploy
- **Vercel**: import the repo → Framework "Vite" → Build `npm run build` → Output `dist`. (`vercel.json` included)
- **Netlify**: Build `npm run build`, Publish `dist`. (`public/_redirects` included)
- **Any static host / Nginx / S3**: upload the contents of `dist/`.

## Edit content
- All text, prices, links: `src/data/content.js`
  - `APP_URL` – where "Login" / "Start Free Trial" go (now `https://crm-saas.asynk.in/`)
  - `CONTACT_EMAIL` – sales email for "Talk to Sales" / "Book a Free Demo"
  - `plans` – replace the sample prices with your real ones
- Brand colours: `tailwind.config.js` → `colors.brand`, `colors.navy`
- Logo: `LogoMark` in `src/components/Icon.jsx` (or swap for `<img src="/logo.png" />` and put your logo in `public/`)
- Favicon: `public/favicon.svg`

## What's new (v2)
- Animations with **framer-motion**: rotating hero words, 3D mouse-tilt screenshot, floating cards, scroll reveal, auto-playing "Why Beas Suite" list, animated lead-to-cash flow, count-up stats, scroll progress bar.
- Real app screenshots in `public/screens/` (user name and photo covered). Replace them any time with fresh ones of the same name.
- Plans and FAQ answers come from the app's Plans and Help & FAQ pages.
