# Md Mobashir Reza — Academic Portfolio & Research Website

Personal academic portfolio and trilingual (English / বাংলা / नेपाली) **Education & Research Hub**, built as a static **React + TypeScript + Vite** SPA configured for **Vercel**.

---

## Vercel Deployment (Zero Backend Required)

`vercel.json` is configured with clean URLs (`BrowserRouter`), SPA fallback rewrites (excluding `/images/`, `/assets/`, `/src/assets/`, `/documents/`, `robots.txt`, `sitemap.xml`, and `favicon.svg`), security headers, and static asset caching. `.npmrc` includes `legacy-peer-deps=true` so Vercel installs dependencies cleanly.

### Option 1: GitHub → Vercel (Recommended)
1. Push this project to a GitHub repository.
2. Open [Vercel](https://vercel.com/) → **Add New → Project**.
3. Import the repository — Vercel automatically detects:
   - **Framework:** Vite
   - **Install Command:** `npm install`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Click **Deploy** (no Environment Variables required).

### Option 2: Vercel CLI
```bash
npm install
npm run build
npx vercel --prod
```

After deployment, replace `https://YOUR-PROJECT.vercel.app` inside `public/sitemap.xml` with your live Vercel domain.

---

## Updating Assets & Content

- **Portrait & Uploaded Certificates:** Stored in `public/assets/aistudio/` and served directly at `/assets/aistudio/...`.
- **Documentary & Technical Photos:** Stored in `public/images/` (served at `/images/...`) and `src/assets/images/` (copied into `dist/src/assets/images/` during `npm run build`).
- **Academic CV & PDFs:** Place approved PDFs inside `public/documents/` or upload them in the site's **Portfolio Manager** (stored locally in the browser).
- **Text & Translations:** Edit `src/data/portfolioData.ts` (academic records, nanomaterials, publications, credentials, certificates, teaching, Education & Research Hub) and `src/data/translations.ts` (English, বাংলা, and नेपाली UI copy).

---

## Local Commands

```bash
npm install
npm run dev      # Start local dev server on port 3000
npm run lint     # TypeScript check (tsc --noEmit)
npm run build    # Build production bundle into dist/
npm run preview  # Preview dist/ locally
```
