# Portfolio Upgrade Roadmap — Uday Mahankali (Vibe Coding Task)

This roadmap tracks the audit, implementation, and verification of the upgraded portfolio in `uday-portfolio-main`, built with an **orange-and-white palette**, **production Tailwind CSS CLI**, **7-slide left-to-right page transitions**, and **resume-synced content**.

> **Status:** Implementation Complete & Verified Locally — **Awaiting user preview approval before pushing to GitHub and deploying to Vercel.**

---

## 1. Backup & Architecture Summary

- **Complete Backup Created:** `backup-v1/` contains an exact copy of the original v1 portfolio (`index.html`, `styles.css`, `script.js`, `README.md`, and `assets/`). Excluded from Git and Vercel via `.gitignore` and `.vercelignore`.
- **Tailwind CSS CLI Setup:** Configured in `package.json` using `@tailwindcss/cli` + `tailwindcss` (`src/input.css` compiled and minified into `styles.css`). Zero CDN dependency.
- **Preserved Assets & Integrations:** Kept `assets/profile.jpeg`, `assets/resume.pdf`, all 10 certificate PDFs in `assets/certificates/`, original narrative copy, and Vercel Web Analytics (`/_vercel/insights/script.js`). Removed Google AdSense.

---

## 2. Requirements Implementation Checklist

| Requirement | Status | Implementation Details |
| :--- | :--- | :--- |
| **1. Orange & white colour scheme** | **Completed** | Crisp white surfaces (`#ffffff`) and subtle warm accents (`#fff7ed` / `accent-50`) paired with burnt-orange CTAs (`#ea580c` / `accent-600`) and slate typography (`#0f172a`, `#475569`) in `src/input.css` & `index.html`. |
| **2. Production Tailwind CSS CLI** | **Completed** | `package.json` scripts (`npm run dev`, `npm run build`) compile `src/input.css` into minified `styles.css`. Eliminated all dead/conflicting v1 CSS. |
| **3. Enlarged profile picture** | **Completed** | `assets/profile.jpeg` preserved unchanged and enlarged inside a gallery card (`max-w-[380px] sm:max-w-[430px] lg:max-w-[470px]`, `aspect-[4/5]`, `object-cover object-[center_28%]`). |
| **4. Modern card-based design** | **Completed** | All sections (`Home`, `About`, `TechAmuse`, `Education`, `Skills`, `Projects`, `Certificates`, `Contact`) use unified white cards with `border-slate-200/90`, subtle shadows, and hover lift/border transitions. |
| **5. Fully mobile-responsive layout** | **Completed** | Responsive grids, zero horizontal overflow, improved hamburger drawer (with `Escape` and outside-click closing), and touch-friendly controls. |
| **6. Smooth left-to-right page transitions** | **Completed** | 7-slide horizontal deck (`Home` → `About` → `Education` → `Skills` → `Projects` → `Certificates` → `Contact`) using `translateX`, `ResizeObserver` height sync, URL hash sync, floating Prev/Next & dot bar, keyboard `←`/`→`, mobile swipe, and `inert` + `prefers-reduced-motion` accessibility. |
| **7. Resume sync & bug fixes** | **Completed** | Fixed GitHub link (`github.com/udaymahankali`), updated VeriDoc AI tags (`Python`, `Flask`, `HTML`, `CSS`, `JavaScript`), added `CGPA: 7.28`, `Miyapur, Hyderabad`, `Soft Skills`, `Phone`, and `AI Carnival (Sept 2026)`. |
| **8. Certificate category filters** | **Completed** | Interactive filter pills (`All`, `AI & GenAI`, `Programming`, `Web & Analytics`) rendering all 10 certificate PDFs safely via DOM APIs in `script.js`. |
| **9. Automated deployment config** | **Prepared (Pending Push)** | Added `vercel.json`, `.github/workflows/deploy.yml`, `.gitignore`, and `.vercelignore`. Ready to push to GitHub and deploy to Vercel after user preview approval. |

---

## 3. Phased Execution Log

### Phase 1 — Backup & Tailwind CLI Setup
- [x] Backed up original project into `backup-v1/`.
- [x] Initialized `package.json` and installed `tailwindcss` + `@tailwindcss/cli` (`^4.3.5`).
- [x] Created `src/input.css` with custom `DM Sans` / `Playfair Display` typography, `accent` orange color tokens, slide deck transitions, and `prefers-reduced-motion` rules.
- [x] Compiled production `styles.css` via `npm run build`.

### Phase 2 — Upgraded HTML, Cards & Content Integrity
- [x] Rebuilt `index.html` with 7 cohesive slide sections, enlarged hero portrait card, Resume View/Download buttons, unified modern cards, custom SVG `UM.` favicon, Open Graph tags, and Vercel Analytics.
- [x] Removed Google AdSense script.
- [x] Fixed GitHub URL (`https://github.com/udaymahankali`) and synced resume facts (CGPA `7.28`, Miyapur location, VeriDoc AI stack tags, Soft Skills, AI Carnival participation, phone contact).

### Phase 3 — Slide Transitions, Filters & Accessibility
- [x] Upgraded `script.js` with safe DOM certificate card generation + 4 category filter buttons.
- [x] Implemented left-to-right `translateX` slide engine, `ResizeObserver` height syncing, URL hash routing, `inert`/`aria-hidden` focus isolation on off-screen slides, keyboard arrows, and touch swipe.
- [x] Added Copy Email button with instant feedback on the Contact slide.

### Phase 4 — Deployment Preparation (Local Only)
- [x] Added `.gitignore`, `.vercelignore`, `vercel.json`, and `.github/workflows/deploy.yml`.
- [x] Updated `README.md`, `ROADMAP.md`, and `flowchart.html` to reflect final implementation.

### Phase 5 — Local Verification & Preview
- [x] Built production CSS with `npm run build`.
- [x] Verified all 7 slides, enlarged portrait, certificate filters, Copy email fallback, mobile responsiveness, `flowchart.html`, and asset links via local HTTP server (`http://127.0.0.1:4173/`) in browser preview.

### Phase 6 — GitHub Push & Vercel Production Deploy (Awaiting User Approval)
- [ ] Initialize Git, commit changes, and push to GitHub (`github.com/udaymahankali`).
- [ ] Connect/deploy to Vercel and verify live URL (`uday-portfolio-udaymahankali.vercel.app`).
