/**
 * Centralized portfolio data module.
 * Edit this single file to update your profile, add future GitHub projects,
 * or plug in your LinkedIn URL and live demo links.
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
    role: 'Full-Stack Developer & Software Engineering Undergraduate',
    greeting: 'Open to software engineering, full-stack, and AI intern roles',
    location: 'Malabe, Colombo, Sri Lanka',
    pitch:
      'I build scalable full-stack web applications, automated end-to-end testing pipelines, and AI-powered developer tools—turning complex technical workflows into clean, reliable software.',
    photoPath: '/assets/aistudio/1758295112400_e663bf03.jpg',
    photoAlt: 'Portrait photo of Akshayan Ilankovan wearing a dark grey suit and light blue shirt',
    email: 'akshayan2906@gmail.com',
    githubUrl: 'https://github.com/AK-29-Shay',
    githubHandle: '@AK-29-Shay',
    // TODO: Add your real LinkedIn profile URL when ready to display it in the Contact section.
    linkedinUrl: '',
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
      detail: 'Trainee / intern full-stack delivery at Codrizon (Mar–Oct 2024)',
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
      'I am an Information Technology undergraduate at the Sri Lanka Institute of Information Technology (SLIIT) based in Malabe, Colombo. During my eight-month internship at Codrizon and remote internship work with Cognifyz Technologies, I gained hands-on experience shipping features across MERN, Next.js, Angular/AngularJS, and Redux—working on REST API integration, UI implementation, backend verification, bug fixing, and code cleanup in fast-moving environments.',
      'Beyond web application development, I care deeply about software quality and developer tooling, including automated end-to-end testing with Playwright and TypeScript. I currently lead SLIIT final-year research group RP-27-IT-103 (a team of four) building L.I.N.U.C.S., where my individual focus is repository intelligence and context-aware security detection using GitHub webhooks, AST analysis, static analyzer adapters, and CWE mapping.',
    ],
    focusAreas: [
      { title: 'Target Roles', value: 'Software Engineering Intern · Junior Full-Stack Developer · AI Engineer Intern' },
      { title: 'Location', value: 'Malabe, Colombo, Sri Lanka' },
      { title: 'Current Focus', value: 'Full-stack TypeScript systems, E2E automation, and static/LLM code security' },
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
      description: 'Core programming languages used across web applications, APIs, databases, and tooling.',
      items: ['JavaScript', 'TypeScript', 'Java', 'SQL', 'Python'],
    },
    {
      id: 'frontend',
      title: 'Frontend',
      description: 'Component-driven interfaces, state management, responsive styling, and code-editing UX.',
      items: ['React', 'Next.js 14', 'Angular', 'AngularJS', 'Redux', 'Tailwind CSS', 'Monaco Editor'],
    },
    {
      id: 'backend',
      title: 'Backend & Databases',
      description: 'Service APIs, schema validation, relational and document persistence, and vector search.',
      items: [
        'Node.js',
        'Express.js',
        'NestJS',
        'FastAPI',
        'MongoDB',
        'PostgreSQL',
        'pgvector',
        'REST APIs',
        'Zod',
      ],
    },
    {
      id: 'ai-security',
      title: 'AI, Security & Tooling',
      description: 'Hybrid multi-LLM workflows, deterministic static analyzers, and containerized sandboxes.',
      items: [
        'Google Gemini API',
        'Multi-LLM Orchestration',
        'Ollama',
        'Groq',
        'GitHub Models',
        'Semgrep',
        'ESLint',
        'Ruff',
        'Docker',
      ],
    },
    {
      id: 'testing-devops',
      title: 'Testing & DevOps',
      description: 'End-to-end verification, system testing practices, source control workflows, and cloud workspaces.',
      items: ['Playwright (E2E Automation)', 'Full-System Testing', 'Git & GitHub Workflows', 'Firebase Studio'],
    },
  ] satisfies SkillGroup[],

  projects: [
    {
      id: 'linucs',
      title: 'L.I.N.U.C.S.',
      subtitle: 'Logical Integration & Neural Utility for Code Security',
      kicker: 'Featured Research Project · SLIIT Group RP-27-IT-103',
      status: 'In progress',
      featured: true,
      summary:
        'A privacy-aware, GitHub-integrated hybrid multi-LLM and static analysis platform for automated code smell detection, vulnerability scanning, fix generation, and automated testing inside Docker sandboxes.',
      problem:
        'Development teams often juggle disconnected static linters and cloud AI tools that lack repository context or expose private code. L.I.N.U.C.S. combines deterministic analyzers with configurable local and cloud LLM orchestration to deliver grounded security findings and testable fixes.',
      roleLabel: 'Team Lead (Team of 4)',
      teamScope: {
        heading: 'Team Platform Scope (4 Members)',
        description:
          'Collaborative final-year research platform integrating static analysis with hybrid multi-LLM workflows inside isolated runtime environments.',
        points: [
          'GitHub-integrated automated code smell detection and vulnerability scanning workflow',
          'Privacy-aware multi-LLM orchestration supporting local (Ollama) and hosted models (Gemini, Groq, GitHub Models)',
          'Patch/fix generation paired with automated verification inside Docker sandboxes',
          'Developer-facing review experience powered by Next.js 14 and Monaco Editor',
        ],
      },
      myComponent: {
        heading: 'My Individual Component',
        description:
          'End-to-end ownership of repository intelligence and context-aware security detection feeding downstream fix generation.',
        points: [
          'GitHub webhook ingestion and repository context indexing',
          'AST analysis for structural code understanding prior to detection',
          'Unified adapters for Semgrep, ESLint, and Ruff static analysis tools',
          'CWE mapping to normalize detected findings with standardized weakness categories',
        ],
      },
      techStack: [
        'Next.js 14',
        'NestJS',
        'FastAPI',
        'Semgrep',
        'ESLint',
        'Ruff',
        'Ollama',
        'Gemini',
        'PostgreSQL',
        'pgvector',
        'Docker',
        'Monaco Editor',
      ],
      // TODO: Replace with the direct L.I.N.U.C.S. repository URL and live demo URL once made public.
      githubUrl: 'https://github.com/AK-29-Shay',
      githubLabel: 'View on GitHub',
      architectureLayers: [
        {
          stage: '01',
          title: 'GitHub Webhooks & Repo Intelligence',
          owner: 'my-component',
          summary: 'Listens for repository events and extracts structural context with AST analysis.',
        },
        {
          stage: '02',
          title: 'Static Analyzer Adapters & CWE Mapping',
          owner: 'my-component',
          summary: 'Runs Semgrep, ESLint, and Ruff through unified adapters and maps outputs to CWE IDs.',
        },
        {
          stage: '03',
          title: 'Vector Context & Multi-LLM Orchestration',
          owner: 'team-platform',
          summary: 'Indexes context in PostgreSQL/pgvector and routes prompts across Ollama and Gemini.',
        },
        {
          stage: '04',
          title: 'Fix Generation & Docker Sandbox Checks',
          owner: 'team-platform',
          summary: 'Proposes code fixes inside Monaco Editor and validates changes in isolated containers.',
        },
      ],
    },
    {
      id: 'ideabridge',
      title: 'IdeaBridge',
      subtitle: 'Full-Stack Web Application',
      kicker: 'Web Application · AK-29-Shay',
      status: 'GitHub Repository',
      featured: false,
      summary:
        'A full-stack web application published under my GitHub profile, built to demonstrate end-to-end application structure, frontend interactivity, and backend API design.',
      problem:
        'Built as part of my hands-on full-stack software engineering work on GitHub, bringing together structured client views and server-side integration in one maintainable codebase.',
      roleLabel: 'Full-Stack Developer',
      techStack: ['Full-Stack Web', 'Frontend & REST APIs', 'GitHub'],
      // TODO: Replace githubUrl with the exact IdeaBridge repository URL (e.g. https://github.com/AK-29-Shay/<repo-name>),
      // add liveUrl if deployed, and expand summary/problem/techStack with the exact repo details.
      githubUrl: 'https://github.com/AK-29-Shay',
      githubLabel: 'Browse on GitHub',
    },
  ] satisfies ProjectItem[],

  experience: [
    {
      id: 'codrizon',
      role: 'Trainee / Intern Full-Stack Developer',
      company: 'Codrizon',
      modeOrLocation: 'Sri Lanka',
      period: 'March 2024 – October 2024',
      highlights: [
        'Contributed to MERN, Next.js, Angular / AngularJS, and Redux frontend development alongside UI design improvements.',
        'Integrated REST APIs across client and server workflows in a fast-paced startup environment.',
        'Executed backend and full-system testing, resolved production bugs, cleaned up legacy code, and delivered assigned features.',
      ],
      stack: ['React', 'Next.js', 'Angular / AngularJS', 'Redux', 'Node.js', 'MongoDB', 'REST APIs'],
    },
    {
      id: 'cognifyz',
      role: 'Full-Stack Development Intern',
      company: 'Cognifyz Technologies',
      modeOrLocation: 'Remote',
      highlights: [
        'Completed end-to-end full-stack web development tasks and assigned deliverables remotely.',
      ],
      stack: ['Full-Stack Web Development', 'Frontend UI', 'Backend Integration'],
    },
  ] satisfies ExperienceItem[],

  education: [
    {
      degree: 'BSc (Hons) in Information Technology',
      institution: 'Sri Lanka Institute of Information Technology (SLIIT)',
      shortName: 'SLIIT · Weekend Batch',
      schedule: 'Final Year starting January 2027 · Expected graduation around March 2028',
      notes: [
        'Leading final-year research group RP-27-IT-103 (team of four) on L.I.N.U.C.S., a hybrid multi-LLM and static analysis code security platform.',
      ],
    },
  ] satisfies EducationItem[],
} as const;
