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

export const PROFILE = {
  name: 'Jana Alkot',
  monogram: 'JA',
  title: 'Software & AI Engineer',
  location: 'Cairo, Egypt',
  availability: 'Available for opportunities',
  shortBio:
    'I build clean backend systems and applied AI projects—and I care just as much about how the final product looks, moves, and feels to use.',
  aboutLead:
    'Solid engineering underneath. Thoughtful design on top.',
  aboutParagraphs: [
    'Most of my work lives in backend architecture (.NET, Spring Boot, SQL) and applied AI—from deep learning models to RAG-powered learning systems. I like clear boundaries, maintainable code, and APIs that do their job without drama.',
    'Because I also have a background in UI/UX and video editing, I don’t stop at the API response. I care about the layout, the micro-interactions, and whether a real person actually enjoys using what I built.',
  ],
  email: 'ganaashraf2512006@gmail.com',
  resumeUrl: '/resume.html',
  portraitSrc: '/images/jana-portrait.png',
  socials: {
    github: 'https://github.com/janaalkot',
    linkedin: 'https://www.linkedin.com/in/janaashraf25/',
    behance: 'https://www.behance.net/jinashraf',
  },
} as const

export const PROJECTS: EngineeringProject[] = [
  {
    id: 'ai-lms-graduation',
    index: '01',
    title: 'AI-Powered Track-Based LMS (Graduation Project)',
    category: 'AI',
    categoryLabel: 'AI · Full-Stack & DevOps',
    problemSolution:
      'Built in partnership with YAT Learning Solutions to organize structured learning tracks with AI-assisted study tools. I lead the backend, DevOps, and AI/RAG architecture across a 5-engineer team.',
    architectureNote: 'Track-Based LMS · RAG Architecture & CI/CD Pipeline',
    techStack: ['Python', 'RAG', 'Backend APIs', 'Docker', 'PostgreSQL', 'Git'],
    githubUrl: 'https://github.com/janaalkot',
  },
  {
    id: 'kbm-platform',
    index: '02',
    title: 'KBM — Knowledge Base Management System',
    category: 'Software',
    categoryLabel: 'Software · Full-Stack',
    problemSolution:
      'Teams lose time digging through scattered internal docs. I built a full-stack knowledge base with a Clean Architecture .NET backend, versioned JWT APIs, and a fast React/TypeScript workspace.',
    architectureNote: 'Clean Architecture · Versioned JWT API & Typed Frontend',
    techStack: ['ASP.NET Core (.NET 10)', 'C#', 'React', 'TypeScript', 'Tailwind CSS', 'JWT'],
    uiDesignedByMe: true,
    githubUrl: 'https://github.com/janaalkot/KBM',
  },
  {
    id: 'eventify-microservices',
    index: '03',
    title: 'Eventify — Distributed Event Planning Platform',
    category: 'Software',
    categoryLabel: 'Software · Microservices',
    problemSolution:
      'A monolithic event backend gets hard to scale when bookings spike. I split the system into Spring Cloud microservices with Eureka service discovery, Spring Security, and AOP logging.',
    architectureNote: 'Spring Cloud · Netflix Eureka & AOP Telemetry',
    techStack: ['Java 17', 'Spring Boot 3', 'Spring Cloud', 'Spring Security', 'MySQL', 'AOP'],
    githubUrl: 'https://github.com/janaalkot/Eventify',
  },
  {
    id: 'retinal-eye-classification',
    index: '04',
    title: 'Retinal Eye Disease Classification (MobileNetV2)',
    category: 'AI',
    categoryLabel: 'AI · Computer Vision',
    problemSolution:
      'Re-implemented and benchmarked MobileNetV2 transfer learning on 4,217 retinal images across 4 classes (cataract, diabetic retinopathy, glaucoma, normal), comparing it against a scratch CNN and a modified architecture.',
    architectureNote: 'Transfer Learning · 4-Class Medical Image Classification',
    techStack: ['Python', 'Deep Learning', 'MobileNetV2', 'Computer Vision', 'NumPy', 'Pandas'],
    githubUrl: 'https://github.com/Shamss05/MobileNetV2-Transfer-Learning-for-Eye-Disease-Classification',
  },
]

export const CAPABILITIES: CapabilityGroup[] = [
  {
    index: '01',
    discipline: 'AI & Data Science',
    summary:
      'Applied machine learning and LLM workflows focused on clean data, measurable evaluation, and practical integration.',
    areas: [
      {
        label: 'Applied AI & LLMs',
        items: ['RAG Architectures', 'LLM APIs', 'Prompt Engineering', 'Structured Outputs'],
      },
      {
        label: 'Machine Learning & Vision',
        items: ['Python', 'PyTorch / TensorFlow', 'Transfer Learning', 'Scikit-learn', 'Pandas & NumPy'],
      },
      {
        label: 'Data & Analytics',
        items: ['Data Cleaning', 'SQL & PL/SQL Analytics', 'Model Benchmarking'],
      },
    ],
  },
  {
    index: '02',
    discipline: 'Software Engineering',
    summary:
      'Structured backends with clear layers, paired with clean, responsive interfaces.',
    areas: [
      {
        label: 'Backend & Architecture',
        items: ['C# / ASP.NET Core', 'Java / Spring Boot', 'Spring Cloud', 'Clean Architecture', 'REST APIs & JWT'],
      },
      {
        label: 'Frontend & Product UI',
        items: ['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Figma'],
      },
      {
        label: 'Databases & DevOps',
        items: ['Oracle SQL / PL/SQL', 'MySQL', 'SQL Server', 'Docker', 'Git & GitHub'],
      },
    ],
  },
]

export const EXPERIENCE: ExperienceItem[] = [
  {
    period: 'Aug 2026',
    role: 'Software Engineering Intern',
    organization: 'INTRO Technology / Advansys ESC',
    location: 'Nasr City, Cairo',
    description:
      'Worked on a Knowledge Base Management (KBM) web application using React, TypeScript, and Tailwind CSS alongside an ASP.NET Core (.NET 10) Clean Architecture backend.',
    highlights: [
      'Built frontend views and integrated versioned REST APIs with JWT authentication.',
      'Collaborated in a hybrid engineering environment following clean code and modular architecture standards.',
    ],
  },
  {
    period: '2025 — 2026',
    role: 'Data Science & UI/UX Trainee',
    organization: 'DEPI (Data Science) & NTI (UI/UX)',
    location: 'Cairo, Egypt',
    description:
      'Completed a 6-month Digital Egypt Pioneers Initiative (DEPI) Data Science track and a 2-month National Telecommunication Institute (NTI) UI/UX design track.',
    highlights: [
      'Built end-to-end data cleaning, analysis, and machine learning projects.',
      'Designed user flows, wireframes, and interactive prototypes in Figma.',
    ],
  },
  {
    period: '2023 — 2027',
    role: 'B.Sc. in Computer Science & AI',
    organization: 'Helwan University',
    location: 'Cairo, Egypt',
    description:
      'Final-year student focusing on software engineering, databases, and artificial intelligence. Active ICPC / Codeforces contestant.',
    highlights: [
      'Leading Backend, DevOps, and AI tracks for the graduation project in partnership with YAT Learning Solutions.',
    ],
  },
]

/**
 * TODO: Replace these with your real Behance / NTI UI/UX projects before sharing the `/design` link.
 */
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
