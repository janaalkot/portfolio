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
    'CS & AI senior at Helwan University (GPA 3.2). Backends, applied AI, and motion.',
  shortBio:
    'Ex-SWE Intern at INTRO Technology, Helwan CS & AI senior (GPA 3.2), and 180Daraga VP. Pick a track below to filter projects and match the CV.',
  aboutLead: 'Clean backend code. Careful UI and motion on top.',
  aboutParagraphs: [
    'Most weeks I work on .NET 10, Spring Boot, and SQL backends alongside applied AI pipelines in Python and PyTorch. I care about clean module boundaries, predictable APIs, and reproducible numbers.',
    'Away from the terminal, I edit video, direct 3D shorts, and make beats in FL Studio. Cutting video teaches you fast when timing drags, and I bring that eye to every UI I build.',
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
    editorialMuted: 'I build .NET, Spring, and FastAPI backends,',
    editorialHighlight: ' paired with RAG pipelines and clean motion.',
    worksHeading: 'Selected work across AI, backend, and film.',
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
    editorialMuted: 'I build FastAPI RAG pipelines and PyTorch models,',
    editorialHighlight: ' backed by reproducible splits and clear metrics.',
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
    editorialMuted: 'I build .NET 10 and Spring Boot backends,',
    editorialHighlight: ' paired with typed React frontends.',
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
    editorialMuted: 'I direct 3D AI short films and fast-paced reels,',
    editorialHighlight: ' with original sound mixes in FL Studio.',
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
      'Built a Python RAG service (FastAPI, LangChain, ChromaDB) for internal PDF search during my INTRO Technology internship. Wired it into a Clean Architecture .NET 10 API and a React/TypeScript workspace I designed.',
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
      'Leading the backend, Docker CI/CD, and RAG study assistant for a 5-person graduation team with YAT Learning Solutions. Organizes courses into guided study tracks instead of a flat catalog.',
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
      'Split users, events, and bookings into separate Spring Boot 3.4 services so registration spikes stay isolated. Added Netflix Eureka discovery, role-based JWT auth, AOP request logging, and a React UI.',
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
      'Trained a two-stage PyTorch MobileNetV2 pipeline across 4,217 retinal scans (cataract, diabetic retinopathy, glaucoma, normal). Benchmarked it against a scratch CNN on a fixed 70/15/15 split (seed 42).',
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
      'Cleaned clinical screening data and compared 8 ML models (including XGBoost, LightGBM, and CatBoost) for my DEPI capstone. Tuned a Stacked Ensemble that reached 84.37% precision and 80.10% ROC-AUC.',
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
      'Wrote a lexer and recursive-descent parser in plain Java with no parser generator. Enforces boolean and comparison precedence rules, paired with a live JavaFX AST tree viewer.',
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
      'Directed a 3D AI short film using Gemini and Google Flow reference sheets to keep characters consistent across shots. Edited in Premiere Pro, composited in After Effects, and mixed in FL Studio.',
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
      'Directed and edited campaign reels, kinetic typography, color grades, and live closing-event recaps as 180Daraga Video Head, Vice President, and freelance editor.',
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
      'Document RAG pipelines and ML models with clean splits, clear metrics, and fast Python APIs.',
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
      'Clean Architecture backends in .NET and Spring Boot, relational SQL, and typed React UIs.',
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
      'Product UI in Figma, short-form editing and motion graphics, and original sound in FL Studio.',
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
      'Shipped full-stack and AI search features for the Knowledge Base Management (KBM) platform.',
    highlights: [
      'Built the Python PDF ingestion and RAG service with FastAPI, LangChain, and ChromaDB.',
      'Connected it to a Clean Architecture .NET 10 API (JWT, versioned routes) and React/TypeScript UI.',
    ],
  },
  {
    period: '2024 – 2026',
    role: 'Vice President & Head of Video Production',
    organization: '180Daraga Student Organization',
    location: 'Cairo, Egypt',
    trackTag: 'LEADERSHIP · FILM',
    description:
      'Head of Video Production (2024–2025), then Vice President (2025–2026).',
    highlights: [
      'Directed campaign reels, mentored student editors, and cut live closing-event coverage.',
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
      'Intensive applied ML training (DEPI) paired with product UI design (NTI Creativa).',
    highlights: [
      'Built the 8-model Cardiovascular Stacked Ensemble capstone and completed AWS AI & ML Udacity coursework.',
      'Created Figma wireframes, component kits, and clickable prototypes ready for dev handoff.',
    ],
  },
  {
    period: '2023 – Present',
    role: 'Freelance Video Editor & Data Analyst',
    organization: 'Direct Clients, Khamsat & Curio.Para Studio',
    location: 'Remote',
    trackTag: 'MOTION · DATA',
    description:
      'Client video editing alongside freelance Python sales analytics.',
    highlights: [
      'Edited and mixed client Reels and Shorts in Premiere Pro, After Effects, and FL Studio.',
      'Cleaned sales tables and built Pandas/NumPy reports for Curio.Para Studio.',
    ],
  },
  {
    period: '2023 – 2027',
    role: 'B.Sc. in Computer Science & Artificial Intelligence',
    organization: 'Helwan University',
    location: 'Cairo, Egypt · GPA 3.2 / 4.0',
    trackTag: 'CS & ICPC',
    description:
      'Final-year CS & AI student and ICPC Helwan competitive programming representative.',
    highlights: [
      'Leading Backend, Docker CI/CD, and RAG features for our 5-person graduation LMS with YAT Learning Solutions.',
    ],
  },
]

