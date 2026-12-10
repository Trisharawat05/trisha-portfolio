export type ServiceId =
  | "website-development"
  | "python-development"
  | "ai-machine-learning"
  | "data-analysis";

export type InquiryProjectType =
  | "Website Development"
  | "Landing Page Development"
  | "Website Redesign"
  | "Python Development"
  | "AI/ML Development"
  | "Data Analysis"
  | "Automation"
  | "Other";

export interface FreelanceService {
  id: ServiceId;
  slug: string;
  number: string;
  title: string;
  shortTitle: string;
  tagline: string;
  inquiryType: InquiryProjectType;
  description: string;
  detailedSummary: string;
  deliverables: string[];
  tools: string[];
  idealFor: string[];
  relatedProjectSlug: string;
  iconName: "Globe" | "Terminal" | "Cpu" | "BarChart3";
}

export interface ProjectItem {
  slug: string;
  number: string;
  title: string;
  category: string;
  shortDescription: string;
  problem: string;
  personalContribution: string;
  solution: string;
  technologies: string[];
  highlights: string[];
  visualType: "traffic" | "vessel" | "sightmate" | "herbal";
  /** Verified local screenshot or diagram from repository when available. */
  previewImage?: string;
  previewImageAlt?: string;
  previewImageLabel?: string;
  /** Verified public GitHub repository URL. Leave undefined if no public repo exists. */
  githubUrl?: string;
  /** Verified live deployment URL. Leave undefined if unavailable. */
  liveUrl?: string;
}

export interface TechGroup {
  category: "Programming" | "Frontend" | "Data Science" | "AI/ML" | "Tools";
  items: string[];
}

export interface CredentialItem {
  label: string;
  value: string;
  detail: string;
}

export interface ProcessStage {
  step: string;
  title: string;
  description: string;
}

export interface TrustItem {
  title: string;
  description: string;
}

export const SITE_CONFIG = {
  name: "Trisha Rawat",
  brand: "TRISHA.DEV",
  designation: "Full-Stack Developer | Python Developer | AI & Data Solutions",
  tagline:
    "I build modern digital experiences, intelligent applications, and data-driven solutions that help businesses solve real problems.",
  location: "India · Remote International Collaboration",
  availability: "Available for freelance projects and remote collaborations.",
  portfolioUrl: "https://trisha-portfolio-nu.vercel.app/",
  links: {
    email: "mailto:rawat.trisha04@gmail.com",
    emailDisplay: "rawat.trisha04@gmail.com",
    github: "https://github.com/Trisharawat05",
    linkedin: "https://www.linkedin.com/in/trisha-rawat",
  },
} as const;

export const NAV_LINKS = [
  { label: "Services", href: "/#services" },
  { label: "Projects", href: "/#projects" },
  { label: "Process", href: "/#process" },
  { label: "About", href: "/#about" },
  { label: "Hire Me", href: "/#hire" },
] as const;

