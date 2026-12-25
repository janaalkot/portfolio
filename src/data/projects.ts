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
  subtitle: string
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
  availability: 'Open to SWE & AI roles',
  railBio:
    'Final-year CS & AI student at Helwan University. I build .NET and Spring Boot backends, RAG services, and short films.',
  shortBio:
    'Previously a Software Engineering Intern at INTRO Technology and Vice President at 180Daraga. Pick a track below to filter my projects and open the matching CV.',
  aboutLead: 'Clean backend code. Careful UI and motion on top.',
  aboutParagraphs: [
    'Most of my week goes into backend work (.NET 10, Spring Boot, SQL) and practical AI projects like PDF search pipelines and PyTorch image classifiers. I care about clear module boundaries, predictable APIs, and evaluation numbers you can actually reproduce.',
    'Away from the terminal, I cut video, direct 3D shorts, and produce beats in FL Studio. Editing video teaches you fast when a cut drags by three frames, and I bring that same eye for timing and layout to every frontend I build.',
  ],
  ethosLine: 'Make it work reliably first. Then make it feel good to use.',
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
    editorialMuted: 'I build backend APIs and practical AI pipelines,',
    editorialHighlight: ' and I care just as much about how the screen moves and feels.',
    worksHeading: 'All projects across AI, backend, and film.',
    resumeLabel: 'General Resume',
    resumeTitle: 'Jana Alkot | General Resume',
    resumeUrl: '/resume.html?track=all',
  },
  AI: {
    id: 'AI',
    code: '01',
    shortLabel: 'AI & ML',
    fullLabel: '01 · AI & ML',
    roleReadout: 'APPLIED AI & RAG ENGINEER',
    statusBadge: 'RAG · PYTORCH · FASTAPI',
    editorialMuted: 'I build document RAG services and train vision and tabular models,',
    editorialHighlight: ' backed by reproducible splits and clean Python APIs.',
    worksHeading: 'RAG pipelines, computer vision, and ML benchmarks.',
    resumeLabel: 'AI Engineer CV',
    resumeTitle: 'Jana Alkot | AI Engineer CV',
    resumeUrl: '/resume.html?track=ai',
  },
  Software: {
    id: 'Software',
    code: '02',
    shortLabel: 'Software Eng',
    fullLabel: '02 · Software Eng',
    roleReadout: 'BACKEND & FULL-STACK ENGINEER',
    statusBadge: '.NET 10 · SPRING CLOUD · REACT',
    editorialMuted: 'I write structured backends in .NET 10 and Spring Boot,',
    editorialHighlight: ' paired with typed React frontends that stay easy to maintain.',
    worksHeading: 'Backend architectures, microservices, and compilers.',
    resumeLabel: 'Software Eng CV',
    resumeTitle: 'Jana Alkot | Software Engineer CV',
    resumeUrl: '/resume.html?track=swe',
  },
  Motion: {
    id: 'Motion',
    code: '03',
    shortLabel: 'Motion & Film',
    fullLabel: '03 · Motion & Film',
    roleReadout: 'MOTION & SOUND DIRECTOR',
    statusBadge: 'PREMIERE · AFTER EFFECTS · FL STUDIO',
    editorialMuted: 'I direct 3D AI short films, cut fast-paced reels,',
    editorialHighlight: ' and mix original sound in FL Studio.',
    worksHeading: 'Short films, motion reels, and sound design.',
    resumeLabel: 'Motion CV',
    resumeTitle: 'Jana Alkot | Video & Motion CV',
    resumeUrl: '/resume.html?track=motion',
  },
}

export const TRACK_ORDER: TrackLensId[] = ['all', 'AI', 'Software', 'Motion']