export const KB_QA_ITEMS: KnowledgeBaseEntry[] = [
  {
    id: 'rag',
    prompt: 'RAG & AI projects?',
    keywords: ['rag', 'ai', 'llm', 'langchain', 'chroma', 'pytorch', 'ml', 'gemini', 'vision'],
    track: 'AI',
    answer:
      'Built a FastAPI + LangChain + ChromaDB PDF RAG service at INTRO Technology, leads the RAG assistant for the YAT graduation LMS, and trained PyTorch MobileNetV2 and Stacked Ensemble models.',
    relatedProjectId: 'kbm-platform',
    relatedProjectLabel: 'Open KBM Platform',
  },
  {
    id: 'backend',
    prompt: 'Backend & microservices?',
    keywords: ['backend', 'net', 'csharp', 'java', 'spring', 'microservices', 'eureka', 'sql', 'compiler', 'api'],
    track: 'Software',
    answer:
      'Builds Clean Architecture ASP.NET Core (.NET 10, JWT) APIs, Java 17 / Spring Boot 3 microservices (Eureka, AOP), FastAPI services, SQL/PL-SQL databases, and a handwritten Java parser.',
    relatedProjectId: 'eventify-microservices',
    relatedProjectLabel: 'Open Eventify Microservices',
  },
  {
    id: 'motion',
    prompt: 'Video, motion & sound?',
    keywords: ['video', 'motion', 'film', 'premiere', 'after effects', 'fl studio', 'sound', 'audio', 'reels', '3d'],
    track: 'Motion',
    answer:
      'Led Video Production and served as VP at 180Daraga, directed the 3D AI short film "Multiverse of Madness (CS Edition)", and mixes original audio in FL Studio.',
    relatedProjectId: 'multiverse-ai-short-film',
    relatedProjectLabel: 'Open 3D AI Short Film',
  },
  {
    id: 'hire',
    prompt: 'Quick recruiter summary',
    keywords: ['hire', 'why', 'team', 'summary', 'strength', 'product', 'design', 'icpc'],
    track: 'all',
    answer:
      'Strong CS core (ICPC Helwan, compilers, .NET 10 and Spring Boot backends), hands-on RAG/ML delivery (INTRO Tech, DEPI), and product UI plus motion fluency.',
    relatedProjectId: 'ai-lms-graduation',
    relatedProjectLabel: 'Open Graduation AI LMS',
  },
]

export const DESIGN_CASE_STUDIES: DesignCaseStudy[] = [
  {
    id: 'kbm-interface-design',
    index: '01',
    title: 'KBM: Knowledge Base Workspace UI',
    subtitle: 'A clear, fast workspace for reading, searching, and citing internal team documents.',
    year: '2026',
    role: 'UI/UX Designer & Frontend Engineer',
    platform: 'Web Application',
    previewImage: '/images/design/aethel-rag.jpg',
    previewAlt: 'KBM workspace interface preview showing document editor and semantic citation panel',
    summary:
      'Designed and built the frontend workspace for a document management and RAG search platform. Reading stays clean on the left while cited source chunks sit right beside the active document.',
    deliverables: ['Figma UI System', 'Citation & Search Flows', 'React + TypeScript Build'],
    processHighlights: [
      {
        phase: '01 / Hierarchy',
        title: 'Scannable Reading View',
        detail: 'Readable line lengths and quiet chrome keep long technical docs easy to scan.',
      },
      {
        phase: '02 / Grounding',
        title: 'Side-by-Side Citations',
        detail: 'Retrieved source passages sit next to the draft so teammates can verify answers fast.',
      },
      {
        phase: '03 / Handoff',
        title: 'Built Directly in React',
        detail: 'Turned the Figma tokens straight into typed React and Tailwind components with keyboard search.',
      },
    ],
    behanceUrl: 'https://www.behance.net/jinashraf',
  },
]
