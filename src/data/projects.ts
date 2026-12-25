export type ProjectCategory = 'AI' | 'Software' | 'Motion'
export type TrackLensId = 'all' | ProjectCategory

export interface TrackLensConfig {
  id: TrackLensId
  code: string
  shortLabel: string
  fullLabel: string
  roleReadout: string
  statusBadge: string
  editorialMuted: string
  editorialHighlight: string
  worksHeading: string
  resumeLabel: string
  resumeTitle: string
  resumeUrl: string
  accentCssVar: string
}

export interface ProjectMetric {
  label: string
  value: string
}

export interface EngineeringProject {
  id: string
  index: string
  clipCode: string
  duration: string
  title: string
  category: ProjectCategory
  tracks: ProjectCategory[]
  categoryLabel: string
  problemSolution: string
  architectureNote: string
  metrics: ProjectMetric[]
  techStack: string[]
  uiDesignedByMe?: boolean
  liveUrl?: string
  githubUrl?: string
  externalLabel?: string
}

export interface CapabilityGroup {
  index: string
  discipline: string
  track: ProjectCategory
  summary: string
  areas: {
    label: string
    items: string[]
  }[]
}

export interface ExperienceItem {
  period: string
  role: string
  organization: string
  location: string
  trackTag: string
  description: string
  highlights: string[]
}

export interface DesignCaseStudy {
  id: string
  index: string
  title: string
  subtitle: string
  year: string
  role: string
  platform: string
  previewImage: string
  previewAlt: string
  summary: string
  deliverables: string[]
  processHighlights: {
    phase: string
    title: string
    detail: string
  }[]
  figmaUrl?: string
  behanceUrl: string
}

export interface KnowledgeBaseEntry {
  id: string
  prompt: string
  keywords: string[]
  matchScore: string
  track: TrackLensId
  answer: string
  relatedProjectId: string
  relatedProjectLabel: string
}

export const PROFILE = {
  name: 'Jana Alkot',
  monogram: 'JA',
  title: 'Software & AI Engineer',
  coordinates: '30.04° N · 31.23° E',
  location: 'Cairo, Egypt',
  availability: 'Available for SWE & AI roles',
  shortBio:
    'I build clean backend systems and applied AI pipelines—and I care just as much about pacing, visual craft, and how the final product feels to use.',
  aboutLead: 'Solid engineering underneath. Thoughtful motion & design on top.',
  aboutParagraphs: [
    'Most of my engineering work lives in backend architecture (.NET 10, Spring Boot, SQL) and applied AI—from PyTorch computer vision benchmarks to RAG-powered knowledge platforms. I like clear boundaries, maintainable code, and APIs that do their job without drama.',
    'Because I also cut films, direct motion graphics, and produce music in FL Studio, I never stop at the JSON response. Timing, hierarchy, and human feel matter on every screen I ship.',
  ],
  email: 'ganaashraf2512006@gmail.com',
  resumeUrl: '/resume.html',
  portraitSrc: '/images/jana-portrait.png',
  socials: {
    github: 'https://github.com/janaalkot',
    linkedin: 'https://www.linkedin.com/in/janaashraf25/',
    behance: 'https://www.behance.net/jinashraf',
    codeforces: 'https://codeforces.com/profile/JanaAlkot',
  },
} as const

