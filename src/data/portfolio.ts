export type ServiceId =
  | "web-development"
  | "data-analysis"
  | "resume-writing"
  | "social-design";

export type PortfolioFilterId =
  | "all"
  | "web-development"
  | "data-analysis"
  | "social-design"
  | "resume-design";

export interface FreelanceService {
  id: ServiceId;
  slug: string;
  anchorId: string;
  number: string;
  tagline: string;
  title: string;
  shortTitle: string;
  description: string;
  detailedSummary: string;
  deliverables: string[];
  tools: string[];
  idealFor: string[];
  filterId: Exclude<PortfolioFilterId, "all">;
  accentTheme: "electric-blue" | "violet-cyan" | "indigo-emerald" | "purple-sky";
  iconName: "Code2" | "BarChart3" | "FileText" | "Palette";
  /** Optional service-specific Fiverr gig URL. Falls back to SITE_CONFIG.links.fiverr when omitted. */
  fiverrGigUrl?: string;
}

export interface TechGroup {
  category: "Web Development" | "Python & Data Analysis" | "Resume & LinkedIn" | "Social Media & Canva";
  subtitle: string;
  items: {
    name: string;
    role: string;
  }[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  filterId: "web-development" | "data-analysis";
  description: string;
  technologies: string[];
  visualType: "traffic" | "vessel" | "sightmate" | "herbal";
  /** Supply real image path (e.g. /images/projects/...) when ready. */
  screenshotUrl?: string;
  /** Supply real repository URL when ready. Leave undefined until available. */
  githubUrl?: string;
  /** Supply real live deployment URL when ready. */
  liveUrl?: string;
}

export interface CreativeSampleItem {
  id: string;
  title: string;
  categoryLabel: string;
  filterId: "social-design" | "resume-design";
  previewKind: "social-post" | "carousel" | "resume";
  description: string;
  formats: string[];
  serviceSlug: string;
  serviceAnchorId: string;
  /** Supply real image/PDF sample URL when available. */
  sampleImageUrl?: string;
  sampleLinkUrl?: string;
}

export interface PortfolioFilterMeta {
  id: PortfolioFilterId;
  label: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export interface TrustPoint {
  title: string;
  description: string;
  iconName: "Sparkles" | "Code2" | "MessageSquareText" | "CheckCircle2";
}

/**
 * Central configurable links & Fiverr gig settings.
 */
export const SITE_CONFIG = {
  brand: "TRISHA.DEV",
  positioning: "Versatile Technology & Creative Freelancer",
  tagline: "Technology, Creativity & Ideas — Delivered.",
  availabilityBadge: "AVAILABLE FOR FREELANCE PROJECTS",
  links: {
    fiverr: "https://www.fiverr.com/trisharawat118?public_mode=true",
    linkedin: "https://www.linkedin.com/in/trisha-rawat",
    github: "https://github.com/Trisharawat05",
    email: "mailto:rawat.trisha04@gmail.com",
    emailDisplay: "rawat.trisha04@gmail.com",
  },
  /**
   * Per-service Fiverr gig URLs.
   * Falls back to SITE_CONFIG.links.fiverr if any entry is undefined.
   */
  fiverrGigs: {
    "full-stack-web-development":
      "https://www.fiverr.com/trisharawat118/build-fullstack-react-websites?ref_ctx_id=f4cd6be32e024a0ca2c5568d7f880c11&pckg_id=1&source=seller_page",
    "python-data-analysis":
      "https://www.fiverr.com/trisharawat118/do-python-data-analysis-data-cleaning-and-visualization?ref_ctx_id=f4cd6be32e024a0ca2c5568d7f880c11&pckg_id=1&source=seller_page",
    "resume-cv-writing":
      "https://www.fiverr.com/trisharawat118/create-a-professional-ats-friendly-resume-and-cv?ref_ctx_id=f4cd6be32e024a0ca2c5568d7f880c11&pckg_id=1&source=seller_page",
    "social-media-canva-design":
      "https://www.fiverr.com/trisharawat118/design-canva-social-media-posts-and-graphics?ref_ctx_id=f4cd6be32e024a0ca2c5568d7f880c11&pckg_id=1&source=seller_page",
  } as Record<string, string | undefined>,
} as const;

export function getFiverrOrderUrl(serviceSlug?: string): string {
  if (serviceSlug && SITE_CONFIG.fiverrGigs[serviceSlug]) {
    return SITE_CONFIG.fiverrGigs[serviceSlug] as string;
  }
  return SITE_CONFIG.links.fiverr;
}

export const NAV_LINKS = [
  { label: "Home", href: "/#home" },
  { label: "Services", href: "/#services" },
  { label: "Projects", href: "/#projects" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
] as const;

export const SERVICES: FreelanceService[] = [
  {
    id: "web-development",
    slug: "full-stack-web-development",
    anchorId: "service-web",
    number: "01",
    tagline: "Web Engineering",
    title: "Full Stack Web Development",
    shortTitle: "Web Development",
    description:
      "Modern, responsive web applications built with React.js, Next.js, Node.js, REST APIs, and structured databases.",
    detailedSummary:
      "End-to-end web development covering responsive user interfaces, clean frontend architectures, Node.js backend logic, REST API integration, and reliable database integration.",
    deliverables: [
      "Responsive interfaces",
      "Frontend & backend development",
      "REST API integration",
      "Database integration",
    ],
    tools: ["React.js", "Next.js", "Node.js", "JavaScript", "REST APIs", "Databases"],
    idealFor: [
      "Businesses and founders launching modern, responsive web apps",
      "Existing sites needing new frontend features or API connections",
      "Projects requiring clean frontend-to-backend integration",
    ],
    filterId: "web-development",
    accentTheme: "electric-blue",
    iconName: "Code2",
  },
  {
    id: "data-analysis",
    slug: "python-data-analysis",
    anchorId: "service-data",
    number: "02",
    tagline: "Analytics & Insights",
    title: "Python Data Analysis",
    shortTitle: "Data Analysis",
    description:
      "Structured data cleaning, exploratory analysis, statistical evaluation, and clear Matplotlib visualizations in Python.",
    detailedSummary:
      "Turn messy raw datasets into clean, interpretable findings using Python, Pandas, NumPy, statistical methods, and publication-ready Matplotlib charts.",
    deliverables: [
      "Data cleaning & preprocessing",
      "Exploratory data analysis (EDA)",
      "Statistical analysis",
      "Data visualization & insights",
    ],
    tools: ["Python", "Pandas", "NumPy", "Matplotlib", "Jupyter"],
    idealFor: [
      "Datasets needing thorough cleaning and structured preprocessing",
      "Exploratory and statistical analysis to uncover clear patterns",
      "Visual reports and charts built with Matplotlib",
    ],
    filterId: "data-analysis",
    accentTheme: "violet-cyan",
    iconName: "BarChart3",
  },
  {
    id: "resume-writing",
    slug: "resume-cv-writing",
    anchorId: "service-resume",
    number: "03",
    tagline: "Career Positioning",
    title: "Resume & CV Writing",
    shortTitle: "Resume & CV",
    description:
      "ATS-friendly resumes, crisp professional CV formatting, intentional layout design, and LinkedIn profile improvement.",
    detailedSummary:
      "Clear, well-structured career documents designed to pass Applicant Tracking Systems while remaining visually sharp and effortless for recruiters to scan.",
    deliverables: [
      "ATS-friendly resumes",
      "Professional CV formatting",
      "Resume design & hierarchy",
      "LinkedIn profile improvement",
    ],
    tools: ["ATS Structure", "CV Formatting", "Resume Design", "LinkedIn Optimization"],
    idealFor: [
      "Students and graduates applying for internships or technical roles",
      "Professionals refreshing an outdated CV with cleaner formatting",
      "Candidates aligning their resume and LinkedIn profile story",
    ],
    filterId: "resume-design",
    accentTheme: "indigo-emerald",
    iconName: "FileText",
  },
  {
    id: "social-design",
    slug: "social-media-canva-design",
    anchorId: "service-social",
    number: "04",
    tagline: "Visual Branding",
    title: "Social Media & Canva Design",
    shortTitle: "Social & Canva",
    description:
      "Scroll-stopping Instagram posts, multi-slide carousels, branded Canva templates, and promotional social creatives.",
    detailedSummary:
      "Cohesive visual assets tailored for your social presence—structured inside Canva so every post, carousel, and promotional graphic stays on-brand and easy to reuse.",
    deliverables: [
      "Instagram posts",
      "Instagram carousels",
      "Branded Canva templates",
      "Promotional graphics & creatives",
    ],
    tools: ["Canva", "Instagram Posts", "Carousels", "Branded Templates"],
    idealFor: [
      "Creators & brands building a consistent Instagram feed",
      "Teams wanting editable Canva templates they can reuse anytime",
      "Product launches and campaigns needing sharp promotional creatives",
    ],
    filterId: "social-design",
    accentTheme: "purple-sky",
    iconName: "Palette",
  },
];

export function getServiceBySlug(slug: string): FreelanceService | undefined {
  return SERVICES.find((service) => service.slug === slug);
}

export const PORTFOLIO_FILTERS: PortfolioFilterMeta[] = [
  { id: "all", label: "All Work" },
  { id: "web-development", label: "Web Development" },
  { id: "data-analysis", label: "Data Analysis" },
  { id: "social-design", label: "Social Media Design" },
  { id: "resume-design", label: "Resume Design" },
];

export const TECHNICAL_PROJECTS: ProjectItem[] = [
  {
    id: "smart-traffic",
    title: "Smart Traffic Management",
    category: "Computer Vision & Backend API",
    filterId: "web-development",
    description:
      "An intelligent traffic management solution using computer vision for vehicle detection, tracking, congestion estimation and adaptive traffic signal control.",
    technologies: ["Python", "YOLOv8", "DeepSORT", "OpenCV", "FastAPI"],
    visualType: "traffic",
  },
  {
    id: "vessel-anomaly",
    title: "Vessel Anomaly Detection",
    category: "Python Data Analysis & ML",
    filterId: "data-analysis",
    description:
      "A data science project analyzing AIS vessel data through feature engineering, statistical analysis and machine learning techniques to identify unusual vessel behavior.",
    technologies: ["Python", "Pandas", "NumPy", "Matplotlib", "Scikit-learn"],
    visualType: "vessel",
  },
  {
    id: "sightmate-plus",
    title: "SightMate++",
    category: "AI & Computer Vision",
    filterId: "data-analysis",
    description:
      "An AI-powered accessibility assistant designed to identify surrounding objects and provide audio-based assistance using computer vision and speech technologies.",
    technologies: ["Python", "YOLO", "OpenCV", "Speech Recognition"],
    visualType: "sightmate",
  },
  {
    id: "virtual-herbal-garden",
    title: "Virtual Herbal Garden",
    category: "Web Development & 3D",
    filterId: "web-development",
    description:
      "An interactive digital experience showcasing medicinal plants through immersive 3D visualization.",
    technologies: ["JavaScript", "Three.js", "HTML", "CSS"],
    visualType: "herbal",
  },
];

export const CREATIVE_GALLERY_ITEMS: CreativeSampleItem[] = [
  {
    id: "sample-social-designs",
    title: "Social Media Designs & Promotional Creatives",
    categoryLabel: "Social Media Design",
    filterId: "social-design",
    previewKind: "social-post",
    description:
      "Custom Instagram posts, campaign promotional graphics, and on-brand social media visuals designed for clarity and engagement.",
    formats: ["Instagram Posts", "Promotional Graphics", "Branded Templates"],
    serviceSlug: "social-media-canva-design",
    serviceAnchorId: "service-social",
  },
  {
    id: "sample-instagram-carousels",
    title: "Instagram Carousels & Branded Canva Templates",
    categoryLabel: "Instagram Carousels",
    filterId: "social-design",
    previewKind: "carousel",
    description:
      "Multi-slide Instagram carousels and reusable, editable Canva template systems structured for consistent visual storytelling.",
    formats: ["Multi-Slide Carousels", "Editable Canva Kits", "Visual Storytelling"],
    serviceSlug: "social-media-canva-design",
    serviceAnchorId: "service-social",
  },
  {
    id: "sample-resume-cv",
    title: "ATS-Friendly Resumes & CV Formatting Samples",
    categoryLabel: "Resume Design",
    filterId: "resume-design",
    previewKind: "resume",
    description:
      "Clean, ATS-compatible resume layouts, structured CV formatting, and aligned LinkedIn profile positioning built for readability.",
    formats: ["ATS Resume Layout", "Professional CV Design", "LinkedIn Polish"],
    serviceSlug: "resume-cv-writing",
    serviceAnchorId: "service-resume",
  },
];

export const TECH_STACK: TechGroup[] = [
  {
    category: "Web Development",
    subtitle: "Frontend, backend & API integration",
    items: [
      { name: "React.js", role: "Frontend UI" },
      { name: "Next.js", role: "App Router" },
      { name: "Node.js", role: "Backend Runtime" },
      { name: "JavaScript", role: "Core Language" },
      { name: "TypeScript", role: "Type Safety" },
      { name: "Tailwind CSS", role: "Responsive UI" },
      { name: "REST APIs", role: "Integration" },
      { name: "MongoDB / MySQL", role: "Databases" },
    ],
  },
  {
    category: "Python & Data Analysis",
    subtitle: "Cleaning, EDA, stats & visualization",
    items: [
      { name: "Python", role: "Programming" },
      { name: "Pandas", role: "Dataframes" },
      { name: "NumPy", role: "Numerical Analysis" },
      { name: "Matplotlib", role: "Visualization" },
      { name: "Statistical Analysis", role: "Insights" },
      { name: "EDA", role: "Data Exploration" },
    ],
  },
  {
    category: "Resume & LinkedIn",
    subtitle: "Career clarity & ATS formatting",
    items: [
      { name: "ATS Formatting", role: "Screening Ready" },
      { name: "CV Design", role: "Typography & Layout" },
      { name: "LinkedIn Profile", role: "Positioning" },
    ],
  },
  {
    category: "Social Media & Canva",
    subtitle: "Branded visuals & social creatives",
    items: [
      { name: "Canva", role: "Editable Templates" },
      { name: "Instagram Posts", role: "Feed Creatives" },
      { name: "Carousels", role: "Multi-Slide" },
      { name: "Promotional Graphics", role: "Campaign Visuals" },
    ],
  },
];

export const ABOUT_HIGHLIGHTS = [
  {
    title: "Full Stack & Python",
    detail:
      "Hands-on experience across React, Next.js, Node.js, REST APIs, and Python data analysis.",
  },
  {
    title: "Visual & Brand Design",
    detail:
      "Crafting cohesive Canva social media posts, carousels, and clean resume layouts.",
  },
  {
    title: "Analytical Mindset",
    detail:
      "Applying Computer Science & Engineering fundamentals to turn raw data and ideas into clarity.",
  },
  {
    title: "Reliable Freelance Delivery",
    detail:
      "Focused communication, neat structure, and deliverables aligned to your exact goals.",
  },
] as const;

export const WORK_PROCESS: ProcessStep[] = [
  {
    step: "01",
    title: "Discover",
    description:
      "Understand your goals, audience, and requirements across web, data, resume, or design.",
  },
  {
    step: "02",
    title: "Plan",
    description:
      "Outline the architecture, analytical workflow, CV structure, or Canva visual direction.",
  },
  {
    step: "03",
    title: "Build & Refine",
    description:
      "Develop, analyze, format, or design with careful attention to detail and responsiveness.",
  },
  {
    step: "04",
    title: "Deliver",
    description:
      "Provide clean code, actionable insights, ATS-ready documents, or editable Canva assets.",
  },
];

export const TRUST_POINTS: TrustPoint[] = [
  {
    title: "Four focused, well-defined services",
    description:
      "Clear scope across Web Development, Python Data Analysis, Resume & CV Writing, and Social Media & Canva Design.",
    iconName: "Sparkles",
  },
  {
    title: "Clean, structured deliverables",
    description:
      "Modular codebases, readable analysis notebooks, ATS-friendly documents, and reusable Canva templates.",
    iconName: "Code2",
  },
  {
    title: "Clear communication",
    description:
      "Thoughtful questions early on and transparent updates throughout every milestone.",
    iconName: "MessageSquareText",
  },
  {
    title: "Attention to requirements",
    description:
      "Careful focus on responsiveness, accuracy, formatting, and brand consistency before final handoff.",
    iconName: "CheckCircle2",
  },
];