export const SERVICES: FreelanceService[] = [
  {
    id: "website-development",
    slug: "website-development",
    number: "01",
    title: "Website Development",
    shortTitle: "Website Dev",
    tagline: "Frontend & Full-Stack Web",
    inquiryType: "Website Development",
    description:
      "Fast, responsive business websites, landing pages, and React/Next.js web applications built with clean UI implementation.",
    detailedSummary:
      "Production-ready websites and frontend interfaces engineered with React, Next.js, TypeScript, and Tailwind CSS—focused on clarity, responsiveness, and maintainable code.",
    deliverables: [
      "Business websites",
      "Landing pages",
      "Responsive frontend development",
      "Website redesign",
      "React and Next.js development",
      "UI implementation",
    ],
    tools: ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS", "HTML & CSS"],
    idealFor: [
      "Startups and founders launching a crisp product site or web app",
      "Businesses modernizing an outdated website with responsive layouts",
      "Teams needing faithful design-to-React/Next.js UI implementation",
    ],
    relatedProjectSlug: "virtual-herbal-garden",
    iconName: "Globe",
  },
  {
    id: "python-development",
    slug: "python-development",
    number: "02",
    title: "Python Development",
    shortTitle: "Python Dev",
    tagline: "Automation & Backend APIs",
    inquiryType: "Python Development",
    description:
      "Reliable Python scripts, workflow automation, data processing pipelines, REST API integrations, and backend utilities.",
    detailedSummary:
      "Clean, modular Python software designed to automate manual workflows, connect external APIs, process structured files, and power dependable FastAPI services.",
    deliverables: [
      "Python scripting",
      "Workflow automation",
      "Data processing",
      "API integrations",
      "Backend utilities",
      "Custom scripts",
    ],
    tools: ["Python", "FastAPI", "REST APIs", "Docker", "Git"],
    idealFor: [
      "Businesses eliminating repetitive manual data or file workflows",
      "Teams integrating third-party REST APIs into internal tools",
      "Founders needing lightweight Python backend services",
    ],
    relatedProjectSlug: "smart-traffic-management-system",
    iconName: "Terminal",
  },
  {
    id: "ai-machine-learning",
    slug: "ai-machine-learning",
    number: "03",
    title: "AI & Machine Learning",
    shortTitle: "AI & ML",
    tagline: "Computer Vision & Prototypes",
    inquiryType: "AI/ML Development",
    description:
      "Applied machine learning prototypes, YOLO/OpenCV computer vision pipelines, object detection tools, and intelligent automation.",
    detailedSummary:
      "Practical AI engineering grounded in computer vision and machine learning—taking prototypes from dataset preparation and model integration to usable API-backed applications.",
    deliverables: [
      "Machine learning prototypes",
      "Computer vision applications",
      "Object detection",
      "AI-powered tools",
      "Intelligent automation",
      "Model integration",
    ],
    tools: ["Python", "YOLO", "OpenCV", "Scikit-learn", "FastAPI"],
    idealFor: [
      "Founders validating an AI or computer vision MVP",
      "Teams integrating object detection or speech/OCR utilities",
      "Product prototypes needing practical ML model inference",
    ],
    relatedProjectSlug: "sightmate-plus",
    iconName: "Cpu",
  },
  {
    id: "data-analysis",
    slug: "data-analysis",
    number: "04",
    title: "Data Analysis",
    shortTitle: "Data Analysis",
    tagline: "Analytics & Visual Insights",
    inquiryType: "Data Analysis",
    description:
      "Structured data cleaning, exploratory data analysis, statistical investigation, and clear Matplotlib visualizations in Python.",
    detailedSummary:
      "Transform raw CSV, JSON, or operational datasets into clean, verified insights through systematic preprocessing, statistical analysis, and clear visualizations.",
    deliverables: [
      "Data cleaning",
      "Exploratory data analysis",
      "Data visualization",
      "Statistical analysis",
      "Python-based analytics",
      "Insight generation",
    ],
    tools: ["Python", "Pandas", "NumPy", "Matplotlib", "Scikit-learn"],
    idealFor: [
      "Teams needing messy datasets cleaned and standardized",
      "Projects requiring exploratory and statistical trend discovery",
      "Stakeholders looking for clear chart-backed Python reports",
    ],
    relatedProjectSlug: "vessel-anomaly-detection",
    iconName: "BarChart3",
  },
];

export function getServiceBySlug(slug: string): FreelanceService | undefined {
  return SERVICES.find((s) => s.slug === slug);
}

