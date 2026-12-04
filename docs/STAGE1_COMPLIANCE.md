# Stage 1 Compliance & Architecture Boundary Note

**Date Checked:** 5 December 2026  
**Rulebook Window:** Prior to 11 December 2026, 12:00 PM Bangladesh Time

## Stage 1 Constraints Verified
- [x] Next.js App Router under `/app` using JavaScript (`.js`/`.jsx`), not TypeScript (`.ts`/`.tsx`).
- [x] Tailwind CSS + `lucide-react` + local custom SVG illustrations/charts.
- [x] Hardcoded mock data only (`data/*.js`).
- [x] Zero `app/api/` route handlers or server actions performing business logic.
- [x] Zero Prisma schemas, Neon database clients, or SQL migrations.
- [x] Zero authentication backends, session cookies, or real user accounts.
- [x] Zero Cloudflare R2 uploads, presigned URLs, bKash/SSLCOMMERZ payment code, RunPod/Modal workers, Python ML scripts, or live LLM calls.
- [x] Visible `"Prototype simulation — no backend or ML worker connected"` and `"Simulation — no model is being trained"` labels across interactive flows.
- [x] No claims of "unlimited cloud training", "Bangladesh's first", or unverified commercial traction.

## Planned Stage 2 Boundaries (11–20 Dec 2026 Only)
Only after the official build window opens on 11 Dec 2026 at 12:00 PM will the team implement:
1. Neon PostgreSQL + Prisma ORM schema (`User`, `Organisation`, `CreditLedger`, `Dataset`, `TrainingJob`, `ModelVersion`, `ProjectTemplate`, `Order`).
2. Next.js Node.js Route Handlers with role/ownership checks and quota enforcement.
3. Cloudflare R2 short-lived signed URLs for validated dataset uploads/artifacts.
4. Asynchronous RunPod Serverless Python + PyTorch worker templates with hard timeouts and max worker caps.
5. Grounded Model Analyzer & AI Tutor endpoints, plus server-verified payment integration when ready.
