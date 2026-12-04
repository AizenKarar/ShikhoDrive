// Hardcoded simulated training run curves, logs, confusion matrices & Model Analyzer results
// Stage 1 notice: All values are static prewritten demonstration fixtures.

export const SIMULATED_EPOCH_SERIES = [
  { epoch: 1, trainLoss: 1.12, valLoss: 1.09, trainAcc: 0.41, valAcc: 0.44 },
  { epoch: 2, trainLoss: 0.91, valLoss: 0.89, trainAcc: 0.56, valAcc: 0.58 },
  { epoch: 3, trainLoss: 0.74, valLoss: 0.76, trainAcc: 0.67, valAcc: 0.66 },
  { epoch: 4, trainLoss: 0.61, valLoss: 0.65, trainAcc: 0.74, valAcc: 0.72 },
  { epoch: 5, trainLoss: 0.50, valLoss: 0.56, trainAcc: 0.80, valAcc: 0.77 },
  { epoch: 6, trainLoss: 0.42, valLoss: 0.49, trainAcc: 0.84, valAcc: 0.81 },
  { epoch: 7, trainLoss: 0.35, valLoss: 0.43, trainAcc: 0.88, valAcc: 0.84 },
  { epoch: 8, trainLoss: 0.29, valLoss: 0.39, trainAcc: 0.90, valAcc: 0.86 },
  { epoch: 9, trainLoss: 0.25, valLoss: 0.36, trainAcc: 0.92, valAcc: 0.88 },
  { epoch: 10, trainLoss: 0.22, valLoss: 0.34, trainAcc: 0.93, valAcc: 0.89 },
];

export const SIMULATED_LOG_EVENTS = [
  { step: 1, time: "00:01", tag: "QUOTA", text: "Simulated credit check: 4 credits reserved (24 available)." },
  { step: 1, time: "00:02", tag: "VALIDATOR", text: "Verified whitelist model template & 360 JPG images (no custom code)." },
  { step: 2, time: "00:04", tag: "QUEUE", text: "Job queued in simulated worker pool (Position #2, est. wait ~8s)." },
  { step: 2, time: "00:07", tag: "WORKER", text: "Isolated worker slot #2 ready; fetched dataset via short-lived scoped path." },
  { step: 3, time: "00:12", tag: "TRAIN", text: "Epoch 2/10 — train_loss=0.91, val_loss=0.89, val_acc=58% (simulated)." },
  { step: 3, time: "00:18", tag: "TRAIN", text: "Epoch 5/10 — train_loss=0.50, val_loss=0.56, val_acc=77% (simulated)." },
  { step: 3, time: "00:24", tag: "TRAIN", text: "Epoch 8/10 — train_loss=0.29, val_loss=0.39, val_acc=86% (simulated)." },
  { step: 4, time: "00:29", tag: "EVAL", text: "Epoch 10/10 complete — final val_acc=89%, precision=0.89, recall=0.88 (simulated)." },
  { step: 4, time: "00:31", tag: "ARTIFACT", text: "Saved simulated model artifact v2 + confusion matrix report." },
];

