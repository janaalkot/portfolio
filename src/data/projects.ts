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
    'I architect resilient backends and grounded AI pipelines that keep their composure when real traffic hits—paired with a designer’s eye for motion, typography, and software that feels effortless.',
  aboutLead:
    ' Rigorous backend architecture underneath; human-first craft, motion, and storytelling on the surface.',
  aboutParagraphs: [
    'By training, I live deep in Clean Architecture .NET services, Spring Cloud microservices, and retrieval-augmented AI systems—making sure vector pipelines stay grounded in real citations, latency budgets hold firm, and domain boundaries stay clean.',
    'By instinct, I care just as much about what happens after the API responds. Whether I am tuning an LLM evaluation harness or shaving 40ms off an interaction curve, I build software meant to be trusted by engineers and genuinely enjoyed by humans.',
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
      'Static keyword search buried critical engineering lessons across fragmented PDFs and internal docs. Architected a hybrid dense-sparse RAG pipeline with grounded inline citations and Clean Architecture APIs.',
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
      'On-call teams lose crucial recovery minutes correlating noisy stack traces against recent deployments. Built a stateful LangGraph agent pipeline that cross-references logs, git diffs, and runbooks into verifiable root-cause briefs.',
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
      'Monolithic ticketing backends bottleneck under concurrent booking bursts and cross-domain auth rules. Engineered an isolated Spring Cloud microservices architecture with API Gateway routing, Eureka discovery, and stateless RBAC.',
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
      'Frontend and backend teams drift out of sync when OpenAPI specs and database schemas evolve separately. Built a full-stack contract workspace featuring AST breaking-change detection and automated TypeScript client generation.',
    architectureNote: 'Zero-Drift AST Diffing · Real-Time Collaborative Specs',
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
      'Manual visual QA misses micro-surface anomalies while introducing inconsistent human fatigue thresholds. Deployed an INT8-quantized ONNX inference pipeline streaming calibrated anomaly heatmaps over WebSockets at 45 FPS.',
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
      'Out-of-order payment webhooks frequently cause duplicate postings and race conditions in SaaS billing ledgers. Designed a double-entry ledger service with transactional outbox workers, dead-letter replay, and an audit console.',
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
      'Production-minded AI pipelines focused on retrieval accuracy, deterministic tool orchestration, and measurable evaluation rather than brittle prompt demos.',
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
      'Cleanly layered backend systems paired with responsive, high-contrast interfaces engineered for maintainability, strict typing, and low latency.',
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
      'Engineered an end-to-end Knowledge Base Management and semantic RAG platform uniting a Clean Architecture .NET backend, React/TypeScript workspace, and FastAPI + LangChain vector service.',
    highlights: [
      'Implemented versioned REST endpoints, JWT role authorization, and structured PDF/lesson ingestion.',
      'Designed the operator UI and citation UX to surface source confidence without visual clutter.',
    ],
  },
  {
    period: '2024 — 2025',
    role: 'Full-Stack & Product-Minded Software Engineer',
    organization: 'Selected Engineering & Product Projects',
    location: 'Cairo, EG',
    description:
      'Architected distributed backend microservices, relational data platforms, and component-driven web interfaces from initial system specification through deployment.',
    highlights: [
      'Built Spring Cloud microservices with Eureka service discovery, API Gateway routing, and AOP observability.',
      'Bridged Figma design tokens directly into accessible, strictly typed React + Tailwind component libraries.',
    ],
  },
  {
    period: '2023 — 2027',
    role: 'B.Sc. in Computer Science',
    organization: 'Faculty of Computers & Artificial Intelligence',
    location: 'Egypt',
    description:
      'Senior-year undergraduate grounding applied engineering in algorithms, data structures, compiler construction, database internals, and evolutionary/AI search.',
    highlights: [
      'Built handwritten lexical scanners, recursive-descent parsers, and functional domain engines in Java, F#, and Python.',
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
    subtitle: 'Designing trust and verifiable provenance for AI-assisted technical synthesis.',
    year: '2026',
    role: 'Lead Product Designer & Design Engineer',
    platform: 'Web Application · Desktop-First SaaS',
    previewImage: '/images/design/aethel-rag.jpg',
    previewAlt: 'Aethel semantic research workspace interface showing split-pane document editor and citation graph',
    summary:
      'Most AI research tools trap users in linear chat threads where claims cannot be audited against primary literature. Aethel reframes RAG around a calm manuscript canvas paired with a live semantic provenance inspector.',
    deliverables: ['Information Architecture', 'Interaction Model', 'Token System', 'React Prototype'],
    processHighlights: [
      {
        phase: '01 / Framing',
        title: 'Eliminating Chat Fatigue',
        detail:
          'Contextual inquiry with 14 researchers showed 70% of verification time was spent cross-checking cited passages across tabs.',
      },
      {
        phase: '02 / System Craft',
        title: 'Bi-Directional Footnote Anchors',
        detail:
          'Replaced floating AI popovers with inline editorial reference markers [12] synchronized directly to confidence-scored source cards.',
      },
      {
        phase: '03 / Outcome',
        title: 'Sub-3s Citation Verification',
        detail:
          'Reduced source-audit friction from multi-tab searches to a single hover/focus state while preserving long-form reading calm.',
      },
    ],
    figmaUrl: 'https://www.behance.net/jinashraf',
    behanceUrl: 'https://www.behance.net/jinashraf',
  },
  {
    id: 'meridian-token-ops',
    index: '02',
    title: 'Meridian — Design Token & Treasury Console',
    subtitle: 'Swiss typographic precision for high-density operational telemetry and multi-brand governance.',
    year: '2025',
    role: 'UI/UX Designer · Design Systems Architecture',
    platform: 'Enterprise Console · Design System',
    previewImage: '/images/design/meridian-ops.jpg',
    previewAlt: 'Meridian operations console featuring stepped metric charts and structured tabular token governance',
    summary:
      'High-density operational dashboards often collapse into rainbow chart visual noise. Meridian applies strict Swiss tabular hierarchy, stepped time-series geometry, and restrained semantic accents so anomalies stand out immediately.',
    deliverables: ['Design Token Taxonomy', 'Data Visualization Specs', 'WCAG AAA Contrast Audit'],
    processHighlights: [
      {
        phase: '01 / Audit',
        title: 'Hierarchy Through Restraint',
        detail:
          'Stripped 11 competing status colors down to a disciplined 3-tier tonal scale reserved exclusively for actionable state shifts.',
      },
      {
        phase: '02 / Typography',
        title: 'Monospace Tabular Alignment',
        detail:
          'Paired tight editorial headings with aligned JetBrains Mono figures so operators scan 1,000+ rows without horizontal eye drift.',
      },
      {
        phase: '03 / Handoff',
        title: '1:1 CSS Variable Parity',
        detail:
          'Authored semantic Figma variable collections mirroring production CSS custom properties for zero-ambiguity engineering handoff.',
      },
    ],
    figmaUrl: 'https://www.behance.net/jinashraf',
    behanceUrl: 'https://www.behance.net/jinashraf',
  },
  {
    id: 'synapse-clinical-workflow',
    index: '03',
    title: 'Synapse — Diagnostic Scheduling & Triage Matrix',
    subtitle: 'Zero-clutter multi-modality clinical coordination built for time-critical radiology teams.',
    year: '2025',
    role: 'Product Designer · UX Research & Prototyping',
    platform: 'Clinical Web Platform · 1440px+ Workstation',
    previewImage: '/images/design/synapse-clinical.jpg',
    previewAlt: 'Synapse clinical diagnostic scheduling matrix with intake queue, modality timeline, and protocol inspector',
    summary:
      'Radiology coordinators juggle emergency add-ons, prep protocols, and scanner occupancy across legacy spreadsheets. Synapse unifies intake triage, live modality timelines, and step-by-step protocol checklists on a single non-scrolling viewport.',
    deliverables: ['Workflow Mapping', 'Timeline Matrix UI', 'Interactive Figma Prototype', 'Usability Testing'],
    processHighlights: [
      {
        phase: '01 / Discovery',
        title: 'Cognitive Load Under Triage',
        detail:
          'Mapped handoff bottlenecks between intake nurses and scan technologists to surface prep blockers before room turnover.',
      },
      {
        phase: '02 / Spatial Grid',
        title: 'Three-Pane Persistent Context',
        detail:
          'Anchored patient queue, live temporal scan lanes, and active protocol inspector simultaneously—eliminating modal context loss.',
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
