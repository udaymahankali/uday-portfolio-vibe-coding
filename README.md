# Uday Mahankali Portfolio — v2 (Orange & White Edition)

A modern, mobile-responsive personal portfolio built with **HTML**, **Tailwind CSS (CLI build)**, and **vanilla JavaScript**, featuring smooth left-to-right slide transitions and a clean orange-and-white design system.

## Run Locally
1. Install dependencies (first time only):
   ```bash
   npm install
   ```
2. Build production CSS (or watch during development):
   ```bash
   npm run build
   # or
   npm run dev
   ```
3. Serve the site locally (for example, `npx serve .` or VS Code Live Server) and open `index.html`.

## Included Features
- **7-Slide Left-to-Right Navigation:** Home, About & TechAmuse, Education, Skills, Projects, Certificates, and Contact with Next/Prev controls, dot indicators, URL hash sync, keyboard arrows (`←` / `→`), and mobile touch swipe.
- **Enlarged Hero Portrait:** Preserves `assets/profile.jpeg` with responsive framing alongside `assets/resume.pdf` View and Download buttons.
- **Modern Card System:** Consistent white cards with subtle shadows, hover transitions, and burnt-orange accents.
- **Interactive Certificate Filtering:** Category filters (`All`, `AI & GenAI`, `Programming`, `Web & Analytics`) across all 10 certificate PDFs in `assets/certificates/`, plus AI Carnival participation.
- **Deployment Ready:** Configured with `vercel.json` and `.github/workflows/deploy.yml` for GitHub + Vercel automated CI/CD.
- **Legacy Backup:** Original v1 portfolio files are preserved locally in `backup-v1/` (excluded from Git/Vercel via `.gitignore` and `.vercelignore`).