export const MODEL_VERSIONS = {
  v1: {
    id: "v1",
    label: "v1 — Baseline (Tiny Vision, No Augmentation)",
    datasetName: "Campus Waste Sorting (v1 Raw)",
    templateName: "Tiny Vision Classifier (CPU Preset)",
    epochs: 8,
    trainAcc: 0.88,
    valAcc: 0.76,
    valLoss: 0.62,
    precision: 0.77,
    recall: 0.75,
    f1: 0.75,
    creditsCharged: 2,
    classes: ["Plastic Bottle", "Organic Waste", "Paper Cup"],
    // Row = True class, Col = Predicted class
    confusionMatrix: [
      [17, 2, 6],
      [1, 21, 2],
      [5, 2, 16],
    ],
    curve: [
      { epoch: 1, trainLoss: 1.18, valLoss: 1.15, trainAcc: 0.39, valAcc: 0.41 },
      { epoch: 2, trainLoss: 0.96, valLoss: 0.94, trainAcc: 0.54, valAcc: 0.53 },
      { epoch: 3, trainLoss: 0.79, valLoss: 0.82, trainAcc: 0.66, valAcc: 0.62 },
      { epoch: 4, trainLoss: 0.64, valLoss: 0.73, trainAcc: 0.75, valAcc: 0.68 },
      { epoch: 5, trainLoss: 0.52, valLoss: 0.68, trainAcc: 0.81, valAcc: 0.72 },
      { epoch: 6, trainLoss: 0.43, valLoss: 0.65, trainAcc: 0.84, valAcc: 0.74 },
      { epoch: 7, trainLoss: 0.36, valLoss: 0.63, trainAcc: 0.86, valAcc: 0.75 },
      { epoch: 8, trainLoss: 0.31, valLoss: 0.62, trainAcc: 0.88, valAcc: 0.76 },
    ],
    examples: [
      {
        id: "ex-1",
        title: "PET Water Bottle (Desk Light)",
        trueLabel: "Plastic Bottle",
        predictedLabel: "Paper Cup",
        confidence: "61%",
        isCorrect: false,
        reason: "Strong overhead glare washed out bottle transparency, resembling white cup edges.",
      },
      {
        id: "ex-2",
        title: "Banana Peel & Tea Leaves",
        trueLabel: "Organic Waste",
        predictedLabel: "Organic Waste",
        confidence: "93%",
        isCorrect: true,
        reason: "Distinct color and texture features cleanly separated Organic Waste.",
      },
      {
        id: "ex-3",
        title: "Crushed Disposable Cup",
        trueLabel: "Paper Cup",
        predictedLabel: "Plastic Bottle",
        confidence: "54%",
        isCorrect: false,
        reason: "Crushed silhouette looked similar to crumpled plastic under single-angle photos.",
      },
      {
        id: "ex-4",
        title: "Green Bottle (Outdoor Shade)",
        trueLabel: "Plastic Bottle",
        predictedLabel: "Plastic Bottle",
        confidence: "84%",
        isCorrect: true,
        reason: "Clear cap silhouette and label band gave confident match.",
      },
    ],
    analyzer: {
      headline: "Evidence-Based Diagnosis: Plastic Bottle ↔ Paper Cup Confusion (v1)",
      summary:
        "In v1, 6 out of 25 Plastic Bottles were misclassified as Paper Cups and 5 Paper Cups were predicted as Plastic Bottles. Training accuracy (88%) is 12 points higher than validation accuracy (76%), showing mild overfitting to background lighting.",
      evidenceBullets: [
        "Off-diagonal errors: Plastic ↔ Paper accounts for 11 of 17 total validation mistakes (65%).",
        "Validation loss flattened after Epoch 6 (0.65 → 0.62) while training loss kept falling (0.43 → 0.31).",
      ],
      recommendation:
        "Switch to MobileNetV2 Transfer Head (224px), enable Horizontal Flip + Brightness Augmentation, and train for 10–12 epochs to separate clear bottle reflections from paper textures.",
    },
  },
  v2: {
    id: "v2",
    label: "v2 — Improved (MobileNetV2 + Augmentation)",
    datasetName: "Campus Waste Sorting (360 imgs, Augmented)",
    templateName: "MobileNetV2 Transfer Head (GPU Queue)",
    epochs: 10,
    trainAcc: 0.93,
    valAcc: 0.89,
    valLoss: 0.34,
    precision: 0.89,
    recall: 0.88,
    f1: 0.89,
    creditsCharged: 4,
    classes: ["Plastic Bottle", "Organic Waste", "Paper Cup"],
    confusionMatrix: [
      [22, 1, 2],
      [0, 23, 1],
      [2, 2, 19],
    ],
    curve: SIMULATED_EPOCH_SERIES,
    examples: [
      {
        id: "ex-v2-1",
        title: "PET Water Bottle (Desk Light)",
        trueLabel: "Plastic Bottle",
        predictedLabel: "Plastic Bottle",
        confidence: "88%",
        isCorrect: true,
        reason: "224px resolution + brightness augmentation preserved bottle neck & cap cues.",
      },
      {
        id: "ex-v2-2",
        title: "Banana Peel & Tea Leaves",
        trueLabel: "Organic Waste",
        predictedLabel: "Organic Waste",
        confidence: "96%",
        isCorrect: true,
        reason: "Consistent high confidence across lighting angles.",
      },
      {
        id: "ex-v2-3",
        title: "Crushed Disposable Cup",
        trueLabel: "Paper Cup",
        predictedLabel: "Paper Cup",
        confidence: "83%",
        isCorrect: true,
        reason: "Transfer-learned texture filters recognized matte paper rim.",
      },
      {
        id: "ex-v2-4",
        title: "Wet Paper Cup with Sleeve",
        trueLabel: "Paper Cup",
        predictedLabel: "Plastic Bottle",
        confidence: "52%",
        isCorrect: false,
        reason: "Glossy sleeve reflected light similarly to a bottle label—add 15 sleeved cup examples for v3.",
      },
    ],
    analyzer: {
      headline: "Significant Gain (+13 pts Val Accuracy): Ready for Portfolio & WorkLab",
      summary:
        "Upgrading to MobileNetV2 Transfer Head with 224px input and augmentation lifted validation accuracy from 76% (v1) to 89% (v2). Plastic ↔ Paper confusion dropped from 11 errors to just 4 errors.",
      evidenceBullets: [
        "Train–validation gap narrowed from 12 percentage points (v1) to 4 percentage points (v2).",
        "Organic Waste achieved 96% recall (23/24 correct) on validation split.",
      ],
      recommendation:
        "Save v2 to your portfolio or test it inside the Waste Sorting WorkLab project. Optional v3 experiment: collect 15 photos of glossy coffee sleeves.",
    },
  },
};

export const UNSEEN_TEST_SAMPLES = [
  {
    id: "test-1",
    name: "Cafeteria Clear Bottle (Unseen Sample #1)",
    description: "Taken near window with mixed sunlight",
    v1Prediction: { label: "Paper Cup", confidence: "58%", note: "v1 fooled by bright glare" },
    v2Prediction: { label: "Plastic Bottle", confidence: "91%", note: "v2 detects cap & transparency" },
  },
  {
    id: "test-2",
    name: "Canteen Mango Peel (Unseen Sample #2)",
    description: "Natural outdoor shade background",
    v1Prediction: { label: "Organic Waste", confidence: "90%", note: "Strong color signal" },
    v2Prediction: { label: "Organic Waste", confidence: "97%", note: "High confidence match" },
  },
  {
    id: "test-3",
    name: "Tea Stall Paper Cup (Unseen Sample #3)",
    description: "White cup on wooden table",
    v1Prediction: { label: "Paper Cup", confidence: "74%", note: "Correct but lower margin" },
    v2Prediction: { label: "Paper Cup", confidence: "89%", note: "Clean rim & matte texture match" },
  },
];