export const PROJECTS: ProjectItem[] = [
  {
    slug: "smart-traffic-management-system",
    number: "01",
    title: "Smart Traffic Management System",
    category: "Computer Vision & Adaptive Control",
    shortDescription:
      "Computer vision-based traffic monitoring and adaptive traffic signal control.",
    problem:
      "Fixed-timer traffic signals cannot adapt to real-time lane congestion, queue buildup, or incoming emergency vehicles across intersections.",
    personalContribution:
      "Designed and implemented the closed-loop YOLOv8 + DeepSORT perception pipeline, congestion and queue-growth analytics, emergency vehicle preemption logic, and containerized FastAPI service.",
    solution:
      "Built a modular DCQF-TSC adaptive signal architecture combining OpenCV video ingestion, vehicle tracking, queue estimation, and Dockerized FastAPI endpoints.",
    technologies: ["Python", "YOLOv8", "DeepSORT", "OpenCV", "FastAPI", "Docker"],
    highlights: [
      "Vehicle detection",
      "Multi-object tracking",
      "Traffic density estimation",
      "Queue length estimation",
      "Emergency vehicle detection",
      "Adaptive traffic signal control",
    ],
    visualType: "traffic",
    previewImage: "/images/projects/smart-traffic-architecture.png",
    previewImageAlt:
      "End-to-end system architecture diagram for Smart Traffic Management System showing YOLOv8 detection, DeepSORT tracking, traffic analytics, and DCQF-TSC adaptive signal control",
    previewImageLabel: "Verified System Architecture",
    githubUrl: "https://github.com/Trisharawat05/smart-traffic-management",
  },
  {
    slug: "vessel-anomaly-detection",
    number: "02",
    title: "Vessel Anomaly Detection",
    category: "Data Science & AIS Analytics",
    shortDescription:
      "A data science project focused on identifying unusual vessel behaviour using AIS data.",
    problem:
      "Raw maritime AIS telemetry streams contain noisy coordinates, irregular reporting intervals, and subtle speed deviations that obscure anomalous vessel behaviour.",
    personalContribution:
      "Built the end-to-end Python data cleaning, feature engineering, statistical anomaly scoring, and Matplotlib visualization pipeline along with supporting FastAPI backend routes.",
    solution:
      "Engineered a Python analytics workflow using Pandas, NumPy, Matplotlib, and Scikit-learn to preprocess AIS records, inspect Speed Over Ground patterns, and score behavioral anomalies.",
    technologies: ["Python", "Pandas", "NumPy", "Matplotlib", "Scikit-learn"],
    highlights: [
      "Data preprocessing",
      "Feature engineering",
      "Speed deviation analysis",
      "Statistical anomaly indicators",
      "Vessel behaviour analysis",
    ],
    visualType: "vessel",
    previewImage: "/images/projects/vessel-sog-anomaly.png",
    previewImageAlt:
      "Matplotlib scatter plot from Vessel Anomaly Detection comparing Speed Over Ground against ML anomaly scores",
    previewImageLabel: "Verified Analytics Output",
    githubUrl: "https://github.com/Trisharawat05/Vessel-Anomaly",
  },
  {
    slug: "sightmate-plus",
    number: "03",
    title: "SightMate++",
    category: "AI Accessibility Assistant",
    shortDescription:
      "An AI-powered accessibility assistant designed to help visually impaired users understand their surroundings.",
    problem:
      "Visually impaired users need immediate, hands-free awareness of nearby objects, printed text, and obstacles without relying on complex visual interfaces.",
    personalContribution:
      "Integrated YOLO object detection and OpenCV frame processing with Tesseract OCR text extraction, voice-command parsing, and Text-to-Speech feedback in Python.",
    solution:
      "Combined real-time camera perception with Speech Recognition commands (`identify`, `read`, `navigate`) and spoken audio guidance into a unified assistive tool.",
    technologies: [
      "Python",
      "OpenCV",
      "YOLO",
      "Speech Recognition",
      "Text-to-Speech",
    ],
    highlights: [
      "Object identification",
      "Text reading",
      "Voice commands",
      "Obstacle awareness",
    ],
    visualType: "sightmate",
    githubUrl: "https://github.com/Trisharawat05/SightMate",
  },
  {
    slug: "virtual-herbal-garden",
    number: "04",
    title: "Virtual Herbal Garden",
    category: "Interactive 3D Web Experience",
    shortDescription:
      "An interactive digital experience showcasing medicinal plants through immersive 3D visualization.",
    problem:
      "Static text-based botanical guides make it difficult for learners to inspect plant morphology and explore medicinal properties interactively.",
    personalContribution:
      "Developed the browser-based 3D Three.js scene, interactive plant exploration controls, and educational information layout using JavaScript, HTML, and CSS.",
    solution:
      "Created an interactive 3D web experience rendering medicinal plant specimens in Three.js paired with clean educational descriptions for direct browser exploration.",
    technologies: ["JavaScript", "Three.js", "HTML", "CSS"],
    highlights: [
      "Interactive plant exploration",
      "Educational content",
      "3D visual experiences",
    ],
    visualType: "herbal",
  },
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}

