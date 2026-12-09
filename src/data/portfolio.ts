export type ServiceId =
  | "website-development"
  | "python-development"
  | "ai-machine-learning"
  | "data-analysis";

export interface FreelanceService {
  id: ServiceId;
  slug: string;
  number: string;
  title: string;
  shortTitle: string;
  tagline: string;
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
  solution: string;
  technologies: string[];
  highlights: string[];
  visualType: "traffic" | "vessel" | "sightmate" | "herbal";
  /** Verified local architecture diagram or screenshot when available. */
  architectureImage?: string;
  architectureImageAlt?: string;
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

export const SITE_CONFIG = {
  name: "Trisha Rawat",
  brand: "TRISHA.DEV",
  designation: "Full-Stack Developer | Python Developer | AI & Data Solutions",
  tagline:
    "I build modern digital experiences, intelligent applications, and data-driven solutions that help businesses solve real problems.",
  location: "India · Available for remote international collaboration",
  availability: "Available for freelance projects",
  portfolioUrl: "https://trisha-portfolio-nu.vercel.app/",
  links: {
    email: "mailto:rawat.trisha04@gmail.com",
    emailDisplay: "rawat.trisha04@gmail.com",
    github: "https://github.com/Trisharawat05",
    linkedin: "https://www.linkedin.com/in/trisha-rawat",
    fiverr: "https://www.fiverr.com/trisharawat118?public_mode=true",
  },
} as const;

export const NAV_LINKS = [
  { label: "Services", href: "/#services" },
  { label: "Projects", href: "/#projects" },
  { label: "Stack", href: "/#stack" },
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
      "Teams needing faithful Figma-to-React/Next.js UI implementation",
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
      "Fixed-timer traffic signals struggle to respond to shifting lane congestion, queue buildup, and approaching emergency vehicles across intersections.",
    solution:
      "Built a modular closed-loop pipeline combining YOLOv8 vehicle detection and DeepSORT multi-object tracking with congestion estimation, queue tracking, emergency vehicle preemption, and a FastAPI + Docker service architecture.",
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
    architectureImage: "/images/projects/smart-traffic-architecture.png",
    architectureImageAlt:
      "End-to-end system architecture diagram for Smart Traffic Management System showing YOLOv8 detection, DeepSORT tracking, traffic analytics, and adaptive signal control",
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
      "Raw maritime AIS telemetry streams contain noisy coordinates, missing intervals, and subtle speed or route deviations that are hard to spot manually.",
    solution:
      "Engineered a Python analytics pipeline using Pandas, NumPy, Matplotlib, and Scikit-learn to clean AIS records, derive kinematic features, analyze speed deviations, and surface statistical anomaly indicators.",
    technologies: ["Python", "Pandas", "NumPy", "Matplotlib", "Scikit-learn"],
    highlights: [
      "Data preprocessing",
      "Feature engineering",
      "Speed deviation analysis",
      "Statistical anomaly indicators",
      "Vessel behaviour analysis",
    ],
    visualType: "vessel",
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
      "Visually impaired users often need hands-free, immediate awareness of surrounding objects, printed text, and nearby obstacles without navigating complex visual menus.",
    solution:
      "Integrated YOLO object detection and OpenCV scene processing with OCR text reading, voice command recognition, and Text-to-Speech audio guidance into an accessible Python assistant.",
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
      "Traditional text-heavy botanical references make it difficult for learners to explore plant structure and medicinal properties interactively.",
    solution:
      "Created a browser-based 3D exploration experience combining Three.js spatial rendering with structured educational content so users can inspect medicinal plants directly in the browser.",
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

export const BUDGET_RANGES = [
  "Under $300",
  "$300 – $800",
  "$800 – $2,000",
  "$2,000+",
  "Let's Discuss",
] as const;
