// Approved bounded model templates for Stage 1 Model Lab (no arbitrary code or notebooks)

export const MODEL_TEMPLATES = [
  {
    id: "tiny-vision-cpu",
    name: "Tiny Vision Classifier (CPU Preset)",
    family: "Frozen Feature Extractor + Linear Head",
    compute: "CPU Preset",
    creditCostBase: 2,
    maxEpochs: 15,
    recommendedEpochs: 10,
    allowedImageSizes: [128, 224],
    timeoutLabel: "3 min hard timeout",
    description:
      "Fast, low-credit starter architecture ideal for first experiments on curated 2–5 class datasets.",
    guardrail: "Whitelist template v1.4 • No custom Python packages or shell access",
  },
  {
    id: "mobilenetv2-transfer",
    name: "MobileNetV2 Transfer Head (GPU Queue)",
    family: "MobileNetV2 Pretrained Backbone + Tuned Head",
    compute: "GPU Queue",
    creditCostBase: 4,
    maxEpochs: 15,
    recommendedEpochs: 12,
    allowedImageSizes: [128, 224],
    timeoutLabel: "5 min hard timeout",
    description:
      "Higher-accuracy vision preset with frozen backbone and controlled head fine-tuning for campus & WorkLab projects.",
    guardrail: "Whitelist template v2.1 • Capped 1 GPU per worker, isolated container",
  },
];

export const HYPERPARAMETER_BOUNDS = {
  epochs: { min: 3, max: 15, step: 1, safeNote: "Bounded 3–15 epochs (Student Plus limit)" },
  imageSizes: [
    { value: 128, label: "128 × 128 px (Fast)", note: "Lower compute credit cost" },
    { value: 224, label: "224 × 224 px (Standard)", note: "Sharper edge detection (+1 credit)" },
  ],
  splits: [
    { value: "80/20", label: "80% Train / 20% Validation" },
    { value: "75/25", label: "75% Train / 25% Validation" },
  ],
};