export const TRACK_LENSES: Record<TrackLensId, TrackLensConfig> = {
  all: {
    id: 'all',
    code: '00',
    shortLabel: "Director's Cut",
    fullLabel: "00 · Director's Cut",
    roleReadout: 'AI · SOFTWARE · MOTION',
    statusBadge: 'OPEN TO SWE & AI ROLES',
    editorialMuted: 'I engineer resilient AI & backend systems',
    editorialHighlight: ' — and cut stories in motion and sound.',
    worksHeading: 'All Cuts — Systems, AI & Motion.',
    resumeLabel: 'General Resume',
    resumeTitle: 'Jana Alkot — General Resume (All Tracks)',
    resumeUrl: '/resume.html?track=all',
    accentCssVar: '--track-all',
  },
  AI: {
    id: 'AI',
    code: '01',
    shortLabel: 'AI & ML',
    fullLabel: '01 · AI & RAG',
    roleReadout: 'APPLIED AI & RAG ENGINEER',
    statusBadge: 'RAG · PYTORCH · LLM PIPELINES',
    editorialMuted: 'I build grounded RAG pipelines & deep learning models',
    editorialHighlight: ' engineered for measurable real-world accuracy.',
    worksHeading: 'Track 01 — Grounded RAG & Computer Vision.',
    resumeLabel: 'AI Engineer CV',
    resumeTitle: 'Jana Alkot — Entry-Level AI Engineer CV',
    resumeUrl: '/resume.html?track=ai',
    accentCssVar: '--track-ai',
  },
  Software: {
    id: 'Software',
    code: '02',
    shortLabel: 'Software Eng',
    fullLabel: '02 · Software Eng',
    roleReadout: 'BACKEND & FULL-STACK ENGINEER',
    statusBadge: '.NET 10 · SPRING CLOUD · REACT',
    editorialMuted: 'I architect clean microservices, compilers & web apps',
    editorialHighlight: ' with sharp boundaries and zero drama.',
    worksHeading: 'Track 02 — Distributed Systems & Compilers.',
    resumeLabel: 'Software Eng CV',
    resumeTitle: 'Jana Alkot — Software Engineer CV',
    resumeUrl: '/resume.html?track=swe',
    accentCssVar: '--track-swe',
  },
  Motion: {
    id: 'Motion',
    code: '03',
    shortLabel: 'Motion & Film',
    fullLabel: '03 · Motion & Film',
    roleReadout: 'MOTION & SOUND DIRECTOR',
    statusBadge: 'PREMIERE · AFTER EFFECTS · FL STUDIO',
    editorialMuted: 'I direct 3D AI short films, kinetic reels & sound mixes',
    editorialHighlight: ' driven by rhythm, retention, and visual craft.',
    worksHeading: 'Track 03 — Cinema, Reels & Audio Craft.',
    resumeLabel: 'Motion CV',
    resumeTitle: 'Jana Alkot — Video Editor & Motion Designer CV',
    resumeUrl: '/resume.html?track=motion',
    accentCssVar: '--track-motion',
  },
}

export const TRACK_ORDER: TrackLensId[] = ['all', 'AI', 'Software', 'Motion']

