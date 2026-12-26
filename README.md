# Md Mobashir Reza — Academic Portfolio & Research Website

Personal academic portfolio and bilingual (English / বাংলা) **Education & Research Hub**, built exclusively as a static **React + TypeScript + Vite** site configured for **Vercel**.

---

## Vercel Deployment (Zero Backend Required)

`vercel.json` is pre-configured with clean URLs (`BrowserRouter`), SPA rewrites, security headers, and immutable static asset caching.

### Option 1: GitHub → Vercel (Recommended)
1. Push this project to a GitHub repository.
2. Open [Vercel](https://vercel.com/) → **Add New → Project**.
3. Select the repository — Vercel automatically detects:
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

After deployment, replace `https://YOUR-PROJECT.vercel.app` inside `public/sitemap.xml` with your live Vercel URL.

---

## Replacing Your Photo & Documents

- **Headshot Photo:** Save your verified photo as `public/profile.jpg` and update `PortraitFrame.tsx` to render `/profile.jpg`.
- **Academic CV & PDFs:** Place approved PDFs inside `public/documents/` (for example `public/documents/Md_Mobashir_Reza_Academic_CV.pdf`) and wire the download links on `HomePage.tsx` and `CredentialsPage.tsx`.
- **Updating Content:** Edit `src/data/portfolioData.ts` (academic records, nanomaterials, publications, credentials, teaching, Education & Research Hub) and `src/data/translations.ts` (English & বাংলা UI copy).

---

## Local Commands

```bash
npm install
npm run dev      # Start local dev server
npm run lint     # TypeScript check (tsc --noEmit)
npm run build    # Build production bundle into dist/
npm run preview  # Preview dist/ locally
```
