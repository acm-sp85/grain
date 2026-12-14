# GRAIN — Analog Renaissance (Next.js Replica)

A self-contained Next.js replica of [grainthemovie.com](https://www.grainthemovie.com/) with all images downloaded locally under `public/images/` and zero dependency on Squarespace.

## Pages Included
- `/` (and `/our-story`) — Full 9-section parallax landing page (Hero, Trailer modal, Directors, World Premiere, Synopsis, Watch Now, Featuring, Produced By, Subscribe & Contact Us).
- `/news` — 3×5 grid of all 15 festival screenings and streaming announcements.
- `/news/[year]/[month]/[day]/[slug]` — All 15 news articles with original URLs, images, links, and Previous/Next navigation.
- `/about` — 2-column About page with portrait and filmmakers' statement.

## Run Locally
```bash
npm install
npm run dev
```

## Build & Deploy (Free Static Hosting)
This project is configured with `output: "export"` in `next.config.ts`, so running:
```bash
npm run build
```
generates a fully static site in `out/` that you can deploy for free on:
- **Vercel** (connect repo and deploy automatically)
- **Cloudflare Pages** (build command: `npm run build`, output directory: `out`)
- **Netlify** (build command: `npm run build`, publish directory: `out`)
- **Any static host** (serve the `out/` directory)

## Optional: Connect Newsletter & Contact Forms
By default, the Subscribe and Contact forms show a clean confirmation state client-side. To receive real submissions without a backend, create a free form at [Formspree](https://formspree.io/) and set:
```bash
FORMSPREE_ENDPOINT=https://formspree.io/f/your-form-id
# Optional: enable Cloudflare Turnstile CAPTCHA widget on both forms
TURNSTILE_SITE_KEY=0x4AAAAAAA...
```
Both forms also include a built-in Formspree `_gotcha` honeypot and a minimum fill-time guard out of the box.
in your `.env.local` or hosting provider's environment variables.