export const PROJECTS: EngineeringProject[] = [
  {
    id: 'kbm-platform',
    index: '01',
    clipCode: 'V1-01',
    duration: '00:18',
    title: 'KBM — Knowledge Base & RAG Platform',
    category: 'AI',
    tracks: ['AI', 'Software'],
    categoryLabel: 'AI & Full-Stack · INTRO Tech',
    problemSolution:
      'Teams lose hours digging through scattered PDFs and internal docs. Built during my INTRO Technology internship, KBM pairs a Clean Architecture .NET 10 Web API and React/TypeScript UI with a FastAPI + LangChain + ChromaDB semantic RAG pipeline.',
    architectureNote: 'Clean .NET 10 API · FastAPI + ChromaDB Semantic RAG',
    metrics: [
      { label: 'Backend', value: '.NET 10 + JWT' },
      { label: 'Retrieval', value: 'LangChain + Chroma' },
      { label: 'Frontend', value: 'React + TypeScript' },
    ],
    techStack: ['ASP.NET Core (.NET 10)', 'FastAPI', 'LangChain', 'ChromaDB', 'React', 'TypeScript'],
    uiDesignedByMe: true,
    githubUrl: 'https://github.com/janaalkot/KBM',
  },
  {
    id: 'ai-lms-graduation',
    index: '02',
    clipCode: 'V1-02',
    duration: '00:22',
    title: 'AI-Powered Track-Based LMS — YAT Graduation',
    category: 'AI',
    tracks: ['AI', 'Software'],
    categoryLabel: 'AI · Backend & DevOps Lead',
    problemSolution:
      'Built in partnership with YAT Learning Solutions to deliver personalized EdTech learning tracks. I lead the Backend, DevOps, and AI/RAG engineering tracks across a 5-person team, containerizing services with Docker and CI/CD.',
    architectureNote: 'Track-Based EdTech LMS · RAG Study Workflows & Docker CI/CD',
    metrics: [
      { label: 'Role', value: 'Backend & AI Lead' },
      { label: 'Team', value: '5 Engineers' },
      { label: 'Infra', value: 'Docker + CI/CD' },
    ],
    techStack: ['Python', 'FastAPI', 'RAG', 'LLM APIs', 'Docker', 'SQL', 'CI/CD'],
    githubUrl: 'https://github.com/janaalkot',
  },
  {
    id: 'eventify-microservices',
    index: '03',
    clipCode: 'V2-01',
    duration: '00:16',
    title: 'Eventify — Distributed Microservices Platform',
    category: 'Software',
    tracks: ['Software'],
    categoryLabel: 'Software · Spring Cloud Microservices',
    problemSolution:
      'A monolithic event backend bottlenecks when registrations spike. I decomposed the domain into isolated Spring Boot 3 microservices coordinated via Netflix Eureka discovery, centralized routing, role-based JWT security, and AOP telemetry.',
    architectureNote: 'Spring Cloud · Netflix Eureka Discovery & AOP Logging',
    metrics: [
      { label: 'Discovery', value: 'Netflix Eureka' },
      { label: 'Security', value: 'RBAC + JWT' },
      { label: 'Database', value: 'MySQL + React UI' },
    ],
    techStack: ['Java 17', 'Spring Boot 3.4', 'Spring Cloud', 'Netflix Eureka', 'AOP', 'MySQL', 'React'],
    githubUrl: 'https://github.com/janaalkot/Eventify',
  },
  {
    id: 'retinal-eye-classification',
    index: '04',
    clipCode: 'V1-03',
    duration: '00:14',
    title: 'Retinal Disease Classification — MobileNetV2',
    category: 'AI',
    tracks: ['AI'],
    categoryLabel: 'AI · PyTorch Computer Vision',
    problemSolution:
      'Re-implemented and adapted MobileNetV2 two-stage transfer learning in PyTorch across 4,217 retinal scans (cataract, diabetic retinopathy, glaucoma, normal), benchmarking frozen-backbone + low-LR fine-tuning against a scratch CNN baseline.',
    architectureNote: 'Two-Stage PyTorch Transfer Learning · 4,217 Retinal Scans',
    metrics: [
      { label: 'Dataset', value: '4,217 Scans' },
      { label: 'Classes', value: '4 Conditions' },
      { label: 'Split', value: '70/15/15 (Seed 42)' },
    ],
    techStack: ['Python', 'PyTorch', 'MobileNetV2', 'Transfer Learning', 'Computer Vision'],
    githubUrl: 'https://github.com/Shamss05/MobileNetV2-Transfer-Learning-for-Eye-Disease-Classification',
  },
  {
    id: 'cardio-stacked-ensemble',
    index: '05',
    clipCode: 'V1-04',
    duration: '00:12',
    title: 'Cardiovascular Risk — Stacked Ensemble ML',
    category: 'AI',
    tracks: ['AI'],
    categoryLabel: 'AI · DEPI Data Science Capstone',
    problemSolution:
      'Evaluated 8 classification architectures end-to-end (Random Forest, XGBoost, LightGBM, CatBoost, Stacked Ensembles), selecting an optimized Stacked Ensemble that achieved the strongest clinical precision-recall balance on held-out test data.',
    architectureNote: '8-Model Benchmark · Optimized Stacked Ensemble',
    metrics: [
      { label: 'Precision', value: '84.37%' },
      { label: 'Accuracy', value: '80.10%' },
      { label: 'ROC-AUC', value: '80.10%' },
    ],
    techStack: ['Python', 'Scikit-learn', 'XGBoost', 'LightGBM', 'CatBoost', 'Plotly'],
  },
  {
    id: 'boolean-rule-compiler',
    index: '06',
    clipCode: 'V2-02',
    duration: '00:15',
    title: 'Boolean Rule Compiler & JavaFX AST Visualizer',
    category: 'Software',
    tracks: ['Software'],
    categoryLabel: 'Software · Compilers & Language Tooling',
    problemSolution:
      'Handwrote a lexical scanner and recursive-descent parser in Java from scratch enforcing strict operator precedence and associativity, paired with an interactive JavaFX TreeView to visually inspect parsed Abstract Syntax Trees.',
    architectureNote: 'Handwritten Lexer → Recursive-Descent Parser → AST View',
    metrics: [
      { label: 'Parser', value: 'Recursive Descent' },
      { label: 'AST UI', value: 'JavaFX TreeView' },
      { label: 'Core', value: 'Zero Parser Gen' },
    ],
    techStack: ['Java', 'JavaFX', 'Lexical Analysis', 'Recursive-Descent', 'AST'],
    githubUrl: 'https://github.com/M0hamed-ehab/Boolean-Rule-Language-Compiler',
  },
  {
    id: 'multiverse-ai-short-film',
    index: '07',
    clipCode: 'A1-01',
    duration: '00:20',
    title: 'MULTIVERSE OF MADNESS — 3D AI Short Film',
    category: 'Motion',
    tracks: ['Motion', 'AI'],
    categoryLabel: 'Motion & Generative AI · Short Film',
    problemSolution:
      'Directed and produced an original 3D AI-animated sci-fi comedy short film (CS Edition), combining character/environment consistency sheets in Google Flow and Gemini with Premiere Pro pacing, After Effects VFX, and custom FL Studio sound design.',
    architectureNote: 'Google Flow + Gemini Reference Rig → Premiere & FL Studio Mix',
    metrics: [
      { label: 'Format', value: '3D AI Short Film' },
      { label: 'Visuals', value: 'Flow + Gemini' },
      { label: 'Audio', value: 'FL Studio SFX' },
    ],
    techStack: ['Google Flow', 'Gemini', 'Premiere Pro', 'After Effects', 'FL Studio', 'Storyboarding'],
    uiDesignedByMe: true,
    liveUrl: 'https://www.behance.net/gallery/229755801/Portfolio',
    externalLabel: 'Watch on Behance',
  },
  {
    id: '180daraga-motion-reels',
    index: '08',
    clipCode: 'A1-02',
    duration: '00:13',
    title: '180Daraga & Client Reels — Motion Direction',
    category: 'Motion',
    tracks: ['Motion'],
    categoryLabel: 'Motion · Video Production & Sound',
    problemSolution:
      'Directed video strategy as Head of Video Production & Vice President at 180Daraga alongside freelance client campaigns—delivering high-retention hooks, kinetic typography, DaVinci color grading, and rhythm-locked audio mixes.',
    architectureNote: '24/60 FPS Retention Editing · Kinetic Type & Color Pipeline',
    metrics: [
      { label: 'Leadership', value: 'VP & Video Head' },
      { label: 'Suite', value: 'Pr · Ae · DaVinci' },
      { label: 'Focus', value: 'Retention & Audio' },
    ],
    techStack: ['Premiere Pro', 'After Effects', 'DaVinci Resolve', 'Kinetic Typography', 'Sound Mixing'],
    liveUrl: 'https://www.behance.net/jinashraf',
    externalLabel: 'Behance Archive',
  },
]

