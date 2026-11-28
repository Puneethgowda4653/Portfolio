import {
  siAnsible,
  siArgo,
  siCelery,
  siClaudecode,
  siCursor,
  siDocker,
  siExpress,
  siFastapi,
  siFirebase,
  siFlask,
  siGit,
  siGithub,
  siGithubactions,
  siGitlab,
  siGnubash,
  siGooglecloud,
  siGooglegemini,
  siGrafana,
  siHelm,
  siHuggingface,
  siJavascript,
  siJenkins,
  siKubernetes,
  siLangchain,
  siLinux,
  siMongodb,
  siMysql,
  siNginx,
  siNodedotjs,
  siNumpy,
  siPandas,
  siPostgresql,
  siPrometheus,
  siPython,
  siPytorch,
  siReact,
  siRedis,
  siScikitlearn,
  siSqlite,
  siSupabase,
  siTailwindcss,
  siTensorflow,
  siTerraform,
  siTypescript,
  siVercel,
  type SimpleIcon,
} from 'simple-icons';
import {
  Activity,
  Bot,
  Boxes,
  BrainCircuit,
  Cloud,
  Database,
  FileCode2,
  Network,
  ShieldCheck,
  Sparkles,
  Terminal,
  Workflow,
} from 'lucide-react';

interface IconEntry {
  icon?: SimpleIcon;
  customSvg?: 'aws' | 'openai' | 'playwright';
}

const ICON_RULES: { match: string[]; entry: IconEntry }[] = [
  { match: ['python'], entry: { icon: siPython } },
  { match: ['fastapi'], entry: { icon: siFastapi } },
  { match: ['flask'], entry: { icon: siFlask } },
  { match: ['docker'], entry: { icon: siDocker } },
  { match: ['kubernetes', 'k8s'], entry: { icon: siKubernetes } },
  { match: ['helm'], entry: { icon: siHelm } },
  { match: ['terraform'], entry: { icon: siTerraform } },
  { match: ['ansible'], entry: { icon: siAnsible } },
  { match: ['gcp', 'cloud run', 'google cloud'], entry: { icon: siGooglecloud } },
  { match: ['firebase'], entry: { icon: siFirebase } },
  { match: ['aws', 'ec2', 's3'], entry: { customSvg: 'aws' } },
  { match: ['github actions'], entry: { icon: siGithubactions } },
  { match: ['github'], entry: { icon: siGithub } },
  { match: ['gitlab'], entry: { icon: siGitlab } },
  { match: ['jenkins'], entry: { icon: siJenkins } },
  { match: ['argocd', 'argo'], entry: { icon: siArgo } },
  { match: ['prometheus'], entry: { icon: siPrometheus } },
  { match: ['grafana'], entry: { icon: siGrafana } },
  { match: ['postgresql', 'postgres'], entry: { icon: siPostgresql } },
  { match: ['mongodb'], entry: { icon: siMongodb } },
  { match: ['redis'], entry: { icon: siRedis } },
  { match: ['supabase'], entry: { icon: siSupabase } },
  { match: ['mysql'], entry: { icon: siMysql } },
  { match: ['sqlite'], entry: { icon: siSqlite } },
  { match: ['react'], entry: { icon: siReact } },
  { match: ['tailwind'], entry: { icon: siTailwindcss } },
  { match: ['typescript'], entry: { icon: siTypescript } },
  { match: ['javascript'], entry: { icon: siJavascript } },
  { match: ['node.js', 'node'], entry: { icon: siNodedotjs } },
  { match: ['express'], entry: { icon: siExpress } },
  { match: ['celery'], entry: { icon: siCelery } },
  { match: ['nginx'], entry: { icon: siNginx } },
  { match: ['linux'], entry: { icon: siLinux } },
  { match: ['bash', 'shell'], entry: { icon: siGnubash } },
  { match: ['pytorch'], entry: { icon: siPytorch } },
  { match: ['tensorflow'], entry: { icon: siTensorflow } },
  { match: ['scikit-learn'], entry: { icon: siScikitlearn } },
  { match: ['pandas'], entry: { icon: siPandas } },
  { match: ['numpy'], entry: { icon: siNumpy } },
  { match: ['langchain'], entry: { icon: siLangchain } },
  { match: ['gemini'], entry: { icon: siGooglegemini } },
  { match: ['openai'], entry: { customSvg: 'openai' } },
  { match: ['hugging face'], entry: { icon: siHuggingface } },
  { match: ['claude'], entry: { icon: siClaudecode } },
  { match: ['cursor'], entry: { icon: siCursor } },
  { match: ['playwright'], entry: { customSvg: 'playwright' } },
  { match: ['vercel'], entry: { icon: siVercel } },
  { match: ['git'], entry: { icon: siGit } },
];

