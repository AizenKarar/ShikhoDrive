# ShikhoDrive — How to Train Your AI (Aethermind 2026 Stage 1 Prototype)

**Learn AI. Train Models. Drive Innovation.**

ShikhoDrive is a Bangla-first, project-based AI learning and bounded cloud model-building platform concept designed for university students and educational institutions in Bangladesh (Aethermind 2026 — Section 2.6 Education / EdTech; aligned with **SDG 4, Target 4.4**).

> **CRITICAL STAGE 1 SCOPE NOTICE (Aethermind Compliance)**  
> This repository contains **ONLY the Stage 1 static frontend prototype and documentation** prepared prior to **11 December 2026, 12:00 PM Bangladesh time**.  
> - **All training runs, progress curves, confusion matrices, unseen predictions, AI Tutor replies, credit ledgers, and WorkLab kit orders are simulated using hardcoded local mock data.**  
> - **NO backend, authentication, Prisma/Neon database schemas, API route handlers, file uploads/R2 storage, payment gateways (bKash/SSLCOMMERZ), job queues, cloud workers, Python, TensorFlow/PyTorch, ML execution, or live LLM calls are implemented in this Stage 1 build.**

---

## Pages & Routes Implemented (`/app` App Router Structure)

This project uses the Next.js App Router directly under `/app` (not `/src/app`) and JavaScript (`.js`/`.jsx`) only:

| Page | Route | Purpose |
| :--- | :--- | :--- |
| **Home** | `/` | Brand promise, Bangladesh practical skills gap, 6-step platform loop, key modules, WorkLab preview, 2-minute walkthrough modal, and CTAs |
| **Learn AI** | `/learn` | Beginner, Intermediate, and Advanced learning tracks with level, Bangla/English, and topic filters |
| **Lesson** | `/learn/[slug]` & `/lesson` | Interactive lesson with visual analogy card, Bangla/English toggle, accordion sections, and browser-state comprehension quiz |
| **Student Dashboard** | `/dashboard` | Fictional demo learner profile (`Rafiq Hasan`), learning progress, simulated credits widget, saved projects, and recent sample runs |
| **AI Model Lab** | `/lab` | 3-column guided lab: curated sample datasets, Dataset Coach checks, approved model templates, bounded hyperparameters, and credit cost estimator |
| **Training Monitor** | `/lab/monitor` | Simulated job lifecycle (`Submitted → Queued → Training → Completed`), SVG curves, worker logs, and cancel/fault policy demos |
| **Model Evaluation** | `/evaluation` | Simulated `v1` vs `v2` metrics, SVG curves, confusion matrix, example gallery, unseen test sample simulator, and Model Analyzer |
| **AI Tutor Preview** | `/tutor` | Grounded Bangla/English AI Tutor preview using prewritten context-aware replies (clearly labelled no live LLM) |
| **Project WorkLab** | `/worklab` | Filterable catalogue of dataset-only projects and optional robotics/hardware kits |
| **Kit Detail** | `/worklab/[slug]` | Full project guide, Bill of Materials (BOM) with placeholder BDT pricing, safety notices, demo cart, and UI-only quote modal |
| **Pricing & Universities** | `/pricing` | Monthly/Annual B2C student plans (proposed hypotheses), B2B Club/Department/Campus licences, simulated campus dashboard, and frontend-only pilot form |

---

## Primary Clickable Demo Journey

1. Open `/` and click **Explore AI Lab** or **Explore Learning Paths** (or open the **2-Minute Judge Demo Flow** modal).
2. Open the beginner lesson `/learn/build-your-first-image-classifier` (or `/lesson`) to inspect the visual learning card and quiz.
3. Visit `/dashboard` and open the sample **Image Classifier** project in `/lab`.
4. Select a curated dataset (`Campus Waste Sorting`), choose an approved template (`MobileNetV2 Transfer Head`), review bounded controls and estimated credit cost, and click **Run training demo**.
5. Observe the simulated `Submitted → Queued → Training → Completed` flow in `/lab/monitor` with the visible `"Prototype simulation — no backend or ML worker connected"` banner.
6. Click **Open Evaluation & Analyzer** (`/evaluation`) to compare `v1` vs `v2`, test an unseen sample image, and read the Analyzer explanation.
7. Open `/worklab/ai-smart-car` to inspect the BOM, local-inference safety warning, and UI-only quote request.
8. Finish on `/pricing` to review student credit tiers and the B2B Campus Licence model.

---

## Local Setup & Scripts

### Prerequisites
- Node.js 18+ (or 20+) and npm

### Install & Run
```bash
npm install
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build & Lint
```bash
npm run lint
npm run build
npm run start
```

---

## Deployment (Public Stage 1 Static Frontend)

Deploy directly from GitHub to **Vercel** (recommended for Next.js App Router) or **Netlify**:
- Framework preset: `Next.js`
- Build command: `npm run build`
- Environment variables / secrets required: **None** (Stage 1 has zero backend keys, database URLs, or AI API keys).
- Public deployed link (add after deployment): `https://<your-vercel-deployment-url>.vercel.app`

---

## Team Contribution Notes (Aethermind Compliance)

- **Stage 1 (Before 11 Dec 2026, 12:00 PM):** Static frontend prototype, design system, mock data fixtures, and compliance documentation only.
- **Stage 2 (11–20 Dec 2026 Build Window):** Each registered team member must commit from their own GitHub account on at least 8 of 10 days when implementing Neon PostgreSQL, Prisma ORM, authentication, Cloudflare R2 storage, RunPod Serverless Python ML workers, and verified payments.

---

## AI Tools, Open-Source Libraries & Asset Disclosures

Per Aethermind 2026 open-source and AI disclosure rules:

1. **Open-Source Frameworks & Libraries**
   - **Next.js (`16.5.0`)** — MIT License (App Router frontend framework)
   - **React (`19.3.1`) & React DOM (`19.3.1`)** — MIT License
   - **Tailwind CSS (`4.3.3`) & `@tailwindcss/turbopack`** — MIT License (utility styling)
   - **Lucide React (`lucide-react`)** — ISC License (UI icons)
   - **Geist & Geist Mono (`next/font/google`)** — SIL Open Font License / Vercel Font

2. **Visual Assets (`/public/images/*.svg`)**
   - `logo-mark.svg`, `hero-lab.svg`, `kit-smart-car.svg`, `kit-gesture.svg`, `kit-waste.svg`, `kit-classifier.svg`
   - All custom SVG illustrations in `public/images/` were authored specifically for this prototype; no third-party copyrighted stock images or unlabelled AI-generated photos/videos are included.

3. **AI Assistance & Outside APIs**
   - **Live external AI/LLM APIs connected in Stage 1:** None (`0`).
   - **AI coding assistance disclosure:** AI coding assistance (Gemini / Antigravity) was used to scaffold and refine the Stage 1 static Next.js frontend UI components, mock datasets, and documentation strictly within Aethermind Stage 1 static-only boundaries.
   - **Simulated AI copy:** All AI Tutor replies, Dataset Coach diagnostics, and Model Analyzer explanations in `data/` are static prewritten educational fixtures.

---

## Licence

Intended for open-source release under an OSI-approved licence (such as **MIT** — add a `LICENSE` file before final public submission if not yet committed).