export const CAPABILITIES: CapabilityGroup[] = [
  {
    index: '01',
    discipline: 'AI & Data Science',
    track: 'AI',
    summary:
      'Applied LLM retrieval pipelines and deep learning workflows built around reproducible evaluation and clean API integration.',
    areas: [
      {
        label: 'LLMs & RAG',
        items: ['LangChain', 'ChromaDB', 'Gemini API', 'Prompt Engineering', 'Pydantic Outputs'],
      },
      {
        label: 'Deep Learning & ML',
        items: ['PyTorch', 'Transfer Learning (CNNs)', 'XGBoost / LightGBM / CatBoost', 'Scikit-learn'],
      },
      {
        label: 'Data Stack',
        items: ['Python', 'FastAPI', 'Pandas & NumPy', 'Plotly', 'SQL Analytics'],
      },
    ],
  },
  {
    index: '02',
    discipline: 'Software Engineering',
    track: 'Software',
    summary:
      'Layered backend architectures, distributed microservices, and strongly typed React frontends.',
    areas: [
      {
        label: 'Backends & Systems',
        items: ['ASP.NET Core (.NET 10)', 'C#', 'Java 17 / Spring Boot', 'Spring Cloud & Eureka', 'JWT & AOP'],
      },
      {
        label: 'Frontend & CS Core',
        items: ['React 19', 'TypeScript', 'Tailwind CSS', 'Compilers & ASTs', 'ICPC Algorithms (C++)'],
      },
      {
        label: 'Databases & Infra',
        items: ['PostgreSQL', 'MySQL', 'SQL Server', 'Oracle PL/SQL', 'Docker & Git'],
      },
    ],
  },
  {
    index: '03',
    discipline: 'Motion, UI & Sound',
    track: 'Motion',
    summary:
      'Post-production direction, UI/UX systems, and original audio production that give software a pulse.',
    areas: [
      {
        label: 'Video & Motion',
        items: ['Premiere Pro', 'After Effects', 'DaVinci Resolve', 'Kinetic Typography', 'Color Grading'],
      },
      {
        label: 'Generative Media',
        items: ['Google Flow', 'Runway', 'Leonardo.ai', '3D Storyboarding'],
      },
      {
        label: 'UI/UX & Audio',
        items: ['Figma (NTI Track)', 'Framer Motion', 'FL Studio', 'Adobe Audition'],
      },
    ],
  },
]

