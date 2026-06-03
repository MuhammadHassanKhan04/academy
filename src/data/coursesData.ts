export interface Course {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  longDescription: string;
  duration: string;
  monthlyFee: number;
  oneShotDiscount: number; // 0.2 for 20% off on full payment
  skills: string[];
  tools: string[];
  opportunities: string[];
  instructorName: string;
  instructorRole: string;
  courseImage: string;
  projects: { name: string; desc: string }[];
  faqs: { q: string; a: string }[];
}

export const COACHING_CLASSES = [
  { grade: "5th Class", age: "9-10 Years", focus: "Conceptual Base Building" },
  { grade: "6th Class", age: "10-11 Years", focus: "Cognitive Skill Building" },
  { grade: "7th Class", age: "11-12 Years", focus: "Analytical Preparation" },
  { grade: "8th Class", age: "12-13 Years", focus: "Pre-Secondary Excellence" },
  { grade: "9th Class", age: "13-14 Years", focus: "Secondary Board Success (Matric/O-Levels)" },
  { grade: "10th Class", age: "14-15 Years", focus: "Board Examination Mastery (Matric/O-Levels)" },
];

export const COACHING_SUBJECTS = [
  { name: "Mathematics", desc: "Logical math operations, algebra, and geometry concepts.", icon: "🔢" },
  { name: "English", desc: "Grammar, syntax, speech articulation, and creative writing.", icon: "📚" },
  { name: "General Science", desc: "Physics, Chemistry, and Biology experiments & basic laws.", icon: "🔬" },
  { name: "Urdu Language", desc: "National literature, essay compositions, and reading fluency.", icon: "✍️" },
  { name: "Computer Education", desc: "Hardware basics, scratch block coding, and internet logic.", icon: "💻" },
];

