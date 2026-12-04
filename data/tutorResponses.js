// Prewritten contextual simulated AI Tutor data (Stage 1 prototype — NO live LLM API)

export const TUTOR_CONTEXTS = [
  {
    id: "analyzer-v1",
    label: "Model Run Context: Waste Classifier v1 (76% Val Acc)",
    badge: "Grounded in Simulated Metrics",
    summary:
      "Active context: Campus Waste Sorting v1 • Train Acc 88%, Val Acc 76% • 11 errors between Plastic Bottle and Paper Cup.",
  },
  {
    id: "lesson-1",
    label: "Lesson Context: Build Your First Image Classifier",
    badge: "Grounded in Lesson 1",
    summary:
      "Active context: Lesson 1 (Beginner) • Topics: Dataset, Labels, 80/20 Validation Split, Overfitting.",
  },
];

export const TUTOR_PRESETS = {
  "analyzer-v1": [
    {
      id: "q1",
      questionEn: "Why did my v1 model confuse Plastic Bottles and Paper Cups?",
      questionBn: "আমার v1 মডেল কেন প্লাস্টিক বোতল আর পেপার কাপ গুলিয়ে ফেললো?",
      answerEn:
        "Look at your v1 confusion matrix: 6 Plastic Bottles were predicted as Paper Cups, and 5 Paper Cups as Plastic Bottles. Both objects often look bright white/translucent under indoor fluorescent lighting at 128×128 px.\n\nHint before changing code: Check whether increasing image resolution to 224×224 px and turning on Brightness/Flip Augmentation helps preserve bottle cap & rim textures.",
      answerBn:
        "তোমার v1 কনফিউশন ম্যাট্রিক্স দেখো: ৬টি প্লাস্টিক বোতলকে পেপার কাপ এবং ৫টি পেপার কাপকে প্লাস্টিক বোতল হিসেবে চিহ্নিত করেছে। ১২৮×১২৮ পিক্সেলে ক্লাসরুমের আলোয় দুটিই উজ্জ্বল সাদা দেখায়।\n\nপরবর্তী ধাপ (হিন্ট): ২২০+ পিক্সেল (224×224) এবং Augmentation চালু করে MobileNetV2 প্রিসেট চালালে বোতলের মুখ ও কাগজের টেক্সচার আলাদা করা সহজ হবে।",
      checkQuestion: "Quick check: Which single change in v2 reduced the train–val accuracy gap from 12% to 4%?",
    },
    {
      id: "q2",
      questionEn: "Is 88% training accuracy and 76% validation accuracy overfitting?",
      questionBn: "৮৮% ট্রেনিং এবং ৭৬% ভ্যালিডেশন অ্যাকুরেসি মানে কি ওভারফিটিং?",
      answerEn:
        "Yes—mild overfitting. Your training loss kept dropping through Epoch 8 (0.31), while validation loss flattened around Epoch 6 (0.65 → 0.62). That means the tiny CPU model started memorizing background lighting in your 288 training photos.\n\nSmall example: Think of memorizing textbook page numbers instead of solving new math problems. Try adding augmentation and switching to MobileNetV2.",
      answerBn:
        "হ্যাঁ, এটি হালকা ওভারফিটিং। ৬ নম্বর ইপকের পর ভ্যালিডেশন লস আর কমেনি (০.৬৫ → ০.৬২), কিন্তু ট্রেনিং লস কমেছে। অর্থাৎ মডেলটি নতুন ছবির বদলে ট্রেনিং ছবির ব্যাকগ্রাউন্ড মুখস্থ করছিলো।",
      checkQuestion: "Quick check: If validation loss starts rising while training loss falls, should you add more epochs or stop earlier?",
    },
  ],
  "lesson-1": [
    {
      id: "q3",
      questionEn: "Why can't I test my model on the exact same photos I trained on?",
      questionBn: "যে ছবিগুলো দিয়ে ট্রেন করিয়েছি, সেগুলো দিয়েই টেস্ট করলে সমস্যা কী?",
      answerEn:
        "Testing on training photos is like giving a student the exact same 10 questions they memorized last night—you get 100% on paper, but fail on real exam questions.\n\nKeeping a separate 20% validation split checks true generalization on unseen images.",
      answerBn:
        "ট্রেনিং ছবি দিয়ে টেস্ট করা মানে আগের রাতে মুখস্থ করা হুবহু প্রশ্ন পরীক্ষায় দেওয়া! ২০% ছবি আলাদা (Validation Split) রাখলে বোঝা যায় মডেল আসলেই নতুন ছবি চিনতে পারছে কি না।",
      checkQuestion: "Quick check: In a 360-image dataset with an 80/20 split, how many images stay unseen during training?",
    },
    {
      id: "q4",
      questionEn: "Why does ShikhoDrive restrict Python scripts for beginner accounts?",
      questionBn: "শিক্ষার্থীদের জন্য সরাসরি Python স্ক্রিপ্ট বা আনলিমিটেড GPU দেওয়া হয় না কেন?",
      answerEn:
        "Two reasons:\n1) Learning focus: Beginners shouldn't spend 3 hours fixing CUDA or broken library imports before training their first model.\n2) Cost & safety guardrails: Approved templates + compute credits prevent runaway GPU bills and keep platform pricing affordable for students in Bangladesh.",
      answerBn:
        "দুটি কারণে: ১) নতুন শিক্ষার্থীরা যেন লাইব্রেরি বা CUDA এররের বদলে সরাসরি ডেটা ও মডেল লজিক শিখতে পারে। ২) সীমিত ও নিরাপদ টেমপ্লেট ব্যবহার করলে GPU খরচ নিয়ন্ত্রণে থাকে এবং সবার জন্য সাশ্রয়ী সাবস্ক্রিপশন রাখা সম্ভব হয়।",
      checkQuestion: "Quick check: What protects a student from accidentally exhausting monthly compute in one loop?",
    },
  ],
};
