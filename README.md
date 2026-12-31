# Muhammad Sameer — Resume (React + Tailwind CSS)

**Live Demo:** [https://m-sameer-resume.vercel.app/](https://m-sameer-resume.vercel.app/)

A single-page, print-ready, ATS-friendly web version of Muhammad Sameer's resume built with **React**, **TypeScript**, **Vite**, and **Tailwind CSS**, deployed on **Vercel**.

## Features

- Faithful classic serif typography and layout matching the original PDF resume
- Single-page print stylesheet (`@media print`) — click **Download PDF** to save cleanly as a 1-page Letter PDF
- Copy-email button with instant confirmation and clickable `mailto:`, `tel:`, LinkedIn, and GitHub links
- All resume content separated into [`src/data/resume.ts`](src/data/resume.ts) for easy editing

## Local Development

```bash
npm install
npm run dev
```

## Build for Production

```bash
npm run build
npm run preview
```

## Deploy to Vercel

1. Push this folder to your GitHub repository:
   ```bash
   git init
   git add .
   git commit -m "Build resume with React and Tailwind CSS"
   git branch -M main
   git remote add origin https://github.com/sameer-04062004/Resume.git
   git push -u origin main
   ```
   *(If the repo already has commits, pull or push to a new branch as needed.)*
2. Go to [vercel.com](https://vercel.com), click **Add New Project**, and import `sameer-04062004/Resume`.
3. Vercel automatically detects **Vite** (configured in `vercel.json`):
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Click **Deploy**.

> **Note:** Remember to update the `linkedin.url` field in `src/data/resume.ts` with your exact LinkedIn profile URL before deploying.