export const TECH_STACK: TechGroup[] = [
  {
    category: "Programming",
    items: ["C", "C++", "Java", "Python", "JavaScript"],
  },
  {
    category: "Frontend",
    items: [
      "HTML",
      "CSS",
      "Bootstrap",
      "React",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
    ],
  },
  {
    category: "Data Science",
    items: ["Pandas", "NumPy", "Matplotlib", "Scikit-learn"],
  },
  {
    category: "AI/ML",
    items: ["Machine Learning", "Computer Vision", "YOLO", "OpenCV"],
  },
  {
    category: "Tools",
    items: ["Git", "GitHub", "VS Code", "Docker", "FastAPI"],
  },
];

export const CREDENTIALS: CredentialItem[] = [
  {
    label: "Industry Experience",
    value: "Bharat Electronics Limited (BEL)",
    detail: "Engineering Internship",
  },
  {
    label: "Hackathon",
    value: "Microsoft Hackathon",
    detail: "Semifinalist",
  },
  {
    label: "Problem Solving",
    value: "350+ DSA Problems",
    detail: "Solved across coding platforms",
  },
  {
    label: "Competitive Coding",
    value: "2-Star CodeChef",
    detail: "Verified competitive programming rating",
  },
  {
    label: "Academic Standing",
    value: "8.42 CGPA",
    detail: "B.Tech Computer Science & Engineering",
  },
];

export const PROCESS_STAGES: ProcessStage[] = [
  {
    step: "01",
    title: "Discovery",
    description:
      "Understand the client's requirements, business goals, and expectations.",
  },
  {
    step: "02",
    title: "Planning",
    description: "Define scope, deliverables, timeline, and pricing.",
  },
  {
    step: "03",
    title: "Development",
    description: "Build, test, and refine the solution.",
  },
  {
    step: "04",
    title: "Delivery",
    description: "Deliver the completed project and provide agreed support.",
  },
];

export const WHY_WORK_WITH_ME: TrustItem[] = [
  {
    title: "Direct communication",
    description:
      "Work directly with the person writing your code—no middlemen, agency handoffs, or marketplace friction.",
  },
  {
    title: "Responsive development",
    description:
      "Interfaces and applications engineered to work reliably across mobile, tablet, laptop, and desktop viewports.",
  },
  {
    title: "Problem-solving approach",
    description:
      "Grounded in computer science fundamentals to break down messy business, data, or technical problems systematically.",
  },
  {
    title: "Clean and maintainable code",
    description:
      "Structured TypeScript, React, and Python codebases that your team can understand, extend, and maintain.",
  },
  {
    title: "Attention to detail",
    description:
      "Careful focus on edge cases, layout precision, accessibility, validation, and real-world usability.",
  },
  {
    title: "Transparent project scope",
    description:
      "Clear deliverables, flexible milestone pricing for Indian and international clients, and honest progress updates.",
  },
  {
    title: "Remote collaboration",
    description:
      "Based in India and structured for smooth asynchronous updates and calls across international time zones.",
  },
];

export const INQUIRY_PROJECT_TYPES: InquiryProjectType[] = [
  "Website Development",
  "Landing Page Development",
  "Website Redesign",
  "Python Development",
  "AI/ML Development",
  "Data Analysis",
  "Automation",
  "Other",
];

export const BUDGET_OPTIONS = [
  "Under ₹5,000",
  "₹5,000–₹10,000",
  "₹10,000–₹20,000",
  "₹20,000–₹50,000",
  "Above ₹50,000",
  "International / Custom Budget",
] as const;

export const TIMELINE_OPTIONS = [
  "Within 1 week",
  "1–2 weeks",
  "2–4 weeks",
  "1–2 months",
  "Flexible / Ongoing",
] as const;
