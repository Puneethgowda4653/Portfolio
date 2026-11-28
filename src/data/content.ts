export type RoleLens = 'all' | 'ai' | 'cloud' | 'automation';

export interface RoleProfile {
  id: RoleLens;
  shortLabel: string;
  eyebrow: string;
  headline: string;
  summary: string;
}

export interface ProjectCaseStudy {
  id: string;
  title: string;
  pitch: string;
  role: string;
  impactMetric: string;
  status: 'Production' | 'Live App' | 'Open Source';
  lenses: RoleLens[];
  problem: string;
  approach: string;
  result: string;
  architecture: string[];
  stack: string[];
  liveUrl?: string;
  githubUrl?: string;
  demoVideoUrl?: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  badge: string;
  bullets: {
    text: string;
    metric?: string;
    lenses: RoleLens[];
  }[];
  stack: string[];
}

export interface SkillCategory {
  id: string;
  title: string;
  lenses: RoleLens[];
  items: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  year: string;
}

export interface CertificationItem {
  name: string;
  issuer: string;
  year?: string;
  verifyUrl?: string;
}

export interface BlogPost {
  id: string;
  title: string;
  summary: string;
  date: string;
  readTime: string;
  url: string;
}

export interface ResumeOption {
  id: string;
  label: string;
  subtitle: string;
  path: string;
  filename: string;
}

export const RESUME_OPTIONS: ResumeOption[] = [
  {
    id: 'ai',
    label: 'AI Engineer Resume',
    subtitle: 'GenAI, RAG, Multi-Agent LLMs, MCP, FastAPI',
    path: '/resumes/Puneeth_J_Gowda_AI_Engineer.pdf',
    filename: 'Puneeth_J_Gowda_AI_Engineer_Resume.pdf',
  },
  {
    id: 'cloud',
    label: 'Cloud Engineer Resume',
    subtitle: 'GCP, AWS, Kubernetes, Terraform, CI/CD',
    path: '/resumes/Puneeth_J_Gowda_Cloud_Engineer.pdf',
    filename: 'Puneeth_J_Gowda_Cloud_Engineer_Resume.pdf',
  },
  {
    id: 'unified',
    label: 'Unified 1-Page Resume',
    subtitle: 'Combined AI + Cloud + DevOps summary',
    path: '/resume.pdf',
    filename: 'Puneeth_J_Gowda_Resume.pdf',
  },
];

export const SITE_CONFIG = {
  name: 'Puneeth J Gowda',
  title: 'AI Engineer | GenAI, LLM Apps, Cloud & DevOps',
  currentRole: 'Junior AI Engineer at Infopace Management (Since Aug 2025)',
  location: 'Bengaluru, India',
  relocation: 'Open to relocate across India',
  targetRoles: ['AI Engineer', 'Cloud Engineer', 'DevOps Engineer'],
  email: 'puneeth.49.gowda@gmail.com',
  alternateEmail: 'puneeth.j.gowda2002@gmail.com',
  phone: '+91 70908 00498',
  github: 'https://github.com/Puneethgowda4653',
  linkedin: 'https://www.linkedin.com/in/puneethjgowda/',
  resumePdfPath: '/resume.pdf',
  // Replace with your Formspree ID (e.g. "https://formspree.io/f/your_id") or leave empty to use mailto fallback
  formspreeEndpoint: '',
  // Replace with your RAG backend endpoint (e.g. "https://api.yourdomain.com/ask") for live AI answers
  chatbotApiEndpoint: '',
  footerStackNote: 'Built with React, Vite & Tailwind CSS · Deployable via GitHub Actions CI/CD',
  portraits: {
    slate: '/images/portrait-slate.jpg',
    bw: '/images/portrait-bw.jpg',
    crimson: '/images/portrait-crimson.jpg',
    circle: '/images/portrait-circle.jpg',
  },
};

