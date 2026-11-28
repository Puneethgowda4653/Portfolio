import {
  ABOUT_INFO,
  ADDITIONAL_REPOS,
  CERTIFICATIONS_LIST,
  EDUCATION_LIST,
  EXPERIENCE_TIMELINE,
  FEATURED_PROJECTS,
  RESUME_OPTIONS,
  SITE_CONFIG,
  SKILL_CATEGORIES,
} from '../data/content';

export interface AssistantReply {
  text: string;
  links?: { label: string; url: string; download?: boolean }[];
}

interface KnowledgeChunk {
  id: string;
  title: string;
  keywords: string[];
  answer: string;
  links?: { label: string; url: string; download?: boolean }[];
}

function buildKnowledgeBase(): KnowledgeChunk[] {
  const chunks: KnowledgeChunk[] = [];

  // 1. Featured Projects (individual deep chunks)
  for (const p of FEATURED_PROJECTS) {
    const links: { label: string; url: string }[] = [];
    if (p.liveUrl) links.push({ label: 'Live Demo', url: p.liveUrl });
    if (p.githubUrl) links.push({ label: 'GitHub Repo', url: p.githubUrl });
    if (p.demoVideoUrl) links.push({ label: 'Demo Video', url: p.demoVideoUrl });

    chunks.push({
      id: `project-${p.id}`,
      title: p.title,
      keywords: [
        p.id,
        ...p.title.toLowerCase().split(/\W+/),
        ...p.stack.map((s) => s.toLowerCase()),
        'project',
        'built',
        'lab',
        'labs',
      ],
      answer: `${p.title} (${p.status} · ${p.impactMetric}): ${p.pitch} Role: ${p.role}. Problem: ${p.problem} Approach: ${p.approach} Result: ${p.result} Stack: ${p.stack.join(', ')}.`,
      links,
    });
  }

  // 2. Additional Repos & Production Systems
  for (const r of ADDITIONAL_REPOS) {
    chunks.push({
      id: `extra-${r.id}`,
      title: r.title,
      keywords: [
        r.id,
        ...r.title.toLowerCase().split(/\W+/),
        ...r.stack.map((s) => s.toLowerCase()),
        'project',
        'repo',
        'github',
        'lab',
        'labs',
      ],
      answer: `${r.title}: ${r.summary} Stack: ${r.stack.join(', ')}.`,
      links: r.githubUrl ? [{ label: 'GitHub Repo', url: r.githubUrl }] : undefined,
    });
  }

  // 3. Overview of all projects / labs
  chunks.push({
    id: 'all-projects',
    title: 'All Projects & Labs',
    keywords: ['all projects', 'projects', 'labs', 'work', 'shipped', 'built', 'portfolio', 'repos', 'repositories', 'github'],
    answer: `Puneeth has shipped 4 flagship systems (${FEATURED_PROJECTS.map((p) => p.title).join('; ')}) plus the production HR Automation Platform at Infopace (40+ staff off paper on Cloud Run), AI Competitive Analysis Engine, LearnHub Exam Platform, and InterviewSpy on GitHub.`,
    links: [{ label: 'GitHub Profile', url: SITE_CONFIG.github }],
  });

  // 4. Experience (Infopace + Rooman + combined)
  for (const exp of EXPERIENCE_TIMELINE) {
    chunks.push({
      id: `exp-${exp.id}`,
      title: `${exp.role} at ${exp.company}`,
      keywords: [
        exp.id,
        ...exp.role.toLowerCase().split(/\W+/),
        ...exp.company.toLowerCase().split(/\W+/),
        'experience',
        'work',
        'job',
        'company',
        'career',
        'current role',
        'internship',
        'intern',
      ],
      answer: `${exp.role} at ${exp.company}, ${exp.location} (${exp.period}): ${exp.bullets.map((b) => b.text).join(' ')} Stack: ${exp.stack.join(', ')}.`,
    });
  }

  // 5. Skills by category + overall
  for (const cat of SKILL_CATEGORIES) {
    chunks.push({
      id: `skill-${cat.id}`,
      title: `${cat.title} Skills`,
      keywords: [
        cat.id,
        ...cat.title.toLowerCase().split(/\W+/),
        ...cat.items.map((i) => i.toLowerCase()),
        'skills',
        'stack',
        'tech',
        'tools',
        'k8s',
        'gcp',
        'aws',
        'ci/cd',
        'cicd',
      ],
      answer: `${cat.title}: ${cat.items.join(', ')}.`,
    });
  }

  chunks.push({
    id: 'skills-overview',
    title: 'Full Technical Stack',
    keywords: ['skills', 'tech stack', 'technologies', 'what do you know', 'what can he do', 'claude', 'cursor', 'observability', 'monitoring', 'prometheus', 'grafana'],
    answer: `Puneeth works across AI/ML & LLMs (Gemini, RAG, LangChain, LlamaIndex, PyTorch, TensorFlow), Backend (Python, FastAPI, Flask, Node.js, Celery), Frontend (React, TypeScript, Tailwind), Cloud (GCP Cloud Run, Firebase, AWS), DevOps & CI/CD (Docker, Kubernetes, Helm, Terraform, Ansible, GitHub Actions), Databases (PostgreSQL, MongoDB, Redis, Supabase), and daily AI tools (Claude Code, Cursor, Prometheus, Grafana).`,
  });

  // 6. Education & Certifications
  chunks.push({
    id: 'education',
    title: 'Education',
    keywords: ['education', 'degree', 'college', 'university', 'be', 'b.e', 'diploma', 'svce', 'venkateshwara', 'nmit', 'nitte', 'meenakshi', 'graduate', '2025', '2021', 'study'],
    answer: `Education: ${EDUCATION_LIST.map((e) => `${e.degree} at ${e.institution} (${e.year})`).join(' | ')}.`,
  });

  chunks.push({
    id: 'certifications',
    title: 'Certifications',
    keywords: ['certification', 'certifications', 'certificate', 'certificates', 'cert', 'certs', 'microsoft', 'azure', 'accenture', 'mongodb'],
    answer: `Certifications: ${CERTIFICATIONS_LIST.map((c) => `${c.name} (${c.issuer})`).join(' · ')}.`,
  });

  // 7. About, Availability, Location, Relocation, Target Roles
  chunks.push({
    id: 'about-availability',
    title: 'About, Location & Target Roles',
    keywords: [
      'about',
      'who',
      'puneeth',
      'bio',
      'summary',
      'location',
      'city',
      'bengaluru',
      'bangalore',
      'doddaballapur',
      'relocate',
      'relocation',
      'india',
      'open',
      'available',
      'target',
      'roles',
      'hiring',
      'why hire',
      'years',
    ],
    answer: `${SITE_CONFIG.name} (${SITE_CONFIG.title}) is based in ${SITE_CONFIG.location} and is ${SITE_CONFIG.relocation.toLowerCase()}. He has 1.5+ years of production experience and is open to ${SITE_CONFIG.targetRoles.join(', ')} roles. ${ABOUT_INFO.lines.join(' ')}`,
  });

  // 8. Contact & Resume
  chunks.push({
    id: 'contact-resume',
    title: 'Contact & Resumes',
    keywords: ['contact', 'email', 'mail', 'phone', 'number', 'call', 'whatsapp', 'linkedin', 'resume', 'resumes', 'cv', 'pdf', 'download', 'reach', 'hire'],
    answer: `You can reach Puneeth at ${SITE_CONFIG.email} (or ${SITE_CONFIG.alternateEmail}) and ${SITE_CONFIG.phone}, connect on LinkedIn or GitHub, or download his role-tailored AI Engineer, Cloud Engineer, or Unified resumes directly.`,
    links: [
      ...RESUME_OPTIONS.map((r) => ({ label: r.label, url: r.path, download: true })),
      { label: 'LinkedIn', url: SITE_CONFIG.linkedin },
    ],
  });

  return chunks;
}

