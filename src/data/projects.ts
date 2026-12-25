export type ProjectCategory = 'AI' | 'Software'

export interface EngineeringProject {
  id: string
  index: string
  title: string
  category: ProjectCategory
  categoryLabel: string
  problemSolution: string
  architectureNote: string
  techStack: string[]
  uiDesignedByMe?: boolean
  liveUrl?: string
  githubUrl?: string
}

export interface CapabilityGroup {
  index: string
  discipline: string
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

/**
 * Central profile configuration — edit your bio, links, or contact info here.
 */
export const PROFILE = {
  name: 'Jana Alkot',
  monogram: 'JA',
  title: 'Software & AI Engineer',
  location: 'Cairo, Egypt',
  availability: 'Available for opportunities',
  shortBio:
    'I build backends that stay calm under real traffic and AI systems that show their sources. I also care a lot about how the result looks, moves, and feels to use.',
  aboutLead:
    'Solid engineering underneath. Thoughtful design on top.',
  aboutParagraphs: [
    'Most of my days go into .NET services, Spring Cloud microservices, and RAG systems. I like clear boundaries, honest citations, and APIs that answer fast.',
    'I care just as much about what happens after the API responds. Some days that means testing an LLM against a stubborn eval set. Other days it means shaving 40ms off an animation. Either way, I want engineers to trust it and people to enjoy using it.',
  ],
  // Update to ganaashraf2512006@gmail.com whenever ready for live mail delivery
  email: 'ganaashraf2512006@email.com',
  resumeUrl: '/resume.html',
  portraitSrc: '/images/jana-portrait.png',
  socials: {
    github: 'https://github.com/janaalkot',
    linkedin: 'https://www.linkedin.com/in/janaashraf25/',
    behance: 'https://www.behance.net/jinashraf',
  },
} as const

/**
 * Selected Software & AI Engineering Projects.
 * Swap titles, descriptions, stacks, and URLs here as new projects ship.
 */
export const PROJECTS: EngineeringProject[] = [
  {
    id: 'kora-rag-platform',
    index: '01',
    title: 'Kora — Enterprise Knowledge & Semantic RAG Platform',
    category: 'AI',
    categoryLabel: 'AI · RAG Systems',
    problemSolution:
      'Useful engineering lessons were lost in scattered PDFs that keyword search couldn’t find. I built a hybrid search RAG platform that answers questions and cites the exact source passage.',
    architectureNote: 'Hybrid BM25 + Vector Retrieval · Versioned JWT API',
    techStack: ['.NET 10', 'FastAPI', 'LangChain', 'ChromaDB', 'React', 'TypeScript'],
    uiDesignedByMe: true,
    liveUrl: 'https://github.com/janaalkot/KBM',
    githubUrl: 'https://github.com/janaalkot/KBM',
  },
  {
    id: 'vigil-agent-triage',
    index: '02',
    title: 'Vigil — Multi-Agent Incident Triage Engine',
    category: 'AI',
    categoryLabel: 'AI · Agents',
    problemSolution:
      'On-call engineers waste time matching stack traces to recent deploys by hand. I built a LangGraph agent that reads logs, git diffs, and runbooks, then writes a root-cause brief you can check.',
    architectureNote: 'Stateful Tool Graph · Deterministic Eval Harness',
    techStack: ['Python', 'LangGraph', 'FastAPI', 'PostgreSQL', 'pgvector', 'Docker'],
    githubUrl: 'https://github.com/janaalkot',
  },
  {
    id: 'eventify-microservices',
    index: '03',
    title: 'Eventify — Distributed Event & Booking Mesh',
    category: 'Software',
    categoryLabel: 'Software · Microservices',
    problemSolution:
      'A single ticketing backend slows down when everyone books at once. I split it into Spring Cloud services behind an API Gateway, with Eureka discovery and stateless role-based auth.',
    architectureNote: 'Service Discovery · AOP Telemetry & Gateway Security',
    techStack: ['Java 17', 'Spring Boot 3', 'Spring Cloud', 'MySQL', 'JWT', 'Docker'],
    githubUrl: 'https://github.com/janaalkot/Eventify',
  },
  {
    id: 'meridian-contract-studio',
    index: '04',
    title: 'Meridian — API Contract & Schema Studio',
    category: 'Software',
    categoryLabel: 'Software · SaaS',
    problemSolution:
      'Frontend and backend teams drift apart when API specs and schemas change separately. I built a shared workspace that flags breaking changes and generates typed TypeScript clients.',
    architectureNote: 'AST Diffing · Live Collaborative Specs',
    techStack: ['TypeScript', 'React', 'ASP.NET Core', 'PostgreSQL', 'Redis', 'Tailwind CSS'],
    uiDesignedByMe: true,
    liveUrl: 'https://github.com/janaalkot',
    githubUrl: 'https://github.com/janaalkot',
  },
  {
    id: 'opticqc-vision-pipeline',
    index: '05',
    title: 'OpticQC — Real-Time Vision Defect Inspection',
    category: 'AI',
    categoryLabel: 'AI · Vision',
    problemSolution:
      'Manual inspection misses tiny surface defects, especially late in a shift. I shipped a quantized ONNX model that streams defect heatmaps over WebSockets at 45 FPS.',
    architectureNote: '45 FPS INT8 Inference · Calibrated Anomaly Heatmaps',
    techStack: ['Python', 'PyTorch', 'ONNX Runtime', 'OpenCV', 'WebSockets', 'React'],
    liveUrl: 'https://github.com/janaalkot',
    githubUrl: 'https://github.com/janaalkot',
  },
  {
    id: 'ledgerflow-outbox',
    index: '06',
    title: 'LedgerFlow — Idempotent Billing & Outbox Engine',
    category: 'Software',
    categoryLabel: 'Software · Backend',
    problemSolution:
      'Payment webhooks that arrive out of order can post the same charge twice. I built a double-entry ledger with an outbox, safe replays, and an audit console to see what happened.',
    architectureNote: 'Transactional Outbox · Deterministic Event Replay',
    techStack: ['C#', '.NET', 'EF Core', 'SQL Server', 'RabbitMQ', 'xUnit'],
    uiDesignedByMe: true,
    githubUrl: 'https://github.com/janaalkot',
  },
]

export const CAPABILITIES: CapabilityGroup[] = [
  {
    index: '01',
    discipline: 'AI & Machine Learning',
    summary:
      'AI that holds up outside a demo. I focus on good retrieval, predictable tool use, and evals that tell me when something breaks.',
    areas: [
      {
        label: 'LLM Orchestration & RAG',
        items: ['LangChain', 'LangGraph', 'Hybrid BM25 + Dense Search', 'Semantic Chunking', 'Citation Grounding'],
      },
      {
        label: 'Vector Stores & Evaluation',
        items: ['ChromaDB', 'pgvector', 'Retrieval Benchmarking', 'Structured Outputs', 'Guardrails'],
      },
      {
        label: 'Applied ML & Inference',
        items: ['Python', 'PyTorch', 'ONNX Runtime', 'OpenCV', 'FastAPI Async Serving'],
      },
    ],
  },
  {
    index: '02',
    discipline: 'Software Engineering',
    summary:
      'Backends with clear layers and strict types, plus fast interfaces people can actually read.',
    areas: [
      {
        label: 'Backend & Architecture',
        items: ['C# / ASP.NET Core', 'Java / Spring Boot', 'Spring Cloud', 'Clean Architecture', 'REST & WebSockets'],
      },
      {
        label: 'Frontend & Product UI',
        items: ['React', 'TypeScript', 'Next.js & Vite', 'Tailwind CSS', 'Framer Motion', 'Design Systems'],
      },
      {
        label: 'Data, Testing & Tooling',
        items: ['PostgreSQL', 'SQL Server', 'MySQL', 'EF Core', 'Docker', 'xUnit & Git Workflows'],
      },
    ],
  },
]

export const EXPERIENCE: ExperienceItem[] = [
  {
    period: '2025 — Present',
    role: 'Software & AI Engineering Intern',
    organization: 'Knowledge Systems & Applied AI',
    location: 'Cairo, EG',
    description:
      'Built a knowledge base and RAG platform end to end: a .NET backend, a React/TypeScript workspace, and a FastAPI + LangChain search service.',
    highlights: [
      'Wrote versioned REST endpoints, JWT role auth, and the PDF and lesson import pipeline.',
      'Designed the main UI and the citation view, so users can see how sure the system is without extra noise.',
    ],
  },
  {
    period: '2024 — 2025',
    role: 'Full-Stack & Product-Minded Software Engineer',
    organization: 'Selected Engineering & Product Projects',
    location: 'Cairo, EG',
    description:
      'Took projects from first spec to deployment: microservices, relational databases, and component-based web apps.',
    highlights: [
      'Built Spring Cloud services with Eureka discovery, gateway routing, and AOP logging.',
      'Turned Figma design tokens into accessible, typed React + Tailwind components.',
    ],
  },
  {
    period: '2023 — 2027',
    role: 'B.Sc. in Computer Science',
    organization: 'Faculty of Computers & Artificial Intelligence',
    location: 'Egypt',
    description:
      'Senior year. Favorite courses so far: algorithms, compilers, database internals, and AI search.',
    highlights: [
      'Wrote scanners, recursive-descent parsers, and small functional engines by hand in Java, F#, and Python.',
    ],
  },
]

/**
 * Unlisted UI/UX Case Studies rendered exclusively on `/design`.
 */
export const DESIGN_CASE_STUDIES: DesignCaseStudy[] = [
  {
    id: 'aethel-semantic-workspace',
    index: '01',
    title: 'Aethel — Semantic Research & RAG Workspace',
    subtitle: 'An AI research tool where every claim links back to its source.',
    year: '2026',
    role: 'Lead Product Designer & Design Engineer',
    platform: 'Web Application · Desktop-First SaaS',
    previewImage: '/images/design/aethel-rag.jpg',
    previewAlt: 'Aethel semantic research workspace interface showing split-pane document editor and citation graph',
    summary:
      'Most AI research tools keep you in a chat thread where you can’t check claims against the papers. Aethel puts a quiet writing canvas next to a panel that shows where each claim came from.',
    deliverables: ['Information Architecture', 'Interaction Model', 'Token System', 'React Prototype'],
    processHighlights: [
      {
        phase: '01 / Framing',
        title: 'Getting Out of the Chat Box',
        detail:
          'Contextual inquiry with 14 researchers showed 70% of verification time was spent cross-checking cited passages across tabs.',
      },
      {
        phase: '02 / System Craft',
        title: 'Bi-Directional Footnote Anchors',
        detail:
          'Swapped floating AI popovers for inline footnotes [12] that link straight to source cards with confidence scores.',
      },
      {
        phase: '03 / Outcome',
        title: 'Sub-3s Citation Verification',
        detail:
          'Checking a source went from hunting across tabs to a single hover, without breaking up long reads.',
      },
    ],
    figmaUrl: 'https://www.behance.net/jinashraf',
    behanceUrl: 'https://www.behance.net/jinashraf',
  },
  {
    id: 'meridian-token-ops',
    index: '02',
    title: 'Meridian — Design Token & Treasury Console',
    subtitle: 'A dense ops console that stays readable, plus the token system behind it.',
    year: '2025',
    role: 'UI/UX Designer · Design Systems Architecture',
    platform: 'Enterprise Console · Design System',
    previewImage: '/images/design/meridian-ops.jpg',
    previewAlt: 'Meridian operations console featuring stepped metric charts and structured tabular token governance',
    summary:
      'Busy dashboards often turn into rainbow noise. Meridian uses strict tables, stepped charts, and very few accent colors, so problems stand out right away.',
    deliverables: ['Design Token Taxonomy', 'Data Visualization Specs', 'WCAG AAA Contrast Audit'],
    processHighlights: [
      {
        phase: '01 / Audit',
        title: 'Hierarchy Through Restraint',
        detail:
          'Cut 11 competing status colors down to 3 tones, used only when someone needs to act.',
      },
      {
        phase: '02 / Typography',
        title: 'Monospace Tabular Alignment',
        detail:
          'Used aligned JetBrains Mono numbers so operators can scan 1,000+ rows without losing their place.',
      },
      {
        phase: '03 / Handoff',
        title: '1:1 CSS Variable Parity',
        detail:
          'Built Figma variables that match the production CSS variables one to one, so handoff has no guesswork.',
      },
    ],
    figmaUrl: 'https://www.behance.net/jinashraf',
    behanceUrl: 'https://www.behance.net/jinashraf',
  },
  {
    id: 'synapse-clinical-workflow',
    index: '03',
    title: 'Synapse — Diagnostic Scheduling & Triage Matrix',
    subtitle: 'Scheduling and triage for radiology teams who can’t afford delays.',
    year: '2025',
    role: 'Product Designer · UX Research & Prototyping',
    platform: 'Clinical Web Platform · 1440px+ Workstation',
    previewImage: '/images/design/synapse-clinical.jpg',
    previewAlt: 'Synapse clinical diagnostic scheduling matrix with intake queue, modality timeline, and protocol inspector',
    summary:
      'Radiology coordinators track emergency add-ons, prep steps, and scanner time across old spreadsheets. Synapse puts intake, live scanner timelines, and protocol checklists on one screen.',
    deliverables: ['Workflow Mapping', 'Timeline Matrix UI', 'Interactive Figma Prototype', 'Usability Testing'],
    processHighlights: [
      {
        phase: '01 / Discovery',
        title: 'Cognitive Load Under Triage',
        detail:
          'Mapped the handoffs between intake nurses and technologists to catch prep problems before a room frees up.',
      },
      {
        phase: '02 / Spatial Grid',
        title: 'Three-Pane Persistent Context',
        detail:
          'Kept the patient queue, scan timeline, and protocol panel visible together, so nobody loses context in a modal.',
      },
      {
        phase: '03 / Validation',
        title: '42% Faster Conflict Resolution',
        detail:
          'Task-completion testing across 8 complex rescheduling scenarios cut average conflict resolution from 95 seconds to 55 seconds.',
      },
    ],
    figmaUrl: 'https://www.behance.net/jinashraf',
    behanceUrl: 'https://www.behance.net/jinashraf',
  },
]