export const EXPERIENCE: ExperienceItem[] = [
  {
    period: 'Aug – Sep 2026',
    role: 'Software Engineering Intern',
    organization: 'INTRO Technology (Advansys ESC)',
    location: 'Nasr City, Cairo · Hybrid',
    trackTag: 'AI · .NET 10',
    description:
      'Engineered full-stack and semantic retrieval features for the Knowledge Base Management (KBM) platform.',
    highlights: [
      'Built a Python PDF ingestion and RAG microservice using FastAPI, LangChain, and ChromaDB.',
      'Integrated AI endpoints with a Clean Architecture ASP.NET Core (.NET 10) Web API (JWT auth, API versioning) and React/TypeScript frontend.',
    ],
  },
  {
    period: '2024 — 2026',
    role: 'Vice President & Head of Video Production',
    organization: '180Daraga Student Organization',
    location: 'Cairo, Egypt',
    trackTag: 'LEADERSHIP · FILM',
    description:
      'Led the Video Production Committee (2024–2025) before serving as Vice President (2025–2026).',
    highlights: [
      'Directed creative video campaigns, mentored editors, and produced closing-event coverage and motion reels.',
      'Public Speaker at New Stage Conference (Apr 2026).',
    ],
  },
  {
    period: '2025 — 2026',
    role: 'AI & Data Science / UI-UX Trainee',
    organization: 'DEPI (6-Month AI Track) & NTI (UI/UX Track)',
    location: 'Cairo & Giza, Egypt',
    trackTag: 'AI · PRODUCT UI',
    description:
      'Completed intensive national fellowships in Applied Machine Learning (DEPI) and Interface Design (NTI Creativa).',
    highlights: [
      'Shipped the 8-model Cardiovascular Stacked Ensemble capstone and AWS AI & ML Udacity scholarship coursework.',
      'Designed component systems, wireframes, and interactive Figma prototypes grounded in engineering constraints.',
    ],
  },
  {
    period: '2023 — Present',
    role: 'Freelance Video Editor & Data Analyst',
    organization: 'Direct Clients, Khamsat & Curio.Para Studio',
    location: 'Remote',
    trackTag: 'MOTION · DATA',
    description:
      'Delivering short-form motion edits for creators alongside Python exploratory sales analytics.',
    highlights: [
      'Produced high-retention Reels/Shorts combining Premiere Pro, After Effects, FL Studio, and generative AI workflows.',
      'Cleaned and visualized retail datasets in Pandas/NumPy for Curio.Para Studio.',
    ],
  },
  {
    period: '2023 — 2027',
    role: 'B.Sc. in Computer Science & Artificial Intelligence',
    organization: 'Helwan University',
    location: 'Cairo, Egypt · GPA 3.2 / 4.0',
    trackTag: 'CS & ICPC',
    description:
      'Senior-year CS & AI student, ICPC Helwan competitive programming representative, and Graduation Project Backend/AI Lead.',
    highlights: [
      'Leading Backend, DevOps, and RAG tracks for the YAT Learning Solutions AI LMS graduation platform.',
    ],
  },
]

