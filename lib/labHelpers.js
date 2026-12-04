// Pure client-side calculation helpers for Model Lab Stage 1 prototype
// Note: These calculate simulated display estimates from hardcoded mock templates only.

export function calculateEstimatedCredits({
  dataset,
  modelTemplate,
  epochs,
  imageSize,
  augmentation,
}) {
  if (!dataset || !modelTemplate) return 2;
  const baseWeight = modelTemplate.creditCostBase || 2;
  const epochFactor = epochs > 10 ? 2 : epochs > 5 ? 1 : 0;
  const sizeFactor = imageSize === 224 ? 1 : 0;
  const augFactor = augmentation ? 0.5 : 0;
  const datasetFactor = dataset.imageCount > 400 ? 1 : 0;
  return Math.max(1, Math.round(baseWeight + epochFactor + sizeFactor + augFactor + datasetFactor));
}

export function getEstimatedDurationLabel({ modelTemplate, epochs, imageSize }) {
  const baseSeconds = modelTemplate?.compute === "GPU Queue" ? 55 : 35;
  const totalSeconds = baseSeconds + epochs * 4 + (imageSize === 224 ? 18 : 0);
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `~${mins}m ${secs}s (simulated)`;
}
