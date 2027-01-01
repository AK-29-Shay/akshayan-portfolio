/**
 * Centralized portfolio data module.
 * Edit this single file to update your profile, add future GitHub projects,
 * or plug in your resume PDF when ready.
 *
 * Privacy note: Phone number, A/L & O/L results, and CGPA are intentionally excluded.
 */

export type SkillCategoryId =
  | 'all'
  | 'languages'
  | 'frontend'
  | 'backend'
  | 'ai-security'
  | 'testing-devops';

export interface SkillGroup {
  id: Exclude<SkillCategoryId, 'all'>;
  title: string;
  description: string;
  items: string[];
}

export interface HighlightItem {
  label: string;
  detail: string;
}

export interface ProjectArchitectureLayer {
  stage: string;
  title: string;
  owner: 'my-component' | 'team-platform';
  summary: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  kicker: string;
  status: string;
  featured: boolean;
  summary: string;
  problem: string;
  roleLabel: string;
  teamScope?: {
    heading: string;
    description: string;
    points: string[];
  };
  myComponent?: {
    heading: string;
    description: string;
    points: string[];
  };
  techStack: string[];
  githubUrl: string;
  githubLabel: string;
  liveUrl?: string;
  architectureLayers?: ProjectArchitectureLayer[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  modeOrLocation: string;
  period?: string;
  highlights: string[];
  stack: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  shortName: string;
  schedule: string;
  notes: string[];
}

export const PORTFOLIO_DATA = {
  profile: {
    name: 'Akshayan Ilankovan',
    shortWordmark: 'Akshayan Ilankovan',
    role: 'Junior Full-Stack Developer | Final-year IT Undergraduate at SLIIT',
    greeting: 'Open to Remote, Hybrid & On-site software engineering roles',
    location: 'Malabe, Colombo, Sri Lanka',
    pitch:
      'I build scalable full-stack web applications, automated end-to-end testing pipelines, and AI-powered developer tools—turning complex technical workflows into clean, reliable software.',
    photoPath: '/assets/aistudio/1758295112400_e663bf03.jpg',
    photoAlt: 'Portrait photo of Akshayan Ilankovan wearing a dark grey suit and light blue shirt',
    email: 'akshayan2906@gmail.com',
    githubUrl: 'https://github.com/AK-29-Shay',
    githubHandle: '@AK-29-Shay',
    linkedinUrl: 'https://www.linkedin.com/in/akshayan-ilankovan-54464431a',
    resumeUrl: '/Akshayan_Ilankovan_CV.pdf' as string | null,
  },

  navLinks: [
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Experience', href: '#experience' },
    { label: 'Contact', href: '#contact' },
  ],

  highlights: [
    {
      label: '8 Months Startup Experience',
      detail: 'Trainee full-stack delivery at Codrizon (Mar–Oct 2024)',
    },
    {
      label: 'Full-Stack MERN & Next.js',
      detail: 'Production UI engineering, REST APIs, and end-to-end testing',
    },
    {
      label: 'Final-Year Research Lead',
      detail: 'Leading 4-member SLIIT group RP-27-IT-103 on code security',
    },
  ] satisfies HighlightItem[],

  about: {
    heading: 'Engineering reliable software across the stack',
    paragraphs: [
      'I am an Information Technology undergraduate at the Sri Lanka Institute of Information Technology (SLIIT) based in Malabe, Colombo. During my eight-month trainee role at Codrizon and remote internship at Cognifyz Technologies, I gained hands-on experience shipping features across MERN, Next.js, AngularJS, and Redux—developing Express/MongoDB REST APIs with authentication, RBAC, and validation, designing UI screens, fixing bugs, and testing with Postman and Git.',
      'Beyond web application development, I care deeply about software quality and developer tooling, including automated end-to-end testing with Playwright and TypeScript. I currently lead SLIIT final-year research group RP-27-IT-103 (a team of four) building L.I.N.U.C.S., a hybrid multi-LLM and static analysis code security platform (Topic Assessment Form presented December 2026).',
    ],
    focusAreas: [
      {
        title: 'Target Roles',
        value: 'Full-Stack Software Engineer · Software Engineer (also open to QA / Automation & AI / LLM Engineer)',
      },
      {
        title: 'Location & Work Mode',
        value: 'Malabe, Colombo, Sri Lanka · Open to Remote, Hybrid & On-site',
      },
      {
        title: 'Spoken Languages',
        value: 'English (Advanced) · Tamil (Native) · Sinhala (Basic) · German (Beginner, learning)',
      },
    ],
  },

  skillFilters: [
    { id: 'all', label: 'All Skills' },
    { id: 'languages', label: 'Languages' },
    { id: 'frontend', label: 'Frontend' },
    { id: 'backend', label: 'Backend & Data' },
    { id: 'ai-security', label: 'AI & Security' },
    { id: 'testing-devops', label: 'Testing & DevOps' },
  ] satisfies { id: SkillCategoryId; label: string }[],

  skillGroups: [
    {
      id: 'languages',
      title: 'Languages',
      description: 'Core programming languages used across web applications, APIs, mobile apps, and tooling.',
      items: ['JavaScript', 'TypeScript', 'Java', 'SQL', 'Python', 'Kotlin'],
    },
    {
      id: 'frontend',
      title: 'Frontend & Mobile',
      description: 'Component-driven interfaces, state management, responsive styling, and cross-platform apps.',
      items: ['React', 'Next.js', 'AngularJS', 'Redux', 'Tailwind CSS', 'React Native / Expo', 'Vite'],
    },
    {
      id: 'backend',
      title: 'Backend & Databases',
      description: 'Service APIs, schema validation, authentication, and relational/document persistence.',
      items: [
        'Node.js',
        'Express.js',
        'NestJS',
        'Spring Boot 4',
        'MongoDB',
        'PostgreSQL',
        'Supabase',
        'Firebase',
        'REST APIs',
      ],
    },
    {
      id: 'ai-security',
      title: 'AI, Security & Tooling',
      description: 'Hybrid multi-LLM workflows, deterministic static analyzers, and containerized sandboxes.',
      items: [
        'Multi-LLM Orchestration',
        'Ollama',
        'Gemini',
        'Python/TS AST Analysis',
        'OAuth2 / JWT',
        'RBAC',
        'Docker',
      ],
    },
    {
      id: 'testing-devops',
      title: 'Testing & DevOps',
      description: 'End-to-end verification, unit/integration testing, source control workflows, and CI.',
      items: ['Playwright (E2E)', 'Jest', 'Vitest', 'JUnit', 'Postman', 'Git & GitHub Actions'],
    },
  ] satisfies SkillGroup[],

  projects: [
    {
      id: 'linucs',
      title: 'L.I.N.U.C.S.',
      subtitle: 'Logical Integration & Neural Utility for Code Security',
      kicker: 'Featured Research Project · SLIIT Group RP-27-IT-103',
      status: 'In progress · Private Research Prototype',
      featured: true,
      summary:
        'A privacy-aware, hybrid multi-LLM and static analysis platform (“Inspect deeply. Reason together. Refactor safely.”) for automated code security inspection, alternative patch generation, independent verification, and hard-gated review decisions.',
      problem:
        'Development teams often juggle disconnected static linters and cloud AI tools that lack repository context or expose private code. L.I.N.U.C.S. combines deterministic AST analysis with configurable local and cloud LLM workflows to deliver grounded findings and independently verified fixes.',
      roleLabel: 'Team Lead & R1 Component Lead (Team of 4)',
      teamScope: {
        heading: 'Team Platform Scope (4 Members)',
        description:
          'Collaborative final-year research platform integrating static analysis with hybrid multi-LLM workflows and independent verification (Topic Assessment Form presented December 2026).',
        points: [
          'Next.js 16 web UI, NestJS API, SQLite persistence, and durable single-worker job queue',
          'Deterministic alternative patch generation and independent verification gating',
          'Privacy-aware local-only abstention without substituting unverified demo output',
          'Automated Node, Python, offline HTTP smoke, and Playwright E2E CI pipeline',
        ],
      },
      myComponent: {
        heading: 'My Individual Component',
        description:
          'End-to-end ownership of repository intelligence and context-aware security detection feeding downstream fix generation.',
        points: [
          'GitHub webhook ingestion and immutable commit-scoped repository snapshots',
          'Python 3.14 and TypeScript AST analysis for structural code understanding',
          'Unified static analyzer integration and normalized finding pipelines',
          'Research framing, threat modeling, and CI/dependency security hardening',
        ],
      },
      techStack: [
        'Next.js 16',
        'NestJS',
        'Python 3.14 AST',
        'SQLite',
        'Docker',
        'Playwright',
        'Ollama',
        'Gemini',
      ],
      githubUrl: 'https://github.com/AK-29-Shay',
      githubLabel: 'Private Repo · View Profile',
      architectureLayers: [
        {
          stage: '01',
          title: 'GitHub Webhooks & Repo Intelligence',
          owner: 'my-component',
          summary: 'Listens for repository events and extracts commit-scoped context with AST analysis.',
        },
        {
          stage: '02',
          title: 'Static Analysis & Finding Normalization',
          owner: 'my-component',
          summary: 'Runs deterministic Python/TypeScript analyzers and produces structured findings.',
        },
        {
          stage: '03',
          title: 'Hybrid Multi-LLM Orchestration',
          owner: 'team-platform',
          summary: 'Routes context across configurable local (Ollama) and hosted LLM providers.',
        },
        {
          stage: '04',
          title: 'Verification & Review Gating',
          owner: 'team-platform',
          summary: 'Checks candidate patches against automated tests and blocks unverified approvals.',
        },
      ],
    },
    {
      id: 'smart-campus-ops-hub',
      title: 'Smart Campus Operations Hub',
      subtitle: 'Spring Boot 4 + React University Operations Platform',
      kicker: 'Full-Stack Group Project · IT3030 PAF',
      status: 'Live Frontend',
      featured: false,
      summary:
        'University operations platform with facility & equipment cataloging, conflict-safe QR booking check-ins, incident ticketing with image attachments, OAuth2/JWT authentication, RBAC, and in-app notifications.',
      problem:
        'Campus facilities, room bookings, maintenance tickets, and notifications are often managed in disconnected spreadsheets. Smart Campus Operations Hub unifies all three workflows behind role-based security.',
      roleLabel: 'Auth, User Mgmt, OAuth2 & Notifications',
      techStack: [
        'Java 17',
        'Spring Boot 4.0.5',
        'MongoDB',
        'React 19',
        'Vite 8',
        'OAuth2 / JWT',
        'QR Check-In',
      ],
      githubUrl: 'https://github.com/AK-29-Shay/it3030-paf-2026-smart-campus-group58',
      githubLabel: 'View Repo',
      liveUrl: 'https://smart-campus-ops-hub.vercel.app',
    },
    {
      id: 'transit-link',
      title: 'TransitLink',
      subtitle: 'Cross-Platform University Transit & QR Ticketing App',
      kicker: 'Mobile & Web · Expo SDK 51',
      status: 'Live Web Demo',
      featured: false,
      summary:
        'Offline-first cross-platform transit app with Passenger journey search & QR digital ticketing, an Admin operations workspace, and Transport Officer incident management & verification. Backed by 255/255 passing Jest tests.',
      problem:
        'Commuters, officers, and administrators need one mobile-first interface for route search, seat reservations, QR ticket verification, and disruption tracking without heavy infrastructure.',
      roleLabel: 'Full-Stack & Mobile Developer',
      techStack: [
        'Expo SDK 51',
        'React Native',
        'TypeScript',
        'Expo Router',
        'AsyncStorage',
        'Jest (255 tests)',
        'Express / MongoDB',
      ],
      githubUrl: 'https://github.com/AK-29-Shay/transit-link',
      githubLabel: 'View Repo',
      liveUrl: 'https://transit-link-web.vercel.app',
    },
    {
      id: 'ideabridge',
      title: 'IdeaBridge',
      subtitle: 'Student Project Sharing & Mentor Discovery Platform',
      kicker: 'Full-Stack Web App · Next.js 16',
      status: 'Live Web App',
      featured: false,
      summary:
        'Consolidated Next.js 16 App Router platform for student project sharing, mentor discovery, structured idea discussions, mentorship requests/bookings, analytics, and role-based dashboards with 16 Playwright E2E tests.',
      problem:
        'Students need a structured space to validate early project ideas, gather feedback, and connect with mentors across dedicated Student, Mentor, and Admin workspaces.',
      roleLabel: 'Full-Stack Developer',
      techStack: [
        'Next.js 16.5',
        'React 19',
        'TypeScript',
        'Supabase',
        'Tailwind CSS v4',
        'Playwright (16 E2E)',
      ],
      githubUrl: 'https://github.com/AK-29-Shay/IdeaBridge',
      githubLabel: 'View Repo',
      liveUrl: 'https://ideabridge-iota.vercel.app',
    },
    {
      id: 'smart-campus-hub-firebase',
      title: 'Smart Campus Hub (Firebase Edition)',
      subtitle: 'Role-Gated Campus Dashboard with Automatic Demo Mode',
      kicker: 'Web App · React 19 + Firebase',
      status: 'Live Demo',
      featured: false,
      summary:
        'Lightweight role-gated campus operations dashboard featuring QR resource codes, hardened RBAC Firestore rules, automatic zero-key Demo Mode fallback, Vitest unit tests, and green GitHub Actions CI.',
      problem:
        'Demonstrates a fast, deployable React/Vite SPA for campus facilities, bookings, and maintenance tickets that works out of the box locally or with Firebase Auth & Cloud Firestore.',
      roleLabel: 'Full-Stack Developer',
      techStack: [
        'React 19',
        'Vite 6',
        'TypeScript',
        'Firebase Auth / Firestore',
        'Demo Mode',
        'Vitest',
      ],
      githubUrl: 'https://github.com/AK-29-Shay/Smart-Campus-Hub-App',
      githubLabel: 'View Repo',
      liveUrl: 'https://smart-campus-hub-app.vercel.app',
    },
    {
      id: 'tamil-transliteration-suite',
      title: 'Tamil Transliteration Playwright Suite',
      subtitle: 'Automated E2E QA Suite (35 Scenarios)',
      kicker: 'QA & Test Automation · Playwright',
      status: 'CI Green',
      featured: false,
      summary:
        'Automated end-to-end Playwright + TypeScript suite verifying Romanized Tamil (Tanglish) to Tamil Unicode conversion across 24 positive functional, 10 negative/robustness, and 1 real-time UI scenario.',
      problem:
        'Manual regression testing across Tamil grammar inflections, mixed English-Tamil clauses, slang, and punctuation is slow and error-prone. This suite automates validation with strict TypeScript and CI.',
      roleLabel: 'QA / Test Automation Engineer',
      techStack: ['TypeScript', 'Playwright', 'GitHub Actions', 'E2E Testing'],
      githubUrl: 'https://github.com/AK-29-Shay/tamil-transliteration-playwright-suite',
      githubLabel: 'View Repo',
    },
  ] satisfies ProjectItem[],

  experience: [
    {
      id: 'codrizon',
      role: 'Trainee Full-Stack Developer',
      company: 'Codrizon',
      modeOrLocation: 'Sri Lanka',
      period: 'March 2024 – October 2024',
      highlights: [
        'Built features across MERN, Next.js, AngularJS, and Redux in a fast-paced startup environment.',
        'Developed and integrated Node.js/Express REST APIs backed by MongoDB (CRUD workflows, authentication, role-based access, and input validation).',
        'Fixed bugs, cleaned up code, designed UI screens, and tested/debugged workflows with Postman and Git.',
      ],
      stack: ['MERN', 'Next.js', 'AngularJS', 'Redux', 'Node.js', 'Express', 'MongoDB', 'Postman', 'Git'],
    },
    {
      id: 'cognifyz',
      role: 'Full-Stack Development Intern',
      company: 'Cognifyz Technologies',
      modeOrLocation: 'Remote',
      period: 'February 16, 2025 – March 16, 2025',
      highlights: [
        'Completed assigned remote full-stack web development tasks and deliverables.',
      ],
      stack: ['Full-Stack Web Development', 'Frontend UI', 'Backend Integration'],
    },
  ] satisfies ExperienceItem[],

  education: [
    {
      degree: 'BSc (Hons) in Information Technology',
      institution: 'Sri Lanka Institute of Information Technology (SLIIT)',
      shortName: 'SLIIT · Weekend Program',
      schedule: '4th Year starting January 2027 · Expected graduation March 2028',
      notes: [
        'Team Lead of a 4-member SLIIT final-year research team (Group RP-27-IT-103) building L.I.N.U.C.S., a hybrid multi-LLM & static analysis code security platform (Topic Assessment Form presented December 2026).',
        'Completed MongoDB Atlas Administrator Learning Path (2026 — learning path, not the official certification exam).',
      ],
    },
  ] satisfies EducationItem[],
} as const;
