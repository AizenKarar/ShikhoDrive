// Project WorkLab: Detailed step-by-step AI & hardware build guides
// Optional kit bundles & BOMs are provided as a secondary convenience feature.

export const WORKLAB_PROJECTS = [
  {
    slug: "ai-smart-car",
    title: "AI Smart Car (Vision-Guided Robotics)",
    titleBn: "এআই স্মার্ট কার (ভিশন-গাইডেড রোবোটিক্স)",
    category: "Hardware Kit",
    level: "Intermediate",
    estimatedTime: "6–8 hours",
    hasHardware: true,
    image: "/images/kit-smart-car.svg",
    linkedModelTemplate: "MobileNetV2 Transfer Head (Exportable Tiny Preset)",
    kitPricePlaceholder: 4250,
    supplierStatus: "Optional Partner Bundle (Simulated Placeholder)",
    deliveryZone: "Dhaka, Chattogram, Rajshahi, Sylhet (2–4 days estimated)",
    summary:
      "A complete end-to-end robotics build guide: assemble a 2WD/4WD chassis with protected Li-Ion power, train a road-sign & track classifier in ShikhoDrive Model Lab, and run low-latency local inference with a physical emergency stop.",
    learningOutcome:
      "Connect image classification outputs to real-world motor control safely using local inference, latency budgeting, and hardware failsafes.",
    prerequisites: [
      "Complete 'Build Your First Image Classifier'",
      "Train & evaluate the Road Sign Classifier in Model Lab",
    ],
    safetyWarning:
      "Safety Architecture Rule: Real-time steering over public internet is unsafe due to network delay. Export your verified model to run locally on the phone/ESP32 controller with a physical E-stop switch and firmware watchdog timeout.",
    buildPhases: [
      {
        phase: "Phase 1 — Chassis, Motors & Power Protection",
        duration: "90 mins",
        instructions: [
          "Mount the 4× BO geared DC motors onto the acrylic/MDF chassis using the L-brackets and M3 screws; check that all wheels spin freely without rubbing the plate.",
          "Solder or crimp two 18AWG leads per motor and pair left-side motors in parallel and right-side motors in parallel for differential steering.",
          "Wire the 2S Li-Ion battery holder through a 2S BMS protection board and a physical SPST toggle Emergency Stop (E-Stop) switch before connecting to the motor driver VIN.",
          "Add a 5V buck converter in parallel after the E-Stop switch to supply clean, regulated 5V power for the ESP32 logic board—never power the ESP32 directly from motor driver raw battery rails.",
        ],
        checkpoint:
          "Flip the E-Stop switch ON and measure 5.0V ± 0.1V at the buck converter output with a multimeter before plugging in the ESP32.",
        tip: "If the car spins in place instead of moving forward later, simply swap the two wires on the reversed motor pair.",
      },
      {
        phase: "Phase 2 — Motor Driver & ESP32 Wiring",
        duration: "75 mins",
        instructions: [
          "Connect the left motor pair to Motor A (OUT1/OUT2) and right motor pair to Motor B (OUT3/OUT4) on the TB6612FNG or L298N driver.",
          "Wire ESP32 GPIO pins to driver direction/PWM inputs (e.g. IN1→GPIO12, IN2→GPIO13, IN3→GPIO14, IN4→GPIO27, ENA/PWMA→GPIO25, ENB/PWMB→GPIO26).",
          "Connect a common Ground (GND) wire between the battery/driver GND and the ESP32 GND—missing common ground is the #1 cause of erratic motor jitter.",
          "Flash a basic motor-test sketch over USB that drives forward for 1s, stops for 1s, and turns left/right for 0.5s with wheels lifted off the floor.",
        ],
        checkpoint:
          "All four wheels respond smoothly to forward, left, right, and stop commands while elevated on a stand.",
        tip: "Keep the wheels off the table during your first power-on test so the car doesn't drive off the desk.",
      },
      {
        phase: "Phase 3 — Road Sign Dataset & Cloud Model Training",
        duration: "90 mins",
        instructions: [
          "Open ShikhoDrive Model Lab and select 'Dhaka Campus Road Signs' (or collect 60+ photos per class: Stop Sign, Speed Bump, Pedestrian Crossing) from the car's camera height.",
          "Inspect Dataset Coach balance checks—ensure each sign class has similar image counts and varied indoor/outdoor lighting.",
          "Select MobileNetV2 Transfer Head (224×224 px, 10–12 epochs, Augmentation ON) and run training.",
          "Open Evaluation & Analyzer to verify confusion matrix diagonal accuracy is ≥ 85% before exporting.",
        ],
        checkpoint:
          "Validation accuracy ≥ 85% and unseen test samples classify Stop Sign vs Speed Bump reliably.",
        tip: "Avoid photographing signs against only one wall; shoot from 3 distances (0.5m, 1m, 1.5m) and slight angles.",
      },
      {
        phase: "Phase 4 — Local Inference Loop & Track Testing",
        duration: "90 mins",
        instructions: [
          "Load the compact exported classifier onto your mounted smartphone/ESP32 controller running in local Wi-Fi AP / Bluetooth serial mode (no public internet dependency).",
          "Implement a 3-frame majority vote + 0.80 confidence threshold so a single blurry frame never triggers a sudden turn.",
          "Add a 500ms firmware watchdog: if no fresh inference frame arrives within 0.5s, motors automatically halt.",
          "Place the car on a safe indoor track with printed road signs, keep one hand near the physical E-Stop switch, and log steering response.",
        ],
        checkpoint:
          "Car halts cleanly within 0.5s when a Stop Sign enters view or when the E-Stop switch is toggled.",
        tip: "Cap PWM duty cycle at 60–70% during initial indoor runs so you have plenty of reaction time.",
      },
    ],
    bom: [
      { part: "4WD / 2WD Robot Car Chassis + Acrylic Plate", qty: 1, alt: "Laser-cut MDF 3mm chassis", estPrice: 650, compatibility: "Verified fit" },
      { part: "BO Geared DC Motors + Rubber Wheels", qty: 4, alt: "2WD + caster wheel set", estPrice: 720, compatibility: "6V–9V rated" },
      { part: "TB6612FNG or L298N Dual Motor Driver", qty: 1, alt: "L298N module (heatsink)", estPrice: 320, compatibility: "3.3V/5V logic safe" },
      { part: "ESP32 DevKit + Camera / Phone Mount", qty: 1, alt: "ESP32-CAM AI-Thinker", estPrice: 950, compatibility: "Wi-Fi local AP mode" },
      { part: "2S Li-Ion Battery Holder + 2S BMS Protection + Buck Converter", qty: 1, alt: "Protected 7.4V pack", estPrice: 880, compatibility: "Mandatory over-current cut" },
      { part: "Physical Toggle E-Stop Switch + Jumper Wires + Track Markers", qty: 1, alt: "Standard breadboard kit", estPrice: 730, compatibility: "Required safety switch" },
    ],
  },
  {
    slug: "waste-sorting-classifier",
    title: "Campus Waste Sorting Classifier (SDG 4.4 + Sustainability)",
    titleBn: "ক্যাম্পাস বর্জ্য শ্রেণিবিন্যাস প্রজেক্ট",
    category: "SDG Impact",
    level: "Beginner",
    estimatedTime: "2–3 hours",
    hasHardware: true,
    image: "/images/kit-waste.svg",
    linkedModelTemplate: "MobileNetV2 Transfer Head",
    kitPricePlaceholder: 1850,
    supplierStatus: "Optional Partner Bundle (Simulated Placeholder)",
    deliveryZone: "Nationwide courier placeholder (2–5 days)",
    summary:
      "Build a 3-class campus recycling classifier (Plastic Bottle, Organic Waste, Paper Cup) with optional webcam + 3-LED bin indicator hardware.",
    learningOutcome:
      "Evaluate precision/recall trade-offs under real lighting and connect AI accuracy to measurable campus waste sorting.",
    prerequisites: ["Complete 'Dataset Balance & Quality Checks'"],
    safetyWarning: "Keep electronics isolated from wet organic waste; use clean, dry demonstration items during lab demos.",
    buildPhases: [
      {
        phase: "Phase 1 — Dataset Inspection & Baseline Run (v1)",
        duration: "35 mins",
        instructions: [
          "Open Model Lab and select 'Campus Waste Sorting (Curated Starter)' with 360 images across Plastic Bottle, Organic Waste, and Paper Cup.",
          "Run a quick v1 baseline using Tiny Vision Classifier (CPU Preset, 8 epochs, 128px) to observe how a small model behaves.",
          "Inspect the v1 Confusion Matrix in Evaluation to spot Plastic Bottle vs Paper Cup misclassifications.",
        ],
        checkpoint: "Baseline v1 completes and shows ~76% simulated validation accuracy with clear error analysis.",
        tip: "Save v1 metrics first so you can compare your v2 improvement side-by-side.",
      },
      {
        phase: "Phase 2 — Augmentation & Transfer Learning Upgrade (v2)",
        duration: "40 mins",
        instructions: [
          "Return to Model Lab, switch to MobileNetV2 Transfer Head, raise resolution to 224×224 px, and enable Horizontal Flip + Brightness Augmentation.",
          "Run v2 for 10 epochs and compare validation loss curves against v1.",
          "Test all 3 unseen cafeteria sample photos in Evaluation to verify confidence ≥ 85%.",
        ],
        checkpoint: "v2 validation accuracy reaches ~89% with train–val gap narrowed to ~4 points.",
        tip: "If deploying around real campus bins, add 15–20 photos of crushed or sleeved cups.",
      },
      {
        phase: "Phase 3 — Optional USB Webcam & 3-LED Bin Indicator",
        duration: "60 mins",
        instructions: [
          "Mount a 720p UVC webcam above a white/matte cardboard sorting tray for consistent lighting.",
          "Wire 3 color LEDs (Blue = Plastic, Green = Organic, Purple/Yellow = Paper) to ESP32/Arduino digital pins via 220Ω current-limiting resistors.",
          "Send the predicted class label over USB serial when prediction confidence exceeds 0.80 to illuminate the matching bin LED.",
        ],
        checkpoint: "Holding each dry sample item under the webcam lights the corresponding bin LED within 1 second.",
        tip: "Use a diffuse overhead desk lamp so transparent bottles don't create harsh specular glare.",
      },
    ],
    bom: [
      { part: "720p USB Webcam (Plug-and-Play UVC)", qty: 1, alt: "Laptop/phone camera", estPrice: 950, compatibility: "Standard UVC" },
      { part: "ESP32 / Arduino Nano + 3× Color LED Indicator + Resistors", qty: 1, alt: "3× 220Ω + RGB LED", estPrice: 650, compatibility: "5V USB powered" },
      { part: "Labeled Demo Sorting Cards & Mounting Stand", qty: 1, alt: "DIY cardboard stand", estPrice: 250, compatibility: "Classroom safe" },
    ],
  },
  {
    slug: "gesture-controlled-device",
    title: "Gesture-Controlled Desk Device",
    titleBn: "হাতের ইশারায় নিয়ন্ত্রিত ডিভাইস",
    category: "Hardware Kit",
    level: "Intermediate",
    estimatedTime: "3–4 hours",
    hasHardware: true,
    image: "/images/kit-gesture.svg",
    linkedModelTemplate: "MobileNetV2 Transfer Head",
    kitPricePlaceholder: 2150,
    supplierStatus: "Optional Partner Bundle (Simulated Placeholder)",
    deliveryZone: "Dhaka & major university cities",
    summary:
      "Classify 4 hand gestures (Open Palm, Fist, Peace, Thumbs Up) using a webcam model and actuate an SG90 servo arm or 5V LED indicator safely.",
    learningOutcome:
      "Handle confidence thresholds and multi-frame debouncing so noisy single-frame predictions never trigger false hardware actions.",
    prerequisites: ["Complete 'Confusion Matrix & Error Analysis'"],
    safetyWarning: "Do not switch high-voltage AC mains loads directly; use 5V SG90 servo or low-voltage LED loads only.",
    buildPhases: [
      {
        phase: "Phase 1 — Gesture Class Design & Data Collection",
        duration: "60 mins",
        instructions: [
          "Define 4 visually distinct gestures: Open Palm, Closed Fist, Peace Sign, and Thumbs Up.",
          "Capture 80+ images per gesture against varied desk backgrounds and left/right hand orientations.",
          "Ensure balanced class counts before starting training.",
        ],
        checkpoint: "All 4 classes have 80–100 clean images with no background bias.",
        tip: "Keep your hand centered in the frame at ~40–60cm from the camera.",
      },
      {
        phase: "Phase 2 — Train & Calibrate Confidence Threshold",
        duration: "45 mins",
        instructions: [
          "Train MobileNetV2 Transfer Head at 224×224 px with augmentation enabled.",
          "Inspect misclassified samples—usually Closed Fist vs Thumbs Up when the thumb angle is hidden.",
          "Set a 0.80 minimum confidence gate and 3-frame smoothing window.",
        ],
        checkpoint: "False-positive triggers stay below 2% during idle hand movement.",
        tip: "Add a 'Neutral / Idle' class if the webcam always sees your desk.",
      },
      {
        phase: "Phase 3 — ESP32 + SG90 Servo Wiring & Test",
        duration: "60 mins",
        instructions: [
          "Connect SG90 servo signal wire (orange) to ESP32 PWM pin (e.g. GPIO18), VCC (red) to regulated 5V, and GND (brown) to common GND.",
          "Map Open Palm → 0°, Peace → 90°, Fist → 180°.",
          "Test smooth transitions via serial/local bridge without mechanical binding.",
        ],
        checkpoint: "Servo sweeps smoothly to target angles only when a gesture is held steady for 3 frames.",
        tip: "Never power a loaded servo from the ESP32 3.3V pin—always use 5V.",
      },
    ],
    bom: [
      { part: "ESP32 Wi-Fi/BLE Microcontroller", qty: 1, alt: "NodeMCU ESP8266", estPrice: 580, compatibility: "Verified pinout" },
      { part: "SG90 Micro Servo Motor + Horn Kit", qty: 1, alt: "MG90S metal gear", estPrice: 240, compatibility: "5V regulated" },
      { part: "720p Webcam + Breadboard + 5V Power Module", qty: 1, alt: "Existing laptop cam", estPrice: 1330, compatibility: "Beginner safe 5V" },
    ],
  },
  {
    slug: "first-image-classifier",
    title: "First Image Classifier (Dataset-Only)",
    titleBn: "প্রথম ইমেজ ক্লাসিফায়ার (হার্ডওয়্যার ছাড়া)",
    category: "Dataset-Only",
    level: "Beginner",
    estimatedTime: "45 mins",
    hasHardware: false,
    image: "/images/kit-classifier.svg",
    linkedModelTemplate: "Tiny Vision Classifier (CPU Preset)",
    kitPricePlaceholder: 0,
    supplierStatus: "No Hardware Required — Cloud Lab Only",
    deliveryZone: "Browser-based nationwide access",
    summary:
      "Zero-hardware starter project: inspect a curated 3-class image dataset, run a bounded training job, fix class confusion, and save a verifiable portfolio entry.",
    learningOutcome:
      "Master the full dataset → train → evaluate → improve loop without needing a GPU laptop or robotics parts.",
    prerequisites: ["None — ideal first project for any undergraduate discipline"],
    safetyWarning: "Use curated or non-sensitive photos; avoid identifiable faces in beginner uploads.",
    buildPhases: [
      {
        phase: "Phase 1 — Learn the Split & Training Loop",
        duration: "15 mins",
        instructions: [
          "Read Lesson 1 ('Build Your First Image Classifier') and review the 80/20 train/validation analogy.",
          "Complete the quick comprehension check before opening the Model Lab.",
        ],
        checkpoint: "Lesson progress reaches 100%.",
        tip: "Toggle Bangla/English anytime if technical terms feel unfamiliar.",
      },
      {
        phase: "Phase 2 — Configure & Run in Model Lab",
        duration: "15 mins",
        instructions: [
          "Select 'Campus Waste Sorting' and 'Tiny Vision Classifier (CPU Preset)'.",
          "Review Dataset Coach balance checks and estimated credit cost, then click 'Run training demo'.",
        ],
        checkpoint: "Job progresses through Submitted → Queued → Training → Completed.",
        tip: "Watch validation loss alongside training loss to spot overfitting early.",
      },
      {
        phase: "Phase 3 — Evaluate & Iterate",
        duration: "15 mins",
        instructions: [
          "Open Evaluation & Analyzer to compare v1 vs v2 and test unseen sample images.",
          "Save your final v2 result to your portfolio.",
        ],
        checkpoint: "Portfolio entry saved with clear evaluation notes.",
        tip: "Try asking the AI Tutor Preview why v1 confused Plastic Bottle and Paper Cup.",
      },
    ],
    bom: [
      { part: "ShikhoDrive Cloud Lab Starter Credits", qty: 1, alt: "Included in Explorer Free tier", estPrice: 0, compatibility: "Runs in any browser" },
    ],
  },
  {
    slug: "bangla-handwriting-classifier",
    title: "Bangla Handwritten Digit Classifier (০–৪)",
    titleBn: "বাংলা হাতে লেখা সংখ্যা ক্লাসিফায়ার",
    category: "Dataset-Only",
    level: "Intermediate",
    estimatedTime: "90 mins",
    hasHardware: false,
    image: "/images/kit-classifier.svg",
    linkedModelTemplate: "Tiny Vision Classifier (CPU Preset)",
    kitPricePlaceholder: 0,
    supplierStatus: "No Hardware Required — Digital Project",
    deliveryZone: "Browser-based",
    summary:
      "Train a writer-disjoint image classifier on Bangla handwritten digits ০–৪ and inspect stroke confusion patterns.",
    learningOutcome:
      "Understand writer-disjoint train/validation splitting so the model generalizes to new handwriting styles.",
    prerequisites: ["Complete 'Dataset Balance & Quality Checks'"],
    safetyWarning: "Public academic digit glyphs only; no personal forms or signatures.",
    buildPhases: [
      {
        phase: "Phase 1 — Verify Writer-Disjoint Split",
        duration: "25 mins",
        instructions: [
          "Select 'Bangla Handwritten Digits (Mini 0–4)' in Model Lab (500 images, 100 per digit).",
          "Review Dataset Coach leakage check confirming writers in training do not appear in validation.",
        ],
        checkpoint: "Quality score 95/100 verified.",
        tip: "Randomly splitting without grouping by writer inflates accuracy artificially.",
      },
      {
        phase: "Phase 2 — Train & Inspect Stroke Confusion",
        duration: "35 mins",
        instructions: [
          "Train at 128×128 px for 10 epochs.",
          "Inspect confusion between curved glyphs (e.g. ১ vs ২ or ৩ vs ৪) in Model Analyzer.",
        ],
        checkpoint: "Identify the top 2 confused digit pairs and document a data augmentation hypothesis.",
        tip: "Mild rotation (±10°) helps generalize tilted handwriting.",
      },
    ],
    bom: [
      { part: "Cloud Lab Compute Credits (Digital Only)", qty: 1, alt: "Included in Student plans", estPrice: 0, compatibility: "All devices" },
    ],
  },
];
