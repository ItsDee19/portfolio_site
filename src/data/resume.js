/**
 * Single source of truth for all site content.
 * Everything here is extracted directly from Deepak Sahu's resume —
 * sections import from this file instead of hard-coding copy.
 */

export const profile = {
  name: 'Deepak Sahu',
  firstName: 'Deepak',
  initials: 'DS',
  role: 'Associate Software Developer',
  company: 'Blue Yonder',
  location: 'Hyderabad, India',
  email: 'academicsdeepak@gmail.com',
  github: 'https://github.com/ItsDee19',
  githubHandle: 'ItsDee19',
  linkedin: 'https://www.linkedin.com/in/deepak-sahu-9ab150214',
  // Roles cycled by the hero typewriter
  taglines: [
    'Backend & Microservices Engineer',
    'Java + Spring Boot Developer',
    'Full-Stack Web Developer',
    'Docker & Kubernetes Practitioner',
  ],
  summary:
    'Software developer with production experience building Java and Spring Boot microservices, managing container infrastructure with Docker and Kubernetes, and developing full-stack web applications. Comfortable owning backend services end-to-end and shipping in agile, cross-functional teams.',
}

/* Quick, factual numbers pulled from the resume — used in About highlights. */
export const highlights = [
  { value: '12', label: 'production services upgraded Java 21 → 25, zero incidents' },
  { value: 'days → min', label: 'vendor onboarding time after shipping the BotVendor APIs' },
  { value: '~10%', label: 'throughput gain on critical data paths during the internship' },
  { value: '100+', label: 'AI-generated marketing campaigns managed through Avlys AI' },
]

export const funFacts = [
  'Owns backend services end-to-end — design, contracts, tests, deploy',
  'Joined on-call rotations with full-time engineers while still an intern',
  'Ships through staged regression + integration suites, not hope',
  'Equally at home in a Dockerfile and a React component',
]

export const skills = [
  {
    category: 'Languages',
    items: ['Java', 'JavaScript', 'TypeScript', 'SQL', 'C++'],
  },
  {
    category: 'Frameworks',
    items: ['Spring Boot', 'React.js', 'Node.js', 'Express', 'Next.js'],
  },
  {
    category: 'Infrastructure',
    items: ['Docker', 'Kubernetes', 'Git', 'GitHub', 'CI/CD Pipelines'],
  },
  {
    category: 'Databases',
    items: ['PostgreSQL', 'MySQL', 'MongoDB', 'Firebase'],
  },
  {
    category: 'Testing',
    items: ['JUnit', 'Integration Testing', 'Regression Testing'],
  },
  {
    category: 'Core',
    items: ['REST API Design', 'Microservices', 'LLM Integration (OpenAI / provider APIs)'],
  },
]

export const experience = [
  {
    title: 'Associate Software Developer',
    company: 'Blue Yonder',
    period: 'Jul 2025 — Present',
    location: 'Hyderabad, India',
    current: true,
    bullets: [
      'Drove the Java 21 → Java 25 upgrade across all 12 backend services in the Warehouse Execution Systems platform, serving live production customers — dependency updates, API compatibility fixes, staged regression and integration suites — shipped on schedule with no production incidents or downtime.',
      'Migrated Dockerfiles and base container images across all 12 backend services during a runtime upgrade; standardised build configurations, fixed broken image layers, and validated builds so CI/CD pipelines stayed green across regional Kubernetes clusters.',
      'Created the BotVendor API set for the Warehouse Service, replacing a manual script-based process for registering automated vendors — bulk create, update and delete of vendor configurations, cutting onboarding time from days to minutes.',
      'Added the Master Filter Type and Master Filter Key APIs, letting clients filter warehouse records by attributes such as size, location and configuration type — defined the data model, wrote the REST contracts and verified behaviour with tests.',
      'Developed core warehouse management features in Java and Spring Boot, deployed with Docker and Kubernetes across multiple regional environments.',
    ],
  },
  {
    title: 'Software Engineer Intern',
    company: 'Blue Yonder',
    period: 'Jan 2025 — Jun 2025',
    location: 'Hyderabad, India',
    current: false,
    bullets: [
      'Resolved functional and UI defects in the Warehouse Management Systems dashboard — broken interactions, incorrect data rendering and monitoring display issues — restoring expected behaviour for internal users.',
      'Shipped bug fixes and improvements across inbound indexing and outbound workflow services (Java, Spring Boot), contributing to roughly 10% higher throughput on critical data processing paths.',
      'Owned independent tickets throughout the internship, took part in code reviews and sprint planning, and joined on-call rotations with full-time engineers.',
    ],
  },
]