export const ROLE_PROFILES: Record<RoleLens, RoleProfile> = {
  all: {
    id: 'all',
    shortLabel: 'All Pins',
    eyebrow: 'AI Engineer • GenAI, LLM Apps, Cloud & DevOps',
    headline: 'Ship AI & cloud systems that stay live.',
    summary:
      'Building multi-agent Gemini apps (~2 min 12-slide decks) and production GCP Cloud Run & Kubernetes deployments (-30% deploy issues).',
  },
  ai: {
    id: 'ai',
    shortLabel: 'AI & ML',
    eyebrow: 'Multi-Agent Gemini • ML • RAG • FastAPI',
    headline: 'Ship LLM products to real production.',
    summary:
      'Designing parallel multi-agent pipelines, RAG workflows, and auditable AI scoring systems running in active production.',
  },
  cloud: {
    id: 'cloud',
    shortLabel: 'Cloud & DevOps',
    eyebrow: 'GCP Cloud Run • AWS • Kubernetes • CI/CD',
    headline: 'Run calm cloud, K8s & CI/CD.',
    summary:
      'Shipping containerized services on GCP and AWS with Docker, Kubernetes, GitHub Actions CI/CD, and Prometheus/Grafana monitoring.',
  },
  automation: {
    id: 'automation',
    shortLabel: 'Automation',
    eyebrow: 'Python Pipelines • REST APIs • AI Dev Tools',
    headline: 'Automate delivery with Python & AI.',
    summary:
      'Automating 10K+ record KPI pipelines (-40% manual effort) and cross-layer root-cause triage across API, container, DB, and cache tiers.',
  },
};

export const FEATURED_PROJECTS: ProjectCaseStudy[] = [
  {
    id: 'ipreneur',
    title: 'iPreneur (Mint): AI Pitch Deck Studio',
    pitch: 'Turns a company URL into an editable 12-slide investor deck in ~2 minutes.',
    role: 'Backend & AI Pipeline Engineer',
    impactMetric: '~2 min → 12-Slide PPTX',
    status: 'Production',
    lenses: ['all', 'ai', 'automation'],
    problem: 'Founders spent days manually researching competitors and formatting investor slides.',
    approach:
      'Built a FastAPI backend with Playwright brand extraction, parallel Gemini research/slide agents, and async job execution.',
    result:
      'Generates editable 12-slide investor decks with PPTX export in ~2 minutes without blocking API requests.',
    architecture: [
      'React/Vite SPA sends company URL & brief to FastAPI REST backend',
      'Playwright crawler extracts brand palette and website context',
      'Parallel Gemini agents run research + slide synthesis off the request path',
      'PostgreSQL stores jobs/content; S3-compatible adapter stores rendered PPTX files',
    ],
    stack: ['FastAPI', 'Google Gemini', 'Playwright', 'React', 'PostgreSQL', 'S3 Storage'],
  },
  {
    id: 'risk-platform',
    title: 'Business Risk Assessment Platform',
    pitch: 'Quantifies enterprise & AI compliance risk across 80 questions and 18 domains.',
    role: 'Solo Full-Stack Engineer',
    impactMetric: '80 Q • 18 Risk Domains',
    status: 'Live App',
    lenses: ['all', 'ai', 'cloud'],
    problem: 'Early-stage investors and founders lacked structured, comparable risk & AI compliance scoring.',
    approach:
      'Built a React + TypeScript dashboard and Node.js/Express API with a weighted 18-domain scoring engine on Supabase.',
    result:
      'Delivers automated risk flag detection, domain breakdowns, and instant executive PDF reports.',
    architecture: [
      'React + TypeScript frontend captures 80 weighted diagnostic responses',
      'Node.js / Express REST API computes domain scores & automated flag rules',
      'Supabase handles authentication, relational storage & PDF report generation',
    ],
    stack: ['TypeScript', 'React', 'Node.js', 'Express', 'Supabase'],
    liveUrl: 'https://risk-v2-dun.vercel.app',
    githubUrl: 'https://github.com/Puneethgowda4653/Risk_v2-',
  },
  {
    id: 'mailops',
    title: 'MailOps: Multi-Tenant Bulk Email Engine',
    pitch: 'Self-hosted campaign platform with OAuth, encrypted credentials, and rate-limited queues.',
    role: 'Solo Backend & Infra Engineer',
    impactMetric: 'Rate-Limited Async Queue',
    status: 'Open Source',
    lenses: ['all', 'cloud', 'automation'],
    problem: 'Bulk campaign tools either cost high SaaS fees or risk SMTP blocking on unthrottled sends.',
    approach:
      'Engineered a Flask multi-tenant app with Google OAuth, encrypted SMTP vault, and Celery + Redis workers.',
    result:
      'Supports scheduled multi-tenant campaigns, per-tenant rate limiting, and MongoDB delivery analytics.',
    architecture: [
      'Flask web tier authenticates tenants via Google OAuth & encrypts SMTP secrets',
      'Redis broker dispatches scheduled jobs to Celery workers with rate limits',
      'MongoDB tracks campaign state and real-time delivery analytics',
    ],
    stack: ['Python', 'Flask', 'Celery', 'Redis', 'MongoDB', 'Google OAuth'],
    githubUrl: 'https://github.com/Puneethgowda4653/MailOps_Fixed',
  },
  {
    id: 'gtm-generator',
    title: 'GTM Strategy Generator',
    pitch: 'Converts unstructured founder inputs into tailored go-to-market strategies.',
    role: 'Solo AI & Full-Stack Engineer',
    impactMetric: 'Live on Vercel • Gemini LLM',
    status: 'Live App',
    lenses: ['all', 'ai'],
    problem: 'Generic LLM prompts produce vague GTM advice disconnected from a product’s real inputs.',
    approach:
      'Built a Python/Flask + Gemini pipeline ingesting business inputs and PDFs with structured PPTX/deck export.',
    result:
      'Deployed live on Vercel, turning raw product context into differentiated go-to-market plans.',
    architecture: [
      'React frontend submits structured/unstructured founder context and PDFs',
      'Flask + PyPDF2 extracts context and invokes Google Gemini structured prompts',
      'Outputs GTM strategy with Supabase persistence and python-pptx export',
    ],
    stack: ['Python', 'Flask', 'Google Gemini', 'React', 'Supabase'],
    liveUrl: 'https://gtm-validation.vercel.app',
    githubUrl: 'https://github.com/Puneethgowda4653/GTM-validation',
  },
];