const KNOWLEDGE_CHUNKS = buildKnowledgeBase();

const SYNONYMS: Record<string, string[]> = {
  k8s: ['kubernetes'],
  kubernetes: ['k8s'],
  gcp: ['google cloud', 'cloud run'],
  cicd: ['ci/cd', 'github actions', 'jenkins', 'gitlab', 'argocd'],
  'ci/cd': ['cicd', 'github actions', 'jenkins'],
  mailops: ['mail', 'email', 'bulk', 'celery'],
  ipreneur: ['mint', 'pitch', 'deck', 'slides'],
  risk: ['risk_v2', 'compliance', 'assessment', '80', '18'],
  learnhub: ['learnboard', 'exam', 'cbse', 'icse'],
  labs: ['projects', 'github', 'work', 'built'],
  lab: ['project', 'github', 'built'],
  cv: ['resume', 'pdf'],
  resume: ['cv', 'pdf'],
  bangalore: ['bengaluru'],
  bengaluru: ['bangalore'],
};

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9+./-]+/g, ' ')
    .split(/\s+/)
    .filter((t) => t.length >= 2);
}

export function answerPortfolioQuestion(question: string): AssistantReply {
  const rawLower = question.toLowerCase().trim();
  const baseTokens = tokenize(question);

  // Expand tokens with synonyms
  const expandedTokens = new Set<string>(baseTokens);
  for (const tok of baseTokens) {
    const syns = SYNONYMS[tok];
    if (syns) syns.forEach((s) => expandedTokens.add(s));
  }

  let bestChunk: KnowledgeChunk | null = null;
  let bestScore = 0;
  let secondChunk: KnowledgeChunk | null = null;
  let secondScore = 0;

  for (const chunk of KNOWLEDGE_CHUNKS) {
    let score = 0;
    const titleLower = chunk.title.toLowerCase();
    const answerLower = chunk.answer.toLowerCase();

    // Direct phrase/keyword match
    for (const kw of chunk.keywords) {
      if (kw.length >= 3 && rawLower.includes(kw)) {
        score += kw.length >= 6 ? 14 : 9;
      }
    }

    // Token matches across title, keywords, and answer
    for (const tok of expandedTokens) {
      if (titleLower.includes(tok)) score += 7;
      if (chunk.keywords.some((kw) => kw === tok || kw.includes(tok) || (tok.length >= 4 && tok.includes(kw) && kw.length >= 4))) {
        score += 6;
      }
      if (answerLower.includes(tok)) score += 3;
    }

    if (score > bestScore) {
      secondScore = bestScore;
      secondChunk = bestChunk;
      bestScore = score;
      bestChunk = chunk;
    } else if (score > secondScore) {
      secondScore = score;
      secondChunk = chunk;
    }
  }

  if (!bestChunk || bestScore < 4) {
    return {
      text: `Here's a quick overview: ${SITE_CONFIG.name} is a ${SITE_CONFIG.currentRole} building multi-agent Gemini apps (iPreneur), Business Risk Assessment, MailOps, and GCP/Kubernetes CI/CD systems. Try asking about MailOps, iPreneur, Risk Assessment, Infopace, Rooman, Skills, Education, or Contact.`,
      links: [
        { label: 'Download Resume PDF', url: SITE_CONFIG.resumePdfPath, download: true },
        { label: 'GitHub', url: SITE_CONFIG.github },
      ],
    };
  }

  // Combine top 2 closely matched chunks when both are highly relevant and distinct
  if (
    secondChunk &&
    secondScore >= 10 &&
    secondScore >= bestScore * 0.72 &&
    secondChunk.id !== bestChunk.id &&
    !bestChunk.id.startsWith('all-')
  ) {
    const mergedLinks = [...(bestChunk.links ?? []), ...(secondChunk.links ?? [])].slice(0, 3);
    return {
      text: `${bestChunk.answer}\n\n${secondChunk.answer}`,
      links: mergedLinks.length > 0 ? mergedLinks : undefined,
    };
  }

  return {
    text: bestChunk.answer,
    links: bestChunk.links,
  };
}