export const KB_QA_ITEMS: KnowledgeBaseEntry[] = [
  {
    id: 'rag',
    prompt: 'RAG & Applied AI experience?',
    keywords: ['rag', 'ai', 'llm', 'langchain', 'chroma', 'pytorch', 'ml', 'gemini', 'vision'],
    matchScore: '0.97',
    track: 'AI',
    answer:
      'Jana built a production PDF ingestion & semantic RAG service (FastAPI, LangChain, ChromaDB) during her INTRO Technology internship, leads the RAG track for her YAT Learning Solutions graduation LMS, and trained PyTorch MobileNetV2 & Stacked Ensemble models.',
    relatedProjectId: 'kbm-platform',
    relatedProjectLabel: 'Inspect KBM RAG Architecture',
  },
  {
    id: 'backend',
    prompt: 'Backend & Microservices stack?',
    keywords: ['backend', 'net', 'csharp', 'java', 'spring', 'microservices', 'eureka', 'sql', 'compiler', 'api'],
    matchScore: '0.95',
    track: 'Software',
    answer:
      'She works across ASP.NET Core (.NET 10, Clean Architecture, JWT, EF Core), Java 17 / Spring Boot 3 Microservices (Netflix Eureka, Spring Security, AOP), FastAPI, and Oracle PL/SQL—plus a handwritten Java recursive-descent compiler.',
    relatedProjectId: 'eventify-microservices',
    relatedProjectLabel: 'Inspect Eventify Microservices',
  },
  {
    id: 'motion',
    prompt: 'Film, Motion & Sound craft?',
    keywords: ['video', 'motion', 'film', 'premiere', 'after effects', 'fl studio', 'sound', 'audio', 'reels', '3d'],
    matchScore: '0.96',
    track: 'Motion',
    answer:
      'Former Head of Video Production & Vice President at 180Daraga, director of the 3D AI-animated short film "Multiverse of Madness (CS Edition)", and music/SFX producer in FL Studio.',
    relatedProjectId: 'multiverse-ai-short-film',
    relatedProjectLabel: 'Inspect 3D AI Short Film',
  },
  {
    id: 'hire',
    prompt: 'Why hire Jana on an engineering team?',
    keywords: ['hire', 'why', 'team', 'summary', 'strength', 'product', 'design', 'icpc'],
    matchScore: '0.99',
    track: 'all',
    answer:
      'Rare overlap of strong CS fundamentals (ICPC representative, compilers, distributed backends), practical AI shipping (RAG + PyTorch), and refined UI/motion instincts so features feel cohesive end-to-end.',
    relatedProjectId: 'ai-lms-graduation',
    relatedProjectLabel: 'Inspect AI LMS Graduation Lead',
  },
]

export const DESIGN_CASE_STUDIES: DesignCaseStudy[] = [
  {
    id: 'kbm-interface-design',
    index: '01',
    title: 'KBM — Knowledge Base Workspace UI',
    subtitle: 'A calm, structured interface for searching and managing internal team docs.',
    year: '2026',
    role: 'UI/UX Designer & Frontend Engineer',
    platform: 'Web Application',
    previewImage: '/images/design/aethel-rag.jpg',
    previewAlt: 'KBM workspace interface preview',
    summary:
      'Designed and implemented the frontend experience for a Knowledge Base Management system, focusing on fast scanning, clear hierarchy, and frictionless document navigation.',
    deliverables: ['UI Design', 'Component System', 'React + Tailwind Implementation'],
    processHighlights: [
      {
        phase: '01 / Structure',
        title: 'Clear Information Hierarchy',
        detail: 'Organized articles, categories, and search states so users find answers in seconds.',
      },
      {
        phase: '02 / Build',
        title: 'Design-to-Code Parity',
        detail: 'Translated the layout directly into reusable React, TypeScript, and Tailwind CSS components.',
      },
    ],
    behanceUrl: 'https://www.behance.net/jinashraf',
  },
]