export const EXPERIENCE_TIMELINE: ExperienceItem[] = [
  {
    id: 'infopace',
    role: 'Junior AI Engineer',
    company: 'Infopace Management Pvt. Ltd.',
    location: 'Bengaluru, India',
    period: 'Aug 2025 – Present',
    badge: 'Current Role',
    bullets: [
      {
        text: 'Architected a FastAPI + multi-agent Gemini pipeline generating editable 12-slide investor pitch decks from a URL in ~2 minutes.',
        metric: '~2 min deck gen',
        lenses: ['all', 'ai'],
      },
      {
        text: 'Owned an HR automation platform on GCP Cloud Run and Firebase with GitHub Actions CI/CD, moving 40+ employees off paper.',
        metric: '40+ staff off paper',
        lenses: ['all', 'cloud', 'automation'],
      },
      {
        text: 'Automated Python/ML pipelines validating 10K+ records across 50+ KPIs per cycle, cutting manual effort 40% and lifting accuracy up to 25%.',
        metric: '40% faster • +25% accuracy',
        lenses: ['all', 'ai', 'automation', 'cloud'],
      },
      {
        text: 'Built an auditable AI scoring framework evaluating 30+ business cases and debugged cross-layer failures across API, container, DB, and cache.',
        metric: '30+ cases scored',
        lenses: ['all', 'ai', 'cloud'],
      },
    ],
    stack: ['Python', 'FastAPI', 'Google Gemini', 'GCP Cloud Run', 'Firebase', 'GitHub Actions', 'PostgreSQL', 'Redis'],
  },
  {
    id: 'rooman',
    role: 'Cloud Application Developer Intern',
    company: 'Rooman Technologies',
    location: 'Bengaluru, India',
    period: 'Sep 2024 – Feb 2025',
    badge: 'Internship',
    bullets: [
      {
        text: 'Cut deployment issues by 30% by containerizing backend services with Docker and orchestrating workloads on Kubernetes.',
        metric: '30% fewer issues',
        lenses: ['all', 'cloud', 'automation'],
      },
      {
        text: 'Automated manual cloud deployment workflows using Python scripts integrated into standardized CI/CD pipelines.',
        metric: 'Automated CI/CD',
        lenses: ['all', 'cloud', 'automation'],
      },
    ],
    stack: ['Docker', 'Kubernetes', 'Python', 'CI/CD', 'Linux', 'Git'],
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'ai-ml',
    title: 'AI/ML & LLMs',
    lenses: ['all', 'ai'],
    items: [
      'Google Gemini',
      'Multi-Agent Systems',
      'RAG',
      'LangChain',
      'LlamaIndex',
      'Model Context Protocol (MCP)',
      'Claude API',
      'OpenAI API',
      'Amazon Bedrock',
      'Hugging Face',
      'Guardrails & LLM Eval',
      'PyTorch',
      'TensorFlow',
      'FAISS / ChromaDB',
    ],
  },
  {
    id: 'backend',
    title: 'Backend',
    lenses: ['all', 'ai', 'automation'],
    items: ['Python', 'FastAPI', 'asyncio', 'Flask', 'Node.js', 'Express', 'REST APIs', 'Celery'],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    lenses: ['all', 'ai'],
    items: ['React', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'Playwright'],
  },
  {
    id: 'cloud',
    title: 'Cloud',
    lenses: ['all', 'cloud', 'automation'],
    items: [
      'GCP Cloud Run',
      'Firebase',
      'Cloud Storage',
      'AWS (IAM, VPC, S3, Lambda, ELB)',
      'Cloud Logging',
      'Nginx',
    ],
  },
  {
    id: 'devops',
    title: 'DevOps & CI/CD',
    lenses: ['all', 'cloud', 'automation'],
    items: ['Docker', 'Kubernetes', 'Helm', 'Terraform', 'Ansible', 'GitHub Actions', 'GitLab CI', 'Jenkins', 'ArgoCD', 'Linux'],
  },
  {
    id: 'databases',
    title: 'Databases',
    lenses: ['all', 'ai', 'cloud', 'automation'],
    items: ['PostgreSQL', 'MongoDB', 'Redis', 'Supabase', 'MySQL', 'SQLite'],
  },
  {
    id: 'tools',
    title: 'Tools',
    lenses: ['all', 'ai', 'cloud', 'automation'],
    items: ['Prometheus', 'Grafana', 'Git', 'Claude Code', 'Cursor', 'Pandas', 'NumPy', 'Bash'],
  },
];

