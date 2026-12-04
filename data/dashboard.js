// Simulated demo learner dashboard data (Stage 1 static prototype — fictional demo profile)

export const DEMO_LEARNER = {
  name: "Rafiq Hasan",
  role: "Demo Learner (No Real Auth)",
  institution: "Dept. of CSE — Demo University Campus",
  plan: "Student Plus (Simulated)",
  creditsRemaining: 24,
  creditsMonthlyQuota: 30,
  lessonsCompleted: 2,
  totalLessons: 6,
  completedModelsCount: 2,
  portfolioProjectsCount: 1,
};

export const CREDIT_LEDGER_SAMPLE = [
  { id: "led-1", event: "GRANT", delta: "+30", reason: "Monthly Student Plus demo allocation", date: "01 Dec 2026" },
  { id: "led-2", event: "CONSUME", delta: "-4", reason: "Waste Classifier v2 (MobileNetV2, 12 epochs)", date: "03 Dec 2026" },
  { id: "led-3", event: "CONSUME", delta: "-2", reason: "Waste Classifier v1 (Tiny Vision CPU, 8 epochs)", date: "02 Dec 2026" },
  { id: "led-4", event: "RELEASE", delta: "+2", reason: "Cancelled queued run #job-094 (credits released)", date: "02 Dec 2026" },
];

export const SAVED_PROJECTS = [
  {
    id: "proj-image-classifier",
    title: "Image Classifier — Campus Waste Sorter",
    status: "Ready for Demo Run",
    datasetId: "waste-sorting-campus",
    modelId: "mobilenetv2-transfer",
    bestValAccuracy: "89%",
    versions: 2,
    lastUpdated: "04 Dec 2026",
    href: "/lab?project=image-classifier",
    evalHref: "/evaluation",
    isFeaturedDemo: true,
  },
  {
    id: "proj-road-signs",
    title: "AI Smart Car — Road Sign Classifier",
    status: "Needs Data Balancing",
    datasetId: "bangla-road-signs-starter",
    modelId: "tiny-vision-cpu",
    bestValAccuracy: "74%",
    versions: 1,
    lastUpdated: "03 Dec 2026",
    href: "/lab?dataset=bangla-road-signs-starter",
    evalHref: "/evaluation?version=v1",
    isFeaturedDemo: false,
  },
];

export const RECENT_SAMPLE_RUNS = [
  {
    jobId: "sim-job-204",
    projectTitle: "Campus Waste Sorter (v2)",
    dataset: "Campus Waste Sorting (360 imgs)",
    template: "MobileNetV2 Transfer Head",
    status: "Completed (Simulated)",
    valAcc: "89%",
    creditsUsed: 4,
    duration: "1m 42s (sim)",
    href: "/evaluation?version=v2",
  },
  {
    jobId: "sim-job-198",
    projectTitle: "Campus Waste Sorter (v1)",
    dataset: "Campus Waste Sorting (Unaugmented)",
    template: "Tiny Vision Classifier",
    status: "Completed (Simulated)",
    valAcc: "76%",
    creditsUsed: 2,
    duration: "54s (sim)",
    href: "/evaluation?version=v1",
  },
  {
    jobId: "sim-job-191",
    projectTitle: "Dhaka Road Signs (v1)",
    dataset: "Dhaka Campus Road Signs",
    template: "Tiny Vision Classifier",
    status: "Needs Improvement",
    valAcc: "74%",
    creditsUsed: 2,
    duration: "48s (sim)",
    href: "/lab/monitor",
  },
];
