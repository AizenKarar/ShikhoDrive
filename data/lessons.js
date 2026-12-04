// Hardcoded mock lesson & curriculum data for Stage 1 static prototype

export const LEARNING_TRACKS = [
  {
    id: "beginner",
    level: "Beginner",
    title: "AI Foundations & First Image Classifier",
    titleBn: "এআই পরিচিতি এবং প্রথম ইমেজ ক্লাসিফায়ার",
    description:
      "Move from theory to practice: learn how datasets, labels, training epochs, and validation splits work—then train a simulated classifier.",
    lessonCount: 3,
    estimatedTime: "45 mins",
    tag: "Recommended Start",
  },
  {
    id: "intermediate",
    level: "Intermediate",
    title: "Transfer Learning & Error Diagnosis",
    titleBn: "ট্রান্সফার লার্নিং ও এরর ডায়াগনোসিস",
    description:
      "Improve model accuracy using MobileNet presets, class-balance fixes, augmentation, and confusion matrix inspection.",
    lessonCount: 2,
    estimatedTime: "60 mins",
    tag: "Vision Track",
  },
  {
    id: "advanced",
    level: "Advanced",
    title: "Edge Deployment & WorkLab Projects",
    titleBn: "এজ ডেপ্লয়মেন্ট ও ওয়ার্কল্যাব প্রজেক্ট",
    description:
      "Connect trained classifiers to guided WorkLab hardware projects like gesture servos and safety-bounded AI smart cars.",
    lessonCount: 1,
    estimatedTime: "50 mins",
    tag: "Applied Robotics",
  },
];