export const ABOUT_INFO = {
  heading: 'Building the AI pipeline, the API, and the cloud runtime together.',
  lines: [
    'I am an AI & Cloud Engineer in Bengaluru with a B.E. in Computer Science (AI) and 1.5+ years shipping production systems.',
    'What drives me is eliminating the hand-off gap where LLM prototypes stall — I own the agent logic, FastAPI/Node backend, Docker/Kubernetes packaging, and CI/CD telemetry.',
    'Currently looking for AI Engineer, Cloud Engineer, or DevOps Engineer roles anywhere in India where reliability and shipped product impact matter.',
  ],
};

export const EDUCATION_LIST: EducationItem[] = [
  {
    degree: 'B.E., Computer Science (Artificial Intelligence)',
    institution: 'Sri Venkateshwara College of Engineering',
    year: '2022 – 2025',
  },
  {
    degree: 'Diploma, Computer Science Engineering',
    institution: 'Nitte Meenakshi Institute of Technology',
    year: '2018 – 2021',
  },
];

export const CERTIFICATIONS_LIST: CertificationItem[] = [
  {
    name: 'Microsoft AI Skills Challenge (Azure AI Services)',
    issuer: 'Microsoft',
  },
  {
    name: 'Accenture Data Analytics & Visualization Simulation',
    issuer: 'Accenture',
  },
  {
    name: 'MongoDB Basics',
    issuer: 'MongoDB',
  },
];

// Additional shipped work & GitHub repositories (searchable by the portfolio AI assistant)
export const ADDITIONAL_REPOS = [
  {
    id: 'hr-automation',
    title: 'HR Automation Platform (Infopace Production)',
    summary:
      'Production platform deployed on Google Cloud Run and Firebase with MongoDB, Redis caching, and GitHub Actions CI/CD that moved 40+ employees off paper processes.',
    stack: ['GCP Cloud Run', 'Firebase', 'MongoDB', 'Redis', 'GitHub Actions'],
  },
  {
    id: 'competitive-analysis',
    title: 'AI Competitive Analysis Engine',
    summary:
      'AI competitive analysis for Indian companies: Google Gemini discovers 3 real market competitors, compares products and pricing, and exports structured reports.',
    stack: ['Python', 'Flask', 'Pandas', 'Google Gemini'],
    githubUrl: 'https://github.com/Puneethgowda4653/competative-analysis',
  },
  {
    id: 'learnhub',
    title: 'LearnHub Exam Platform',
    summary:
      'Flask + SQLite/Supabase exam platform for Classes 1–10 across NCERT/CBSE, ICSE, IGCSE, and State boards (Maths, Science, English) with admin CSV bulk import.',
    stack: ['Python', 'Flask', 'SQLite', 'Supabase'],
    githubUrl: 'https://github.com/Puneethgowda4653/learnboard',
  },
  {
    id: 'interviewspy',
    title: 'InterviewSpy & GTM Analyzer',
    summary:
      'Additional GitHub repositories on Puneethgowda4653 exploring interview intelligence and Gemini-based go-to-market analysis.',
    stack: ['Python', 'Google Gemini'],
    githubUrl: 'https://github.com/Puneethgowda4653/interviewspy',
  },
];

// Add blog/write-up entries here when ready; empty array hides the Blog section automatically.
export const BLOG_POSTS: BlogPost[] = [];