export const PROJECTS: EngineeringProject[] = [
  {
    id: 'kbm-platform',
    index: '01',
    clipCode: 'V1-01',
    duration: '00:18',
    title: 'KBM Platform',
    subtitle: 'Knowledge Base & PDF RAG Search',
    category: 'AI',
    tracks: ['AI', 'Software'],
    categoryLabel: 'AI & Full-Stack · INTRO Tech',
    problemSolution:
      'Internal teams waste hours hunting through long PDFs and scattered wiki pages. During my internship at INTRO Technology, I built a Python RAG service (FastAPI, LangChain, ChromaDB) that chunks documents and answers questions, wired into a Clean Architecture .NET 10 API and a React/TypeScript workspace I designed.',
    architectureNote: 'Clean .NET 10 API + FastAPI & ChromaDB Vector Search',
    metrics: [
      { label: 'Core API', value: '.NET 10 + JWT' },
      { label: 'Search', value: 'LangChain + Chroma' },
      { label: 'UI', value: 'React + TypeScript' },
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
    title: 'Track-Based AI LMS',
    subtitle: 'Graduation Project with YAT Learning Solutions',
    category: 'AI',
    tracks: ['AI', 'Software'],
    categoryLabel: 'AI · Backend & DevOps Lead',
    problemSolution:
      'Most learning platforms dump courses in a flat list without helping students figure out what to study next. Working with YAT Learning Solutions, I lead the backend, Docker setup, and RAG study assistant across our 5-person engineering team.',
    architectureNote: 'FastAPI Services · RAG Study Assistant & Docker CI/CD',
    metrics: [
      { label: 'Role', value: 'Backend & AI Lead' },
      { label: 'Team', value: '5 Engineers' },
      { label: 'Deploy', value: 'Docker + CI/CD' },
    ],
    techStack: ['Python', 'FastAPI', 'RAG', 'LLM APIs', 'Docker', 'PostgreSQL', 'CI/CD'],
    githubUrl: 'https://github.com/janaalkot',
  },
  {
    id: 'eventify-microservices',
    index: '03',
    clipCode: 'V2-01',
    duration: '00:16',
    title: 'Eventify',
    subtitle: 'Distributed Event & Booking Microservices',
    category: 'Software',
    tracks: ['Software'],
    categoryLabel: 'Software · Spring Cloud',
    problemSolution:
      'When ticket registrations spike, a single monolithic app becomes a bottleneck and a single point of failure. I split users, events, and bookings into separate Spring Boot 3 services using Netflix Eureka for discovery, role-based JWT auth, and AOP request logging.',
    architectureNote: 'Spring Cloud · Netflix Eureka Discovery & AOP Logging',
    metrics: [
      { label: 'Registry', value: 'Netflix Eureka' },
      { label: 'Auth', value: 'RBAC + JWT' },
      { label: 'Storage', value: 'MySQL + React UI' },
    ],
    techStack: ['Java 17', 'Spring Boot 3.4', 'Spring Cloud', 'Netflix Eureka', 'AOP', 'MySQL', 'React'],
    githubUrl: 'https://github.com/janaalkot/Eventify',
  },
  {
    id: 'retinal-eye-classification',
    index: '04',
    clipCode: 'V1-03',
    duration: '00:14',
    title: 'Retinal Disease Classifier',
    subtitle: 'PyTorch MobileNetV2 Transfer Learning',
    category: 'AI',
    tracks: ['AI'],
    categoryLabel: 'AI · Computer Vision',
    problemSolution:
      'Training a medical image classifier from scratch on a few thousand scans easily overfits. I implemented a two-stage MobileNetV2 pipeline in PyTorch across 4,217 retinal scans (cataract, diabetic retinopathy, glaucoma, normal) and benchmarked it against a scratch CNN on a fixed 70/15/15 split.',
    architectureNote: 'Frozen Backbone + Low-LR Fine-Tuning on 4,217 Scans',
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
    title: 'Cardiovascular Risk Model',
    subtitle: '8-Model Benchmark & Stacked Ensemble',
    category: 'AI',
    tracks: ['AI'],
    categoryLabel: 'AI · DEPI Capstone',
    problemSolution:
      'In clinical screening, false alarms and missed cases carry different costs, so raw accuracy alone is misleading. For my DEPI capstone, I cleaned the clinical dataset, compared 8 classifiers (including XGBoost, LightGBM, and CatBoost), and tuned a Stacked Ensemble that reached 84.37% precision and 80.10% ROC-AUC.',
    architectureNote: 'EDA & Feature Cleaning → 8-Model Benchmark → Stacked Ensemble',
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
    title: 'Boolean Rule Compiler',
    subtitle: 'Handwritten Java Parser & AST Viewer',
    category: 'Software',
    tracks: ['Software'],
    categoryLabel: 'Software · Compilers',
    problemSolution:
      'Parser generators hide how tokenization and precedence actually work under the hood. We wrote a lexer and recursive-descent parser in plain Java that enforces boolean and comparison precedence rules, then built a JavaFX tree viewer to inspect the generated AST live.',
    architectureNote: 'Handwritten Lexer → Recursive-Descent Parser → JavaFX AST',
    metrics: [
      { label: 'Parser', value: 'Recursive Descent' },
      { label: 'Inspector', value: 'JavaFX TreeView' },
      { label: 'Dependencies', value: 'Zero Parser Gen' },
    ],
    techStack: ['Java', 'JavaFX', 'Lexical Analysis', 'Recursive-Descent', 'AST'],
    githubUrl: 'https://github.com/M0hamed-ehab/Boolean-Rule-Language-Compiler',
  },
  {
    id: 'multiverse-ai-short-film',
    index: '07',
    clipCode: 'A1-01',
    duration: '00:20',
    title: 'Multiverse of Madness (CS Edition)',
    subtitle: '3D AI-Animated Student Short Film',
    category: 'Motion',
    tracks: ['Motion', 'AI'],
    categoryLabel: 'Motion & Gen-AI · Short Film',
    problemSolution:
      'Generative video tools usually lose character consistency from shot to shot. I built character and environment reference sheets with Gemini and Google Flow to keep shots consistent, then cut the scenes in Premiere Pro, composited effects in After Effects, and mixed the audio in FL Studio.',
    architectureNote: 'Reference Sheets (Flow + Gemini) → Premiere Cut & FL Studio Mix',
    metrics: [
      { label: 'Format', value: '3D AI Short Film' },
      { label: 'Generation', value: 'Flow + Gemini' },
      { label: 'Sound', value: 'FL Studio Mix' },
    ],
    techStack: ['Google Flow', 'Gemini', 'Premiere Pro', 'After Effects', 'FL Studio'],
    uiDesignedByMe: true,
    liveUrl: 'https://www.behance.net/gallery/229755801/Portfolio',
    externalLabel: 'Watch on Behance',
  },
  {
    id: '180daraga-motion-reels',
    index: '08',
    clipCode: 'A1-02',
    duration: '00:13',
    title: '180Daraga & Client Reels',
    subtitle: 'Short-Form Editing, Kinetic Type & Event Coverage',
    category: 'Motion',
    tracks: ['Motion'],
    categoryLabel: 'Motion · Video & Sound',
    problemSolution:
      'Short-form video lives or dies in the first two seconds. As Head of Video Production (and later Vice President) at 180Daraga and for freelance clients, I directed and edited campaign reels, kinetic typography, color grades, and live closing-event recaps.',
    architectureNote: 'Tight Hook Pacing · Kinetic Type, DaVinci Color & Sound Mix',
    metrics: [
      { label: 'Role', value: 'VP & Video Head' },
      { label: 'Tools', value: 'Pr · Ae · DaVinci' },
      { label: 'Focus', value: 'Pacing & Audio' },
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
      'Document retrieval pipelines and ML models built with clean data splits, clear metrics, and fast Python endpoints.',
    areas: [
      {
        label: 'LLMs & Retrieval',
        items: ['LangChain', 'ChromaDB', 'Gemini API', 'Prompt Design', 'Pydantic Schemas'],
      },
      {
        label: 'Deep Learning & ML',
        items: ['PyTorch', 'Transfer Learning (CNNs)', 'XGBoost / LightGBM / CatBoost', 'Scikit-learn'],
      },
      {
        label: 'Data & APIs',
        items: ['Python', 'FastAPI', 'Pandas & NumPy', 'Plotly', 'SQL Analytics'],
      },
    ],
  },
  {
    index: '02',
    discipline: 'Software Engineering',
    track: 'Software',
    summary:
      'Layered backends in .NET and Spring Boot, relational databases, and typed React frontends.',
    areas: [
      {
        label: 'Backends',
        items: ['ASP.NET Core (.NET 10)', 'C#', 'Java 17 / Spring Boot', 'Spring Cloud & Eureka', 'JWT & AOP'],
      },
      {
        label: 'Frontend & CS Core',
        items: ['React 19', 'TypeScript', 'Tailwind CSS', 'Compilers & ASTs', 'Algorithms (C++)'],
      },
      {
        label: 'Databases & Ops',
        items: ['PostgreSQL', 'MySQL', 'SQL Server', 'Oracle PL/SQL', 'Docker & Git'],
      },
    ],
  },
  {
    index: '03',
    discipline: 'Motion, UI & Audio',
    track: 'Motion',
    summary:
      'Interface design in Figma, fast-paced video editing, and custom sound design in FL Studio.',
    areas: [
      {
        label: 'Editing & Motion',
        items: ['Premiere Pro', 'After Effects', 'DaVinci Resolve', 'Kinetic Type', 'Color Grading'],
      },
      {
        label: 'AI Media Tools',
        items: ['Google Flow', 'Runway', 'Leonardo.ai', '3D Storyboarding'],
      },
      {
        label: 'UI & Sound',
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
      'Built full-stack features and PDF search endpoints for the Knowledge Base Management (KBM) platform.',
    highlights: [
      'Wrote the Python PDF ingestion and RAG service using FastAPI, LangChain, and ChromaDB.',
      'Connected the AI service to a Clean Architecture .NET 10 Web API (JWT auth, versioned routes) and a React/TypeScript frontend.',
    ],
  },
  {
    period: '2024 – 2026',
    role: 'Vice President & Head of Video Production',
    organization: '180Daraga Student Organization',
    location: 'Cairo, Egypt',
    trackTag: 'LEADERSHIP · FILM',
    description:
      'Led the Video Production Committee (2024–2025) and served as Vice President (2025–2026).',
    highlights: [
      'Directed campaign videos, mentored student editors, and cut live closing-event coverage.',
      'Spoke on stage at New Stage Conference (Apr 2026).',
    ],
  },
  {
    period: '2025 – 2026',
    role: 'AI & Data Science / UI-UX Trainee',
    organization: 'DEPI (6-Month AI Track) & NTI (2-Month UI/UX)',
    location: 'Cairo & Giza, Egypt',
    trackTag: 'AI · UI/UX',
    description:
      'Completed intensive fellowships in applied machine learning (DEPI) and product UI design (NTI Creativa).',
    highlights: [
      'Built the 8-model Cardiovascular Stacked Ensemble capstone and completed AWS AI & ML Udacity coursework.',
      'Designed wireframes, component libraries, and clickable Figma prototypes ready for developer handoff.',
    ],
  },
  {
    period: '2023 – Present',
    role: 'Freelance Video Editor & Data Analyst',
    organization: 'Direct Clients, Khamsat & Curio.Para Studio',
    location: 'Remote',
    trackTag: 'MOTION · DATA',
    description:
      'Editing short-form social reels for clients alongside Python sales data analysis.',
    highlights: [
      'Cut and mixed client Reels and Shorts using Premiere Pro, After Effects, FL Studio, and AI video tools.',
      'Cleaned sales tables and built Python (Pandas, NumPy) reports for Curio.Para Studio.',
    ],
  },
  {
    period: '2023 – 2027',
    role: 'B.Sc. in Computer Science & Artificial Intelligence',
    organization: 'Helwan University',
    location: 'Cairo, Egypt · GPA 3.2 / 4.0',
    trackTag: 'CS & ICPC',
    description:
      'Senior CS & AI student, ICPC Helwan competitive programming representative, and Graduation Project Backend/AI Lead.',
    highlights: [
      'Leading Backend, Docker CI/CD, and RAG features for our graduation LMS with YAT Learning Solutions.',
    ],
  },
]

export const KB_QA_ITEMS: KnowledgeBaseEntry[] = [
  {
    id: 'rag',
    prompt: 'RAG & AI projects?',
    keywords: ['rag', 'ai', 'llm', 'langchain', 'chroma', 'pytorch', 'ml', 'gemini', 'vision'],
    matchScore: '0.97',
    track: 'AI',
    answer:
      'Jana built a FastAPI + LangChain + ChromaDB PDF search service during her INTRO Technology internship, leads the RAG assistant for her YAT Learning Solutions graduation LMS, and trained PyTorch MobileNetV2 and Stacked Ensemble models.',
    relatedProjectId: 'kbm-platform',
    relatedProjectLabel: 'Open KBM Platform',
  },
  {
    id: 'backend',
    prompt: 'Backend & microservices?',
    keywords: ['backend', 'net', 'csharp', 'java', 'spring', 'microservices', 'eureka', 'sql', 'compiler', 'api'],
    matchScore: '0.95',
    track: 'Software',
    answer:
      'She builds backends in ASP.NET Core (.NET 10, Clean Architecture, JWT), Java 17 / Spring Boot 3 (Netflix Eureka microservices, Spring Security, AOP), and FastAPI, plus SQL/PL-SQL databases and a handwritten Java parser.',
    relatedProjectId: 'eventify-microservices',
    relatedProjectLabel: 'Open Eventify Microservices',
  },
  {
    id: 'motion',
    prompt: 'Video, motion & sound?',
    keywords: ['video', 'motion', 'film', 'premiere', 'after effects', 'fl studio', 'sound', 'audio', 'reels', '3d'],
    matchScore: '0.96',
    track: 'Motion',
    answer:
      'She led Video Production and served as Vice President at 180Daraga, directed the 3D AI short film "Multiverse of Madness (CS Edition)", and produces custom audio and mixes in FL Studio.',
    relatedProjectId: 'multiverse-ai-short-film',
    relatedProjectLabel: 'Open 3D AI Short Film',
  },
  {
    id: 'hire',
    prompt: 'What makes Jana stand out?',
    keywords: ['hire', 'why', 'team', 'summary', 'strength', 'product', 'design', 'icpc'],
    matchScore: '0.99',
    track: 'all',
    answer:
      'She combines strong CS fundamentals (ICPC representative, compilers, .NET and Spring backends) with practical RAG/ML experience and a sharp eye for UI layout and motion timing.',
    relatedProjectId: 'ai-lms-graduation',
    relatedProjectLabel: 'Open Graduation AI LMS',
  },
]

export const DESIGN_CASE_STUDIES: DesignCaseStudy[] = [
  {
    id: 'kbm-interface-design',
    index: '01',
    title: 'KBM — Knowledge Base Workspace UI',
    subtitle: 'A clear, fast workspace for reading, searching, and citing internal team documents.',
    year: '2026',
    role: 'UI/UX Designer & Frontend Engineer',
    platform: 'Web Application',
    previewImage: '/images/design/aethel-rag.jpg',
    previewAlt: 'KBM workspace interface preview showing document editor and semantic citation panel',
    summary:
      'Designed and coded the frontend workspace for a document management and RAG search platform. The layout keeps reading comfortable on the left while surfacing cited source passages and confidence scores right next to the text.',
    deliverables: ['Figma UI System', 'Citation & Search Flows', 'React + TypeScript Build'],
    processHighlights: [
      {
        phase: '01 / Hierarchy',
        title: 'Scannable Reading View',
        detail: 'Kept line lengths readable and muted secondary chrome so long technical docs are easy on the eyes.',
      },
      {
        phase: '02 / Grounding',
        title: 'Side-by-Side Citations',
        detail: 'Placed retrieved source chunks and match scores beside the active draft so users can verify answers fast.',
      },
      {
        phase: '03 / Handoff',
        title: 'Built Directly in React',
        detail: 'Translated the Figma tokens straight into typed React and Tailwind components with keyboard search.',
      },
    ],
    behanceUrl: 'https://www.behance.net/jinashraf',
  },
]