export const AI_IT_COURSES: Course[] = [
  {
    slug: "agentic-ai",
    title: "Agentic AI",
    tagline: "Build Autonomous AI Agents & Workflows",
    description: "Learn to build multi-agent systems, AI orchestrators, and autonomous agents using CrewAI, LangGraph, and AutoGen.",
    longDescription: "This advanced Agentic AI training empowers students to move beyond prompt engineering into building self-reasoning AI systems. You will learn to construct custom search agents, collaborative coder units, and autonomous business workflows that solve complex, multi-step problems without human intervention.",
    duration: "2 Months",
    monthlyFee: 5000,
    oneShotDiscount: 0.2,
    skills: [
      "Building Agentic Workflows",
      "Hierarchical crew setups & memory stores",
      "Custom tool integration & APIs",
      "LangChain & LangGraph Orchestration",
      "AI Autonomy & Human-in-the-loop loops",
      "State management & database actions"
    ],
    tools: ["Python", "CrewAI", "LangChain", "LangGraph", "AutoGen", "OpenAI APIs", "GitHub"],
    opportunities: ["AI Engineer", "Automation Architect", "Agent Developer", "Workflow consultant"],
    instructorName: "Sir Muhammad Raza Tariq",
    instructorRole: "Senior AI Architect & Research Fellow",
    courseImage: "/course-agentic-ai.png",
    projects: [
      { name: "Autonomous Market Researcher", desc: "An AI agent team that crawls the web, aggregates pricing data, and writes full PDF reports." },
      { name: "Automated Tech Support Agent", desc: "A customer care bot with memory that dynamically queries databases to solve tickets." }
    ],
    faqs: [
      { q: "Is prior coding experience required?", a: "Yes, basic Python knowledge is recommended, though we cover core fundamentals in the first two weeks." },
      { q: "What hardware do I need?", a: "A standard laptop with at least 8GB RAM is perfect since models run on cloud APIs." }
    ]
  },
  {
    slug: "generative-ai",
    title: "Generative AI",
    tagline: "Prompt Engineering, LLMs & Advanced AI Models",
    description: "Master Large Language Models, Prompt Engineering, RAG systems, and AI content synthesis with diffusion models.",
    longDescription: "Generative AI is reshaping the global labor market. In this course, you will understand the deep mechanics of Large Language Models (LLMs), build custom Retrieval Augmented Generation (RAG) vector stores, and leverage advanced Prompt Engineering frameworks to build AI-assisted products.",
    duration: "3 Months",
    monthlyFee: 6000,
    oneShotDiscount: 0.2,
    skills: [
      "Advanced Prompt Engineering",
      "Retrieval Augmented Generation (RAG)",
      "Vector Databases (Pinecone, ChromaDB)",
      "OpenAI, Anthropic & Llama Integration",
      "Stable Diffusion & Midjourney Art generation",
      "AI Fine-tuning Concepts"
    ],
    tools: ["Python", "OpenAI API", "HuggingFace", "Pinecone", "Midjourney", "LangChain"],
    opportunities: ["Prompt Engineer", "AI Content Strategist", "RAG Developer", "AI Product Designer"],
    instructorName: "Sir Muhammad Hassan Khan",
    instructorRole: "AI Content Specialist & Data Scientist",
    courseImage: "/course-generative-ai.png",
    projects: [
      { name: "Custom PDF Knowledge Chatbot", desc: "Upload a book and chat with it locally using Pinecone and GPT-4o-mini." },
      { name: "Generative Art Generator Dashboard", desc: "A web dashboard generating consistent synthetic UI graphics based on prompts." }
    ],
    faqs: [
      { q: "What is the difference between Generative AI and Agentic AI?", a: "Generative AI focuses on prompting and synthesizing content, whereas Agentic AI builds autonomous workflows and loops where AI works independently." },
      { q: "Can non-technical students join?", a: "Absolutely! This course is highly beginner-friendly." }
    ]
  },
  {
    slug: "web-development",
    title: "Web Development",
    tagline: "Build Futuristic Full-Stack Web Apps",
    description: "Learn Next.js, React, TypeScript, Tailwind CSS, Node.js, and MongoDB to build modern premium web platforms.",
    longDescription: "A thorough full-stack course teaching modern web engineering practices. You will learn to construct responsive, accessibility-optimized user interfaces, dynamic APIs, authentication routines, database schemas, and deploy production code to Vercel and AWS.",
    duration: "6 Months",
    monthlyFee: 5000,
    skills: [
      "HTML5, CSS3, & Semantic Structure",
      "React Hooks & State Management",
      "Next.js App Router & Server Components",
      "Tailwind CSS styling systems",
      "RESTful API & Express.js architecture",
      "MongoDB & PostgreSQL integration"
    ],
    tools: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Node.js", "MongoDB", "GitHub", "Vercel"],
    opportunities: ["Full-Stack Developer", "Frontend Architect", "MERN Stack Engineer", "Web Consultant"],
    instructorName: "Sir Ali Raza",
    instructorRole: "Senior Full Stack Architect",
    courseImage: "/course-web-dev.png",
    projects: [
      { name: "Real-time Chat Application", desc: "A dashboard with private chat channels, online statuses, and media sharing." },
      { name: "E-Commerce Digital Platform", desc: "Complete with Stripe payment integrations, shopping carts, and analytics." }
    ],
    faqs: [
      { q: "Do I get a certificate?", a: "Yes, you receive a graded Professional Web Engineering Certificate upon project defense." },
      { q: "Will I learn how to host my websites?", a: "Yes, we cover complete DevOps workflows, Git versioning, Vercel, Netlify, and server hosting." }
    ]
  },
  {
    slug: "app-development",
    title: "App Development",
    tagline: "Create Premium Android & iOS Applications",
    description: "Develop cross-platform native mobile applications using Flutter and React Native with cloud backends.",
    longDescription: "Mobile apps drive global digital systems. This program trains you to write cross-platform mobile architectures using Flutter (Dart) and React Native, building features like GPS mapping, camera feeds, push notifications, local databases, and App Store publishing.",
    duration: "6 Months",
    monthlyFee: 6000,
    skills: [
      "Cross-Platform Native Apps Architecture",
      "Flutter/React Native Layouts",
      "Mobile State Management (Redux/Provider)",
      "Push Notifications & Offline storage",
      "Camera, Biometrics & Location APIs",
      "App Store & Google Play distribution"
    ],
    tools: ["Flutter", "React Native", "Dart", "Firebase", "SQLite", "Android Studio", "Xcode"],
    opportunities: ["Mobile App Developer", "iOS Engineer", "Android UI Architect", "Flutter consultant"],
    instructorName: "Sir Farhan Ahmed",
    instructorRole: "Lead Android & iOS Developer",
    courseImage: "/course-web-dev.png",
    projects: [
      { name: "Ride-Sharing Tracker Mobile App", desc: "App displaying real-time vehicle routes, map cards, and driver statuses." },
      { name: "Futuristic Task Management App", desc: "A sleek tool with biometric lock screen, local caching, and custom theme overrides." }
    ],
    faqs: [
      { q: "Do I need a Mac to develop iOS apps?", a: "You can write code for iOS on Windows, but compiling/publishing does require a Mac (or cloud compilers which we teach in the class)." }
    ]
  },
  {
    slug: "graphic-designing",
    title: "Graphic Designing",
    tagline: "UI/UX, Vectors, Brand Assets & Video Editing",
    description: "Learn industry-standard visual design, logo creation, branding, UI/UX mockups, and layout techniques.",
    longDescription: "Become a professional designer. You will master Adobe tools and Figma, understanding graphic principles (typography, grid layouts, color theories, visual hierarchies) and UI/UX flows to design web wireframes, flyers, brochures, and brand identity packets.",
    duration: "3 Months",
    monthlyFee: 5000,
    oneShotDiscount: 0.2,
    skills: [
      "UI/UX Wireframing & Prototyping",
      "Vector graphics & Logo Design",
      "Photo Manipulation & Retouching",
      "Brand Identity & Styleguides",
      "Typography & Layout Theory",
      "Social Media Ad Designs"
    ],
    tools: ["Figma", "Adobe Photoshop", "Adobe Illustrator", "Premiere Pro", "Canva Pro"],
    opportunities: ["UI/UX Designer", "Brand Identity Specialist", "Creative Art Director", "Freelance Illustrator"],
    instructorName: "Miss Sana Malik",
    instructorRole: "UI/UX Designer & Creative Lead",
    courseImage: "/course-digital-marketing.png",
    projects: [
      { name: "Brand Rebrand Identity Portfolio", desc: "Logo, vectors, stationery, and guideline guidelines for a synthetic tech brand." },
      { name: "Sleek Mobile App UI Flow", desc: "Interactive Figma prototype consisting of 15 fully responsive glassmorphism mockups." }
    ],
    faqs: [
      { q: "Do we learn UI/UX design in this course?", a: "Yes! Figma wireframing, high-fidelity prototypes, and user flows are major parts of the curriculum." }
    ]
  },
  {
    slug: "digital-marketing",
    title: "Digital Marketing",
    tagline: "SEO, Meta Ads, Copywriting & Brand Growth",
    description: "Grow brands using Facebook Ads, Google SEO, Copywriting, Email Campaigns, and Web Analytics.",
    longDescription: "Master the art of attention. This course covers performance marketing, search engine optimization (SEO), budget management, email funnel construction, copy-writing, and data dashboards (Google Analytics) to scale e-commerce and local startups.",
    duration: "3 Months",
    monthlyFee: 5000,
    oneShotDiscount: 0.2,
    skills: [
      "Advanced SEO & Keywords research",
      "Meta Ads Campaign Orchestration",
      "Copywriting & Content Funnels",
      "Google Ads & Retargeting",
      "Google Analytics 4 setup",
      "Conversion Rate Optimization (CRO)"
    ],
    tools: ["Meta Business Suite", "Google Ads Manager", "Google Analytics", "SEMrush", "Mailchimp"],
    opportunities: ["Performance Marketer", "SEO Analyst", "Growth Specialist", "Social Media Coordinator"],
    instructorName: "Sir Muhammad Hassan Khan",
    instructorRole: "Growth Lead & Marketing Consultant",
    courseImage: "/course-digital-marketing.png",
    projects: [
      { name: "Scale Meta Ad Campaign", desc: "Real case study setting up custom pixel audiences and getting high conversions." },
      { name: "SEO Audit and Content Strategy Plan", desc: "Brings an local organic ranking from page 10 to page 1 using strategic optimizations." }
    ],
    faqs: [
      { q: "Will I run live ads during class?", a: "Yes, we set up real test budgets to run active ad sets in real-time." }
    ]
  },
  {
    slug: "youtube-automation",
    title: "YouTube Automation",
    tagline: "Build Cash-Cow Channels with AI Tools",
    description: "Create automated, high-earning channels. Master script writing, voice synthesis, editing, and YouTube SEO.",
    longDescription: "Generate passive income through automated YouTube channels. You will learn to write scripts using LLMs, synthesize natural-sounding AI audio voices, assemble engaging background clips, scale video production, optimize titles/thumbnails, and avoid monetization issues.",
    duration: "2 Months",
    monthlyFee: 5000,
    oneShotDiscount: 0.2,
    skills: [
      "Faceless Channel Strategy Selection",
      "AI script-writing workflows",
      "Text-to-speech audio setups",
      "Automated stock clip assembly",
      "Advanced Click-through (CTR) optimization",
      "Monetization policies navigation"
    ],
    tools: ["ChatGPT", "ElevenLabs", "CapCut Pro", "Canva", "YouTube Studio", "VidIQ"],
    opportunities: ["Channel Manager", "Video Editor", "Passive Income Specialist", "YouTube Consultant"],
    instructorName: "Sir Hamza Shah",
    instructorRole: "YouTube Producer (500k+ Combined Subs)",
    courseImage: "/course-digital-marketing.png",
    projects: [
      { name: "High-yield Cash Cow Video", desc: "Complete creation of an automated viral documentary video from script to final publish." },
      { name: "Channel Optimization Matrix", desc: "Full thumbnail analysis and search keyword SEO to boost click impressions." }
    ],
    faqs: [
      { q: "Is YouTube automation still monetizable in 2026?", a: "Yes! YouTube allows high-quality synthetic and faceless videos as long as they contain educational value and creative edits, which we teach." }
    ]
  },
  {
    slug: "amazon-fba",
    title: "Amazon FBA & E-commerce",
    tagline: "Launch Your Private Label & Wholesale Business",
    description: "Master Amazon Product Research, sourcing from Alibaba, listing optimization, PPC campaigns, and logistics.",
    longDescription: "Build a global e-commerce brand. This practical course guides you through finding winning products, contacting Chinese suppliers on Alibaba, shipping to Amazon warehouses (FBA), ranking on page one using PPC, and managing wholesale or private labels.",
    duration: "2 Months",
    monthlyFee: 5000,
    oneShotDiscount: 0,
    skills: [
      "Product Hunting & Market Opportunity Analyses",
      "Alibaba Supplier Negotiation",
      "FBA shipping, barcodes & labels",
      "Listing SEO copywriting",
      "Amazon PPC Ads Optimization",
      "Inventory & Cashflow management"
    ],
    tools: ["Helium 10", "Jungle Scout", "Alibaba", "Amazon Seller Central", "Excel Solver"],
    opportunities: ["Amazon Seller", "FBA Consultant", "E-commerce Specialist", "Brand manager"],
    instructorName: "Sir Hasan",
    instructorRole: "Amazon FBA Expert & E-Commerce Brand Aggregator",
    courseImage: "/course-amazon-fba.png",
    projects: [
      { name: "Winning Product Launch Blueprint", desc: "Detailed hunt deck showing a target product with supplier quotes and profit calculations." },
      { name: "PPC Optimization Case Study", desc: "Real campaign cleanup reducing advertising costs while increasing revenue." }
    ],
    faqs: [
      { q: "Do I need a large budget to start selling on Amazon?", a: "We teach both Wholesale (requires very low budget) and Private Label models, showing you how to start within your budget limits." }
    ]
  },
  {
    slug: "three-d-animation",
    title: "3D Animation",
    tagline: "Character Modeling, Rigging, Lighting & VFX",
    description: "Create stunning 3D assets, characters, environments, rigging, and animation scenes in Blender.",
    longDescription: "Bring your imagination to life. In this Blender course, you will learn the core foundations of 3D workspace management, polygon modeling, texture mapping, armature rigging, keyframe movement, lighting setups, and rendering cinematic animations.",
    duration: "5 Months",
    monthlyFee: 5000,
    oneShotDiscount: 0.2,
    skills: [
      "3D Polygon Modeling & sculpting",
      "UV unwrapping & PBR texturing",
      "Bone Armature Rigging & weight painting",
      "Keyframe character animation",
      "Dynamic lighting & shadow rendering",
      "Particle systems & simulations (water, fire)"
    ],
    tools: ["Blender 3D", "Substance Painter", "Adobe After Effects", "Photoshop"],
    opportunities: ["3D Animator", "Asset Modeler", "VFX Artist", "Game Asset Designer"],
    instructorName: "Sir Osama Malik",
    instructorRole: "Senior 3D Animator & Visual Artist",
    courseImage: "/course-agentic-ai.png",
    projects: [
      { name: "Character Cycle Loop", desc: "A walk/run character animation cycle rendered in photorealistic cycles." },
      { name: "Cinematic Sci-Fi Environment", desc: "A detailed neon-lit laboratory room complete with fog, particles, and custom models." }
    ],
    faqs: [
      { q: "Is a graphics card necessary?", a: "Yes, a dedicated graphics card (NVIDIA GTX/RTX recommended) is highly useful for fast Blender rendering, though standard PCs are fine for modeling." }
    ]
  }
];