export const projects = [
  {
    name: 'Avlys AI',
    role: 'Lead Developer · Jun 2025 — Aug 2025',
    blurb:
      'Full-stack platform for creating and managing 100+ AI-generated marketing campaigns, with live tracking dashboards and automated content generation.',
    details: [
      'Owned system design, API structure and production deployment end-to-end.',
      'React + Tailwind front end with responsive campaign management dashboards.',
      'Node.js / Express services call LLM providers to generate campaign copy, cutting manual content work by ~60%.',
      '15+ tested REST endpoints secured with JWT auth and role-based access control.',
    ],
    stack: ['React', 'Tailwind CSS', 'Node.js', 'Express', 'MongoDB', 'LLM APIs'],
    tags: ['Full-Stack', 'AI'],
    link: 'https://github.com/ItsDee19/avlys-ai',
    linkLabel: 'View on GitHub',
  },
  {
    name: 'BotVendor API Suite',
    role: 'Professional work · Blue Yonder',
    blurb:
      'API set that replaced a manual, script-based process for registering automated vendors in the Warehouse Service.',
    details: [
      'Bulk create, update and delete of vendor configurations.',
      'Cut vendor onboarding time from days to minutes.',
      'Removed recurring manual work for warehouse operators.',
    ],
    stack: ['Java', 'Spring Boot', 'REST'],
    tags: ['Backend'],
    link: null,
    linkLabel: null,
  },
  {
    name: 'Java 25 Platform Upgrade',
    role: 'Professional work · Blue Yonder',
    blurb:
      'Java 21 → 25 upgrade across all 12 backend services of a live Warehouse Execution Systems platform.',
    details: [
      'Dependency updates and API compatibility fixes via scripts and testing.',
      'Staged regression and integration suites before each rollout.',
      'Shipped on schedule — zero production incidents or downtime.',
    ],
    stack: ['Java 25', 'Spring Boot', 'CI/CD'],
    tags: ['Backend', 'DevOps'],
    link: null,
    linkLabel: null,
  },
  {
    name: 'Container Runtime Migration',
    role: 'Professional work · Blue Yonder',
    blurb:
      'Dockerfile and base-image migration across 12 backend services during a runtime upgrade.',
    details: [
      'Standardised build configurations across services.',
      'Fixed broken image layers and validated every build.',
      'CI/CD pipelines stayed green across regional Kubernetes clusters.',
    ],
    stack: ['Docker', 'Kubernetes', 'CI/CD'],
    tags: ['DevOps'],
    link: null,
    linkLabel: null,
  },
  {
    name: 'Master Filter APIs',
    role: 'Professional work · Blue Yonder',
    blurb:
      'Filter Type and Filter Key APIs that let clients query warehouse records by attributes such as size, location and configuration type.',
    details: [
      'Defined the underlying data model.',
      'Wrote the REST contracts.',
      'Verified behaviour with automated tests.',
    ],
    stack: ['Java', 'Spring Boot', 'REST'],
    tags: ['Backend'],
    link: null,
    linkLabel: null,
  },
]

export const projectFilters = ['All', 'Full-Stack', 'Backend', 'DevOps', 'AI']

export const education = {
  degree: 'B.Tech, Electronics and Instrumentation Engineering',
  institution: 'NIT Rourkela',
  period: 'Nov 2021 — May 2025',
  score: 'CGPA 7.6 / 10.0',
  note: 'An instrumentation engineer by degree, a software engineer by obsession — moved from circuits and sensors to microservices and clusters.',
}
