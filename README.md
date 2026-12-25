# Md Mobashir Reza — Academic Portfolio & Research Website

Personal academic portfolio and bilingual (English / বাংলা) **Education & Research Hub** built as a lightweight static **React + TypeScript + Vite** single-page application.

No backend server, database, or environment variables are required to deploy this site on **Vercel**.

---

## Deploying to Vercel

### Option 1: Via GitHub (Recommended)
1. Push this project folder to a GitHub repository.
2. Sign in to [Vercel](https://vercel.com/) and click **Add New → Project**.
3. Import your GitHub repository.
4. Vercel automatically detects `vercel.json`:
   - **Framework Preset:** Vite
   - **Install Command:** `npm install`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
5. Click **Deploy** (no Environment Variables required).

### Option 2: Via Vercel CLI
```bash
npm install
npm run build
npx vercel --prod
```

---

## Replacing Your Photo & Documents Permanently

- **Profile Photo:** Save your verified headshot inside `public/profile.jpg` (or upload temporarily via the browser button on the About page for preview), then point `PortraitFrame.tsx` to `'/profile.jpg'`.
- **Academic CV & PDFs:** Place approved PDFs inside `public/documents/` (for example `public/documents/Md_Mobashir_Reza_Academic_CV.pdf`) and wire the corresponding link in `src/pages/CredentialsPage.tsx` and `src/pages/HomePage.tsx`.
- **Updating Academic Data:** Edit `src/data/portfolioData.ts` (publications, BCSIR records, nanomaterials, credentials, teaching, Education & Research Hub, blog topics) and `src/data/translations.ts` (English & Bangla UI copy).

---

## Local Development & Verification

```bash
npm install
npm run dev      # Start local dev server
npm run lint     # TypeScript check (tsc --noEmit)
npm run build    # Production build into dist/
npm run preview  # Preview dist/ locally
```

---

## Contact Form Notes

The **Connect With Me** form validates enquiries client-side and launches the visitor's default email app (`mdreza.iu.01@gmail.com`) or **WhatsApp** (`+9779801772666`) with their filled message, plus provides a one-click **Copy Draft** button. No submissions are stored on a third-party database. To receive submissions directly in your inbox without opening an email/WhatsApp app, connect a free endpoint such as Formspree or Web3Forms.