export const LESSONS = [
  {
    slug: "build-your-first-image-classifier",
    trackId: "beginner",
    level: "Beginner",
    language: "Bangla + English",
    topic: "Image Classification",
    duration: "15 mins",
    title: "Build Your First Image Classifier",
    titleBn: "তোমার প্রথম ইমেজ ক্লাসিফায়ার তৈরি করো",
    summary:
      "Understand how a computer turns pixels into labels—dataset, classes, training loop, and testing on unseen photos.",
    summaryBn:
      "কম্পিউটার কীভাবে ছবি থেকে লেবেল চেনে—ডেটাসেট, ক্লাস, ট্রেনিং লুপ এবং অদেখা ছবিতে পরীক্ষা করার মূল ধারণা।",
    objectives: [
      "Distinguish between training examples, validation split, and unseen test images.",
      "Explain why balanced class counts prevent biased predictions.",
      "Configure a safe, bounded image classifier preset in the Model Lab.",
    ],
    visualAnalogy: {
      heading: "Visual Analogy: Teaching Flashcards vs. Memorizing Answers",
      headingBn: "সহজ উদাহরণ: ফ্ল্যাশকার্ড থেকে শেখা বনাম মুখস্থ করা",
      body: "Imagine preparing for a botany quiz using 100 labelled leaf photos. If you only memorize the exact lighting of those 100 photos (overfitting), a photo taken outdoors on a cloudy day will confuse you. Holding back 20% of photos as a hidden validation check tests whether the model learned real leaf shapes.",
      bodyBn:
        "ধরো তুমি ১০০টি পাতার ছবি দেখে একটি পরীক্ষার প্রস্তুতি নিচ্ছো। যদি শুধু ছবির ব্যাকগ্রাউন্ড মুখস্থ করো (ওভারফিটিং), তবে বাইরে তোলা নতুন ছবিতে ভুল হবে। তাই ২০% ছবি আলাদা (Validation Split) রেখে পরীক্ষা করতে হয় মডেল আসল প্যাটার্ন শিখেছে কি না।",
      cards: [
        { label: "1. Dataset", detail: "240 labelled photos across 3 classes", color: "bg-sky-50 border-sky-200 text-[#10243B]" },
        { label: "2. Split (80/20)", detail: "192 train • 48 hidden validation", color: "bg-indigo-50 border-indigo-200 text-[#10243B]" },
        { label: "3. Model Loop", detail: "Adjust weights across 10 epochs", color: "bg-emerald-50 border-emerald-200 text-[#10243B]" },
      ],
    },
    sections: [
      {
        title: "What is a Dataset & Label?",
        titleBn: "ডেটাসেট এবং লেবেল কী?",
        content:
          "A supervised image dataset pairs each photo with a ground-truth label (for example: 'Plastic Bottle', 'Organic Waste', or 'Paper Cup'). In ShikhoDrive's planned cloud pipeline, curated and permitted datasets are validated for file format, resolution, and class count before a training worker ever starts.",
      },
      {
        title: "Why Bounded Templates Instead of Raw GPU Code?",
        titleBn: "সরাসরি কোডের বদলে গাইডেড টেমপ্লেট কেন?",
        content:
          "Beginners often get stuck debugging CUDA versions, broken Python imports, or memory crashes before learning ML concepts. ShikhoDrive uses pre-approved model templates with safe epoch and resolution bounds so every student—even on a budget laptop or mobile browser—can focus on data quality, metrics, and experimentation.",
      },
      {
        title: "From Training to Evaluation",
        titleBn: "ট্রেনিং থেকে ইভ্যালুয়েশন",
        content:
          "Training accuracy shows how well the model fits seen examples, while validation accuracy reveals how well it generalizes to unseen examples. Next, you will open the Model Lab to run a simulated training job and inspect the confusion matrix.",
      },
    ],
    quiz: {
      question:
        "Why do we keep 20% of our labelled dataset out of the training loop as a validation set?",
      questionBn:
        "আমরা কেন ডেটাসেটের ২০% ছবি ট্রেনিংয়ের বাইরে ভ্যালিডেশন সেট হিসেবে আলাদা রাখি?",
      options: [
        {
          id: "a",
          text: "To reduce the file size so it fits on a USB drive",
          correct: false,
          feedback: "Not quite — validation splits measure generalization, not storage compression.",
        },
        {
          id: "b",
          text: "To check whether the model generalizes to unseen images instead of memorizing",
          correct: true,
          feedback:
            "Correct! Validation images stay unseen during weight updates, helping detect overfitting early.",
        },
        {
          id: "c",
          text: "To skip labelling those images",
          correct: false,
          feedback: "Validation images still need true labels so we can calculate validation accuracy and loss.",
        },
      ],
    },
    nextLessonSlug: "dataset-balance-and-splitting",
    prevLessonSlug: null,
  },
  {
    slug: "dataset-balance-and-splitting",
    trackId: "beginner",
    level: "Beginner",
    language: "English",
    topic: "Data Preparation",
    duration: "15 mins",
    title: "Dataset Balance & Quality Checks",
    titleBn: "ডেটাসেট ব্যালেন্স ও কোয়ালিটি চেক",
    summary:
      "Learn why class imbalance fools accuracy scores and how Dataset Coach catches skewed classes before training.",
    summaryBn:
      "ক্লাস ইমব্যালেন্স কীভাবে অ্যাকুরেসি স্কোরকে বিভ্রান্ত করে এবং ডেটাসেট কোচ কীভাবে তা ধরে ফেলে।",
    objectives: [
      "Spot skewed class distributions before wasting training credits.",
      "Understand how duplicate images cause data leakage between train and validation.",
      "Use data augmentation safely on small image datasets.",
    ],
    visualAnalogy: {
      heading: "Visual Analogy: The 90% Guessing Trap",
      headingBn: "সহজ উদাহরণ: ৯০% অনুমানের ফাঁদ",
      body: "If 90 out of 100 waste photos are 'Plastic' and only 10 are 'Glass', a lazy model that predicts 'Plastic' every single time still scores 90% accuracy—while failing 100% of Glass items!",
      bodyBn:
        "১০০টি ছবির মধ্যে ৯০টি প্লাস্টিক আর মাত্র ১০টি কাঁচ হলে, মডেল সবসময় প্লাস্টিক বললেও ৯০% অ্যাকুরেসি দেখাবে—কিন্তু কাঁচ চিনতে সম্পূর্ণ ব্যর্থ হবে!",
      cards: [
        { label: "Skewed Dataset", detail: "180 Plastic vs 25 Glass → Biased model", color: "bg-amber-50 border-amber-200 text-[#10243B]" },
        { label: "Balanced Dataset", detail: "120 Plastic vs 115 Glass → Fair learning", color: "bg-emerald-50 border-emerald-200 text-[#10243B]" },
        { label: "Augmentation", detail: "Flip/rotate to expand small classes", color: "bg-sky-50 border-sky-200 text-[#10243B]" },
      ],
    },
    sections: [
      {
        title: "Class Imbalance in Real Campus Projects",
        titleBn: "ক্যাম্পাস প্রজেক্টে ক্লাস ইমব্যালেন্স",
        content:
          "Students collecting photos around campus often take 150 photos of one easy object and only 25 of a rarer object. Precision, recall, and per-class confusion matrices expose this immediately.",
      },
      {
        title: "Preventing Train/Validation Leakage",
        titleBn: "ডেটা লিকেজ প্রতিরোধ",
        content:
          "If near-duplicate photos end up in both training and validation folders, validation accuracy looks artificially high. ShikhoDrive's planned Dataset Coach checks for duplicates and skewed counts before queuing a job.",
      },
    ],
    quiz: {
      question:
        "A dataset has 190 Class A images and 10 Class B images. A model predicts Class A for everything. What is its accuracy?",
      questionBn: "ডেটাসেটে ১৯০টি ক্লাস A ও ১০টি ক্লাস B ছবি আছে। মডেল সবসময় A বললে অ্যাকুরেসি কত হবে?",
      options: [
        {
          id: "a",
          text: "50% — because it missed one whole class",
          correct: false,
          feedback: "Overall accuracy counts total correct samples (190/200), which hides minority class failure!",
        },
        {
          id: "b",
          text: "95% — demonstrating why accuracy alone can mislead on imbalanced datasets",
          correct: true,
          feedback:
            "Exactly right! That is why ShikhoDrive highlights class balance and the confusion matrix.",
        },
        {
          id: "c",
          text: "10% — because Class B failed",
          correct: false,
          feedback: "190 out of 200 predictions match Class A, giving 95% overall accuracy despite failing Class B.",
        },
      ],
    },
    nextLessonSlug: "understanding-loss-and-overfitting",
    prevLessonSlug: "build-your-first-image-classifier",
  },
  {
    slug: "understanding-loss-and-overfitting",
    trackId: "beginner",
    level: "Beginner",
    language: "Bangla + English",
    topic: "Training & Metrics",
    duration: "15 mins",
    title: "Loss Curves, Epochs & Overfitting",
    titleBn: "লস কার্ভ, ইপক ও ওভারফিটিং বোঝা",
    summary:
      "Read training vs validation curves like an ML engineer and decide when to stop training or add augmentation.",
    summaryBn:
      "ট্রেনিং বনাম ভ্যালিডেশন কার্ভ পড়ে কখন ইপক থামাতে হবে বা অগমেন্টেশন যোগ করতে হবে তা বুঝে নাও।",
    objectives: [
      "Interpret cross-entropy loss going down while accuracy rises.",
      "Spot overfitting when training loss falls but validation loss climbs.",
      "Pick safe epoch presets (5–15 epochs) to save compute credits.",
    ],
    visualAnalogy: {
      heading: "Visual Analogy: Practice Exams vs. Memorized Notes",
      headingBn: "সহজ উদাহরণ: প্র্যাকটিস পরীক্ষা বনাম নোট মুখস্থ",
      body: "An epoch is one full pass through your training photos. Too few epochs = underfitting (hasn't studied enough). Too many epochs = overfitting (memorized noise instead of general rules).",
      bodyBn:
        "একটি ইপক মানে পুরো ট্রেনিং ডেটাসেট একবার পড়া। খুব কম ইপকে মডেল শেখে না (Underfitting), আর অতিরিক্ত ইপকে অপ্রয়োজনীয় নয়েজ মুখস্থ করে ফেলে (Overfitting)।",
      cards: [
        { label: "Epoch 1–3", detail: "Rapid learning: both train & val loss drop", color: "bg-sky-50 border-sky-200 text-[#10243B]" },
        { label: "Epoch 8–10", detail: "Sweet spot: peak validation accuracy", color: "bg-emerald-50 border-emerald-200 text-[#10243B]" },
        { label: "Epoch 25+", detail: "Risk: train 99%, val drops (overfitting)", color: "bg-rose-50 border-rose-200 text-[#10243B]" },
      ],
    },
    sections: [
      {
        title: "Why Training Uses Bounded Compute Credits",
        titleBn: "ট্রেনিংয়ে ক্রেডিট ও লিমিট কেন?",
        content:
          "Running 100 epochs on a small 300-image dataset wastes GPU time and worsens overfitting. Bounded epoch presets protect student budgets and encourage thoughtful iteration.",
      },
    ],
    quiz: {
      question:
        "During training, training accuracy reaches 98% while validation accuracy stalls at 68% and validation loss rises. What is happening?",
      questionBn: "ট্রেনিং অ্যাকুরেসি ৯৮% কিন্তু ভ্যালিডেশন অ্যাকুরেসি ৬৮% ও ভ্যালিডেশন লস বাড়ছে—একে কী বলে?",
      options: [
        {
          id: "a",
          text: "Overfitting — the model is memorizing training examples",
          correct: true,
          feedback: "Spot on! Adding data diversity, augmentation, or reducing epochs helps fix overfitting.",
        },
        {
          id: "b",
          text: "Underfitting — the model needs 50 more epochs",
          correct: false,
          feedback: "Training accuracy is already 98%, so more epochs will likely worsen overfitting.",
        },
        {
          id: "c",
          text: "Perfect generalization",
          correct: false,
          feedback: "A 30-point gap between training and validation accuracy indicates overfitting.",
        },
      ],
    },
    nextLessonSlug: "confusion-matrix-and-error-analysis",
    prevLessonSlug: "dataset-balance-and-splitting",
  },
  {
    slug: "confusion-matrix-and-error-analysis",
    trackId: "intermediate",
    level: "Intermediate",
    language: "English",
    topic: "Evaluation",
    duration: "25 mins",
    title: "Confusion Matrix & Error Analysis",
    titleBn: "কনফিউশন ম্যাট্রিক্স ও এরর অ্যানালাইসিস",
    summary:
      "Go beyond a single accuracy percentage: inspect class-by-class mistakes and test unseen edge cases.",
    summaryBn:
      "শুধু অ্যাকুরেসি নয়—কোন ক্লাস কোনটির সাথে গুলিয়ে যাচ্ছে তা কনফিউশন ম্যাট্রিক্স দিয়ে বিশ্লেষণ করো।",
    objectives: [
      "Read diagonal vs. off-diagonal cells in a confusion matrix.",
      "Calculate precision and recall trade-offs for safety or sorting tasks.",
      "Turn wrong predictions into a targeted dataset improvement plan.",
    ],
    visualAnalogy: {
      heading: "Visual Analogy: Diagnostic Scoreboard",
      headingBn: "সহজ উদাহরণ: ডায়াগনস্টিক স্কোরবোর্ড",
      body: "The diagonal cells show correct predictions. Any bright off-diagonal cell reveals two look-alike classes—like transparent plastic bottles mistaken for glass jars.",
      bodyBn:
        "কোনাকুনি (Diagonal) ঘরগুলো সঠিক উত্তর দেখায়। বাইরের কোনো ঘরে সংখ্যা বেশি থাকলে বুঝতে হবে ওই দুটি ক্লাস দেখতে একরকম হওয়ায় মডেল বিভ্রান্ত হচ্ছে।",
      cards: [
        { label: "Diagonal Cells", detail: "True positives per class", color: "bg-emerald-50 border-emerald-200 text-[#10243B]" },
        { label: "Off-Diagonal", detail: "Exact pair of confused classes", color: "bg-amber-50 border-amber-200 text-[#10243B]" },
        { label: "Actionable Fix", detail: "Collect 40 clearer photos for confused pair", color: "bg-indigo-50 border-indigo-200 text-[#10243B]" },
      ],
    },
    sections: [
      {
        title: "Evidence-Based Model Analyzer",
        titleBn: "প্রমাণ-ভিত্তিক মডেল অ্যানালাইজার",
        content:
          "ShikhoDrive's Model Analyzer pairs deterministic confusion-matrix checks with plain-language explanations so students know exactly why v1 failed and what to change in v2.",
      },
    ],
    quiz: {
      question:
        "In a confusion matrix, row 'Glass' has 12 predictions in column 'Plastic' and 18 in column 'Glass'. What should you do first?",
      questionBn: "কনফিউশন ম্যাট্রিক্সে 'Glass' ক্লাসের ১২টি ছবি 'Plastic' হিসেবে শনাক্ত হয়েছে। প্রথমে কী করা উচিত?",
      options: [
        {
          id: "a",
          text: "Inspect the misclassified Glass photos and add varied lighting/background samples",
          correct: true,
          feedback: "Yes! Visual similarity between clear plastic and glass is best solved with targeted data examples.",
        },
        {
          id: "b",
          text: "Delete the validation set",
          correct: false,
          feedback: "Removing evaluation data hides errors instead of fixing them.",
        },
      ],
    },
    nextLessonSlug: "transfer-learning-mobilenet",
    prevLessonSlug: "understanding-loss-and-overfitting",
  },
  {
    slug: "transfer-learning-mobilenet",
    trackId: "intermediate",
    level: "Intermediate",
    language: "Bangla + English",
    topic: "Transfer Learning",
    duration: "35 mins",
    title: "Transfer Learning with MobileNet Presets",
    titleBn: "মোবাইলনেট দিয়ে ট্রান্সফার লার্নিং",
    summary:
      "Reuse pretrained visual edge/shape detectors on small student datasets for faster, higher-accuracy vision models.",
    summaryBn:
      "প্রি-ট্রেইনড মোবাইলনেট ব্যবহার করে কম ছবিতেও দ্রুত এবং নির্ভুল ভিশন মডেল তৈরি করো।",
    objectives: [
      "Compare training from scratch vs. frozen backbone + trainable classification head.",
      "Understand why MobileNet fits lightweight cloud GPUs and future edge exports.",
    ],
    visualAnalogy: {
      heading: "Visual Analogy: Hiring an Experienced Photographer",
      headingBn: "সহজ উদাহরণ: অভিজ্ঞ ফটোগ্রাফারকে নতুন কাজ শেখানো",
      body: "Instead of teaching a newborn what edges, curves, and textures are, MobileNet already knows how to see shapes—you only train its final decision layer on your specific classes.",
      bodyBn:
        "শূন্য থেকে রং ও রেখা শেখানোর বদলে প্রি-ট্রেইনড মডেল আগে থেকেই আকার চেনে—তুমি শুধু শেষ লেয়ারটি তোমার নির্দিষ্ট ক্লাসের জন্য ট্রেন করবে।",
      cards: [
        { label: "Frozen Backbone", detail: "Extracts edges, textures & shapes", color: "bg-sky-50 border-sky-200 text-[#10243B]" },
        { label: "Trainable Head", detail: "Maps features to your 3–5 classes", color: "bg-indigo-50 border-indigo-200 text-[#10243B]" },
        { label: "Result", detail: "Converges in 8–12 epochs safely", color: "bg-emerald-50 border-emerald-200 text-[#10243B]" },
      ],
    },
    sections: [
      {
        title: "Safe Transfer Learning Presets",
        titleBn: "নিরাপদ ট্রান্সফার লার্নিং প্রিসেট",
        content:
          "In the ShikhoDrive Model Lab, MobileNetV2 Transfer Head runs inside an isolated template with bounded image sizes (128px or 224px) and epoch caps.",
      },
    ],
    quiz: {
      question: "Why does freezing the pretrained backbone help when you only have 300 student images?",
      questionBn: "মাত্র ৩০০ ছবি থাকলে প্রি-ট্রেইনড ব্যাকবোন ফ্রিজ রাখলে কী সুবিধা হয়?",
      options: [
        {
          id: "a",
          text: "It dramatically reduces trainable parameters, speeding up training and lowering overfitting",
          correct: true,
          feedback: "Correct! Training only the lightweight head requires far fewer images and compute credits.",
        },
        {
          id: "b",
          text: "It disables evaluation metrics",
          correct: false,
          feedback: "Evaluation metrics still run normally on the validation split.",
        },
      ],
    },
    nextLessonSlug: "edge-deployment-smart-car",
    prevLessonSlug: "confusion-matrix-and-error-analysis",
  },
  {
    slug: "edge-deployment-smart-car",
    trackId: "advanced",
    level: "Advanced",
    language: "English",
    topic: "WorkLab Robotics",
    duration: "50 mins",
    title: "Local Inference & Safety for AI Smart Cars",
    titleBn: "এআই স্মার্ট কারের জন্য লোকাল ইনফারেন্স ও সেফটি",
    summary:
      "Why real-time robotic steering should run locally rather than over public internet—plus physical failsafes.",
    summaryBn:
      "কেন রোবোটিক গাড়ির স্টিয়ারিং পাবলিক ইন্টারনেটের বদলে লোকাল ডিভাইসে চালানো নিরাপদ।",
    objectives: [
      "Explain network latency risks in live motor control.",
      "Design an emergency-stop and firmware timeout failsafe alongside exported models.",
    ],
    visualAnalogy: {
      heading: "Safety Rule: Cloud Training, Local Car Control",
      headingBn: "সেফটি নিয়ম: ক্লাউডে ট্রেনিং, লোকাল গাড়িতে কন্ট্রোল",
      body: "Train your road-sign or track classifier in the ShikhoDrive cloud lab, then export a compact verified model to the phone/ESP32 controller for millisecond local inference with a physical stop switch.",
      bodyBn:
        "মডেল ট্রেনিং হবে ক্লাউডে, কিন্তু গাড়ি চালানোর সময় লেটেন্সি এড়াতে ছোট মডেলটি লোকাল কন্ট্রোলারে থাকবে এবং জরুরি স্টপ সুইচ যুক্ত থাকবে।",
      cards: [
        { label: "Cloud Lab", detail: "Train & evaluate model safely", color: "bg-sky-50 border-sky-200 text-[#10243B]" },
        { label: "Local Export", detail: "Low-latency on-device prediction", color: "bg-indigo-50 border-indigo-200 text-[#10243B]" },
        { label: "Hardware Failsafe", detail: "Physical E-stop + watchdog timeout", color: "bg-rose-50 border-rose-200 text-[#10243B]" },
      ],
    },
    sections: [
      {
        title: "Architecture Exception for Robotics",
        titleBn: "রোবোটিক্সের জন্য আর্কিটেকচার নিয়ম",
        content:
          "While web learning projects run inference in the cloud, moving physical hardware should never depend on unstable Wi-Fi/mobile data latency.",
      },
    ],
    quiz: {
      question: "Why is steering a physical car over a remote cloud API discouraged?",
      questionBn: "পাবলিক ইন্টারনেটের ক্লাউড এপিআই দিয়ে সরাসরি রোবোটিক গাড়ি চালানো কেন অনুচিত?",
      options: [
        {
          id: "a",
          text: "Network delay or packet loss can cause unsafe collisions; local inference + hardware E-stop is safer",
          correct: true,
          feedback: "Correct! Always keep real-time actuation local with a physical failsafe.",
        },
        {
          id: "b",
          text: "Because cloud servers cannot store images",
          correct: false,
          feedback: "Cloud servers store datasets well; the issue is real-time latency and network drop risk during physical motion.",
        },
      ],
    },
    nextLessonSlug: null,
    prevLessonSlug: "transfer-learning-mobilenet",
  },
];
