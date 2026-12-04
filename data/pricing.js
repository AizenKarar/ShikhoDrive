// Proposed pricing hypotheses & B2B campus licensing (Stage 1 static prototype)
// Note: All figures are proposed test pricing hypotheses from the blueprint, not commercial guarantees.

export const B2C_PLANS = [
  {
    id: "explorer-free",
    name: "Explorer — Free",
    nameBn: "এক্সপ্লোরার — ফ্রি",
    monthlyPrice: 0,
    annualPrice: 0,
    badge: "Starter Access",
    highlight: false,
    description: "Try guided Bangla/English AI lessons and run your first curated starter model.",
    creditsLabel: "3–5 simulated starter credits / month",
    limits: [
      "Intro lessons & visual analogies",
      "1–2 curated starter datasets (no custom uploads)",
      "1 concurrent job • max 5 epochs • CPU preset",
      "1 active saved model project",
    ],
    ctaLabel: "Try Demo Free",
    ctaHref: "/lab",
  },
  {
    id: "student-plus",
    name: "Student Plus",
    nameBn: "স্টুডেন্ট প্লাস",
    monthlyPrice: 299,
    annualPrice: 2990,
    badge: "Most Popular (Proposed)",
    highlight: true,
    description: "Full beginner & intermediate labs, personal dataset quotas, and shareable portfolio.",
    creditsLabel: "~30 metered training credits / month",
    limits: [
      "Full beginner & intermediate curriculum + AI Tutor",
      "Up to 5 classes & 500 images (100–250 MB) after validation",
      "Up to 15 epochs • 5 min timeout • 2 queued jobs",
      "5 saved model versions + Model Analyzer insights",
    ],
    ctaLabel: "Preview Student Plus",
    ctaHref: "/dashboard",
  },
  {
    id: "student-pro",
    name: "Student Pro",
    nameBn: "স্টুডেন্ট প্রো",
    monthlyPrice: 599,
    annualPrice: 5990,
    badge: "Capstone & Clubs",
    highlight: false,
    description: "Higher credit allowance, larger approved vision presets, and priority queue within capacity.",
    creditsLabel: "~100 metered training credits / month",
    limits: [
      "All tracks including MobileNetV2 transfer & WorkLab guides",
      "Up to 10 classes & 2,000 images (500 MB–1 GB) validated",
      "Up to 30 epochs • 10 min timeout • priority queue lane",
      "20+ saved model versions & exportable portfolio cards",
    ],
    ctaLabel: "Preview Pro Lab",
    ctaHref: "/lab",
  },
];

export const B2B_PLANS = [
  {
    id: "club-pilot",
    name: "University Club Pilot",
    priceLabel: "৳25,000 – ৳35,000",
    periodLabel: "6-week guided pilot • up to ~50 seats",
    description: "Fast campus pilot for AI, robotics, and programming clubs running hands-on workshops.",
    features: [
      "Club coordinator dashboard & shared workshop credit pool",
      "2 guided practical ML labs + showcase rubric",
      "Curated WorkLab kit bundle compatibility list",
    ],
  },
  {
    id: "department-licence",
    name: "Department Licence",
    priceLabel: "৳1.2 – ৳1.8 lakh / year",
    periodLabel: "Annual licence • up to ~300 seats",
    description: "Built for CSE, EEE, Statistics, and Data Science departments integrating practical AI labs.",
    features: [
      "Instructor accounts, course assignments & due dates",
      "Class-level progress & CSV/PDF assessment summaries",
      "Pooled compute allowance with hard per-student caps",
    ],
  },
  {
    id: "campus-licence",
    name: "Campus Licence",
    priceLabel: "৳3.5 – ৳5.5 lakh / year",
    periodLabel: "Multi-department • ~1,000 seats",
    description: "University-wide practical AI infrastructure with institutional admin controls and SLA support.",
    features: [
      "Multiple departments & institutional admin role",
      "Negotiated compute pool & scheduled workshop warm capacity",
      "Tenant-isolated storage & SDG 4.4 outcome reporting",
    ],
  },
];

export const CAMPUS_DASHBOARD_PREVIEW = {
  university: "Demo University — Dept. of CSE (Simulated B2B View)",
  activeSeats: "112 / 150",
  activeLearners: 108,
  completedRunsThisMonth: 284,
  poolCreditsUsed: "1,140 / 2,000",
  cohorts: [
    { name: "CSE-310 Applied ML Lab (Sec A)", students: 42, completion: "78%", avgValAcc: "86%" },
    { name: "Robotics Club — Vision Workshop", students: 38, completion: "84%", avgValAcc: "88%" },
    { name: "EEE-405 Embedded AI Seminar", students: 32, completion: "69%", avgValAcc: "82%" },
  ],
};

export const PRICING_FAQS = [
  {
    q: "Why does ShikhoDrive use metered training credits instead of 'unlimited training'?",
    a: "Cloud GPU/CPU compute has real per-second costs. Metered credits and bounded templates keep pricing transparent, protect unit economics, and prevent runaway jobs—never falsely promising unlimited compute.",
  },
  {
    q: "Are the BDT prices and payment buttons live in Stage 1?",
    a: "No. Per Aethermind Stage 1 competition rules (prior to 11 Dec 2026, 12:00 PM), all prices shown are proposed test hypotheses and all payment/checkout actions are disabled UI previews. Production payments will evaluate server-verified bKash Online Business or SSLCOMMERZ only after the permitted build window.",
  },
  {
    q: "Can students use ShikhoDrive without an institutional account?",
    a: "Yes. Individual learners can start on Explorer Free or Student Plus/Pro without mandatory university verification, while departments can adopt Club Pilots or Department Licences separately.",
  },
];