function resolveEntry(label: string): IconEntry | null {
  const lower = label.toLowerCase();
  for (const rule of ICON_RULES) {
    if (rule.match.some((m) => lower.includes(m))) return rule.entry;
  }
  return null;
}

export function TechLogo({ name, className = 'h-3.5 w-3.5' }: { name: string; className?: string }) {
  const found = resolveEntry(name);

  if (found?.icon) {
    const hex = found.icon.hex.toUpperCase();
    const isMonochrome = hex === '000000' || hex === '181717' || hex === 'FFFFFF';
    const isYellow = hex === 'F7DF1E' || hex === 'FFD21E';
    return (
      <svg
        role="img"
        aria-hidden="true"
        viewBox="0 0 24 24"
        className={`shrink-0 ${
          isMonochrome
            ? 'fill-[#1C1F24] dark:fill-[#f3f4f6]'
            : isYellow
              ? 'fill-[#ca8a04] dark:fill-[#facc15]'
              : ''
        } ${className}`}
        fill={isMonochrome || isYellow ? undefined : `#${hex}`}
      >
        <path d={found.icon.path} />
      </svg>
    );
  }

  if (found?.customSvg === 'aws') {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24" className={`shrink-0 ${className}`} fill="none">
        <path
          d="M6.5 14.5C9.8 17 14.5 17.1 18.2 14.8M16.8 13.7L18.9 14.4L18.3 16.5"
          stroke="#F59E0B"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M6.2 11.2L7.7 6.5H9.1L10.6 11.2M6.8 9.7H10M11.7 6.5L12.7 11.2L13.9 7.3L15.1 11.2L16.1 6.5"
          className="stroke-[#1C1F24] dark:stroke-[#f3f4f6]"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (found?.customSvg === 'openai') {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24" className={`shrink-0 ${className}`} fill="none">
        <circle cx="12" cy="12" r="8.5" stroke="#10A37F" strokeWidth="1.8" />
        <path
          d="M12 6.5V17.5M7.2 9.2L16.8 14.8M16.8 9.2L7.2 14.8"
          stroke="#10A37F"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (found?.customSvg === 'playwright') {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24" className={`shrink-0 ${className}`} fill="none">
        <rect x="3" y="5" width="18" height="14" rx="3" stroke="#2EAD33" strokeWidth="1.8" />
        <path d="M8 10L10.5 12L8 14M12.5 14H16" stroke="#e60023" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    );
  }

  const lower = name.toLowerCase();
  if (lower.includes('agent') || lower.includes('llm') || lower.includes('rag')) {
    return <Bot className={`shrink-0 text-[#6845ab] dark:text-[#c4b5fd] ${className}`} />;
  }
  if (lower.includes('logging') || lower.includes('triage') || lower.includes('nlp')) {
    return <Activity className={`shrink-0 text-[#e60023] ${className}`} />;
  }
  if (lower.includes('faiss') || lower.includes('vector') || lower.includes('llamaindex')) {
    return <Database className={`shrink-0 text-[#103c25] dark:text-[#6ee7b7] ${className}`} />;
  }
  if (lower.includes('oauth') || lower.includes('explainable')) {
    return <ShieldCheck className={`shrink-0 text-[#103c25] dark:text-[#6ee7b7] ${className}`} />;
  }
  if (lower.includes('ci/cd') || lower.includes('orchestration')) {
    return <Workflow className={`shrink-0 text-[#6845ab] dark:text-[#c4b5fd] ${className}`} />;
  }
  if (lower.includes('rest') || lower.includes('api')) {
    return <FileCode2 className={`shrink-0 text-[#62625b] dark:text-[#a1a1aa] ${className}`} />;
  }
  if (lower.includes('cloud')) {
    return <Cloud className={`shrink-0 text-[#435ee5] dark:text-[#93c5fd] ${className}`} />;
  }
  if (lower.includes('ml')) {
    return <BrainCircuit className={`shrink-0 text-[#7e238b] dark:text-[#f0abfc] ${className}`} />;
  }
  if (lower.includes('load') || lower.includes('network')) {
    return <Network className={`shrink-0 text-[#62625b] dark:text-[#a1a1aa] ${className}`} />;
  }
  if (lower.includes('pptx')) {
    return <Boxes className={`shrink-0 text-[#e60023] ${className}`} />;
  }
  return lower.includes('cli') ? (
    <Terminal className={`shrink-0 text-[#62625b] dark:text-[#a1a1aa] ${className}`} />
  ) : (
    <Sparkles className={`shrink-0 text-[#6845ab] dark:text-[#c4b5fd] ${className}`} />
  );
}

interface TechBadgeProps {
  label: string;
  highlighted?: boolean;
  dimmed?: boolean;
  tone?: 'canvas' | 'cream';
  logoClassName?: string;
}

export function TechBadge({
  label,
  highlighted = false,
  dimmed = false,
  tone = 'cream',
  logoClassName = 'h-3.5 w-3.5',
}: TechBadgeProps) {
  const baseClass = highlighted
    ? 'bg-[#e60023] text-[#ffffff]'
    : dimmed
      ? 'bg-[#f6f6f3] text-[#91918c] opacity-50 dark:bg-[#1a1c20] dark:text-[#71717a]'
      : tone === 'canvas'
        ? 'border border-[#e5e5e0] bg-[#ffffff] text-[#000000] dark:border-[#2a2d35] dark:bg-[#1f2228] dark:text-[#f3f4f6]'
        : 'bg-[#f6f6f3] text-[#000000] dark:bg-[#1f2228] dark:text-[#f3f4f6]';

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[12px] leading-none font-semibold transition-colors ${baseClass}`}
    >
      <TechLogo name={label} className={logoClassName} />
      <span>{label}</span>
    </span>
  );
}

const MARQUEE_STACK = [
  'Python',
  'Google Gemini',
  'FastAPI',
  'LangChain',
  'Docker',
  'Kubernetes',
  'GCP Cloud Run',
  'AWS',
  'GitHub Actions',
  'Terraform',
  'Prometheus',
  'Grafana',
  'PostgreSQL',
  'MongoDB',
  'Redis',
  'React',
  'TypeScript',
  'PyTorch',
  'Claude Code',
  'Cursor',
];

export function TechLogoMarquee() {
  const doubled = [...MARQUEE_STACK, ...MARQUEE_STACK];
  return (
    <div className="relative overflow-hidden rounded-[16px] bg-[#f6f6f3] py-3 dark:bg-[#1a1c20]">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-[#f6f6f3] to-transparent dark:from-[#1a1c20]" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-[#f6f6f3] to-transparent dark:from-[#1a1c20]" />

      <div className="flex w-max animate-[marquee_38s_linear_infinite] items-center gap-2 px-4 hover:[animation-play-state:paused]">
        {doubled.map((item, idx) => (
          <div
            key={`${item}-${idx}`}
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#ffffff] px-3.5 py-2 text-[13px] font-semibold text-[#000000] dark:bg-[#24272f] dark:text-[#f3f4f6]"
          >
            <TechLogo name={item} className="h-4 w-4" />
            <span>{item}</span>
          </div>
        ))}
      </div>
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  );
}
