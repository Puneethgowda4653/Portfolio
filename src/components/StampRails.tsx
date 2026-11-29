import { useEffect, useRef, type ReactNode } from 'react';

type StampVariant = 'coral' | 'dark';

interface StampDef {
  id: string;
  label: string;
  variant: StampVariant;
  icon: (stroke: string) => ReactNode;
}

const STAMP_DEFINITIONS: StampDef[] = [
  {
    id: 'neural-diamond',
    label: 'Neural AI',
    variant: 'coral',
    icon: (stroke) => (
      <g stroke={stroke} strokeWidth="2.1" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="22,6 38,22 22,38 6,22" />
        <circle cx="22" cy="22" r="4" />
        <path d="M22 12v6M22 26v6M12 22h6M26 22h6" />
      </g>
    ),
  },
  {
    id: 'terminal-window',
    label: 'CLI / Automation',
    variant: 'dark',
    icon: (stroke) => (
      <g stroke={stroke} strokeWidth="2.1" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <rect x="7" y="9" width="30" height="24" rx="4" />
        <line x1="7" y1="16" x2="37" y2="16" />
        <circle cx="11.5" cy="12.5" r="1" fill={stroke} />
        <circle cx="15.5" cy="12.5" r="1" fill={stroke} />
        <polyline points="13,22 18,25.5 13,29" />
        <line x1="21" y1="29" x2="29" y2="29" />
      </g>
    ),
  },
  {
    id: 'k8s-helm',
    label: 'Kubernetes Cluster',
    variant: 'coral',
    icon: (stroke) => (
      <g stroke={stroke} strokeWidth="2.1" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="22,7 35,14.5 35,29.5 22,37 9,29.5 9,14.5" />
        <circle cx="22" cy="22" r="5" />
        <path d="M22 7v10M35 14.5l-8.5 5M35 29.5l-8.5-5M22 37V27M9 29.5l8.5-5M9 14.5l8.5 5" />
      </g>
    ),
  },
  {
    id: 'cloud-mesh',
    label: 'Cloud Infra',
    variant: 'dark',
    icon: (stroke) => (
      <g stroke={stroke} strokeWidth="2.1" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d="M13 30h19a6 6 0 0 0 1-11.9A8.5 8.5 0 0 0 16.5 16 6.5 6.5 0 0 0 13 30Z" />
        <circle cx="18" cy="24" r="1.4" fill={stroke} />
        <circle cx="26" cy="24" r="1.4" fill={stroke} />
        <line x1="19.5" y1="24" x2="24.5" y2="24" />
      </g>
    ),
  },
  {
    id: 'rag-stack',
    label: 'RAG Memory',
    variant: 'coral',
    icon: (stroke) => (
      <g stroke={stroke} strokeWidth="2.1" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <rect x="9" y="8" width="20" height="24" rx="2.5" />
        <path d="M14 14h10M14 19h10M14 24h6" />
        <circle cx="31" cy="29" r="5.5" fill="none" />
        <line x1="35" y1="33" x2="38.5" y2="36.5" />
      </g>
    ),
  },
  {
    id: 'git-seal',
    label: 'Git / CI/CD',
    variant: 'dark',
    icon: (stroke) => (
      <g stroke={stroke} strokeWidth="2.1" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="15" cy="12" r="3" />
        <circle cx="15" cy="32" r="3" />
        <circle cx="30" cy="18" r="3" />
        <path d="M15 15v14M15 26c0-5 15-3 15-5" />
      </g>
    ),
  },
  {
    id: 'spark-agent',
    label: 'Agentic Loops',
    variant: 'coral',
    icon: (stroke) => (
      <g stroke={stroke} strokeWidth="2.1" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 6c2 9 7 14 16 16-9 2-14 7-16 16-2-9-7-14-16-16 9-2 14-7 16-16Z" />
        <circle cx="22" cy="22" r="2.2" fill={stroke} />
      </g>
    ),
  },
  {
    id: 'brew-ship',
    label: 'Late-Night Shipping',
    variant: 'dark',
    icon: (stroke) => (
      <g stroke={stroke} strokeWidth="2.1" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d="M11 19h17v10a6 6 0 0 1-6 6h-5a6 6 0 0 1-6-6V19Z" />
        <path d="M28 21h3.5a3 3 0 0 1 0 6H28" />
        <path d="M16 10c-1 2 1 3 0 5M22 9c-1 2 1 3 0 5" />
      </g>
    ),
  },
];

// Permuted order on right rail mirrors jackiezhang.co.za asymmetric stamp rhythm
const RIGHT_ORDER = [3, 6, 1, 4, 7, 0, 5, 2];
const LEFT_STAMPS = Array.from({ length: 4 }, () => STAMP_DEFINITIONS).flat();
const RIGHT_STAMPS = Array.from({ length: 4 }, () =>
  RIGHT_ORDER.map((idx) => STAMP_DEFINITIONS[idx]),
).flat();

function PostageStamp({ stamp }: { stamp: StampDef }) {
  const isCoral = stamp.variant === 'coral';
  const strokeColor = isCoral ? '#171717' : '#e35342';

  return (
    <div
      title={stamp.label}
      className={`group relative flex h-[59px] w-[56px] shrink-0 items-center justify-center rounded-[5px] border transition-transform duration-300 hover:scale-105 ${
        isCoral
          ? 'border-[#b93d2e] bg-[#e35342] shadow-[0_3px_10px_rgba(227,83,66,0.22)]'
          : 'border-[#33302d] bg-[#1a1a1a] shadow-[0_3px_10px_rgba(0,0,0,0.4)]'
      }`}
    >
      {/* Subtle perforated corner notches */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-[3px] rounded-[3px] border border-dashed ${
          isCoral ? 'border-[#171717]/25' : 'border-[#e35342]/30'
        }`}
      />
      <svg viewBox="0 0 44 44" className="h-9 w-9" aria-hidden="true">
        {stamp.icon(strokeColor)}
      </svg>
    </div>
  );
}

export function StampRails() {
  const leftRailRef = useRef<HTMLDivElement | null>(null);
  const rightRailRef = useRef<HTMLDivElement | null>(null);
  const upFloatARef = useRef<HTMLDivElement | null>(null);
  const upFloatBRef = useRef<HTMLDivElement | null>(null);
  const downDieRef = useRef<HTMLDivElement | null>(null);
  const footBirdRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let rafId = 0;

    const applyParallax = () => {
      rafId = 0;
      const y = window.scrollY;
      // Modulate within a 488px seamless stamp period while translating 0.5x downward
      const stampOffset = (y * 0.42) % 488;
      if (leftRailRef.current) {
        leftRailRef.current.style.transform = `translate3d(0, ${stampOffset - 488}px, 0)`;
      }
      if (rightRailRef.current) {
        rightRailRef.current.style.transform = `translate3d(0, ${stampOffset - 488}px, 0)`;
      }
      if (upFloatARef.current) {
        upFloatARef.current.style.transform = `translate3d(0, ${-y * 0.08}px, 0)`;
      }
      if (upFloatBRef.current) {
        upFloatBRef.current.style.transform = `translate3d(0, ${-y * 0.1}px, 0) rotate(-6deg)`;
      }
      if (downDieRef.current) {
        downDieRef.current.style.transform = `translate3d(0, ${y * 0.07}px, 0) rotate(14deg)`;
      }
      if (footBirdRef.current) {
        footBirdRef.current.style.transform = `translate3d(0, ${-y * 0.04}px, 0) rotate(-8deg)`;
      }
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(applyParallax);
      }
    };

    applyParallax();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <>
      {/* Subtle fixed noise grain matching reference surface feel */}
      <div
        aria-hidden="true"
        className="noise-overlay pointer-events-none fixed inset-0 z-0"
      />

      {/* Left Fixed Viewport Stamp Rail (with 0.42x seamless scroll parallax) */}
      <aside
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-10 hidden h-screen w-[58px] overflow-hidden xl:block"
      >
        <div
          ref={leftRailRef}
          className="flex flex-col gap-[2px] will-change-transform"
        >
          {LEFT_STAMPS.map((stamp, idx) => (
            <PostageStamp key={`left-${stamp.id}-${idx}`} stamp={stamp} />
          ))}
        </div>
      </aside>

      {/* Right Fixed Viewport Stamp Rail (permuted order, 0.42x scroll parallax) */}
      <aside
        aria-hidden="true"
        className="pointer-events-none fixed top-0 right-0 z-10 hidden h-screen w-[58px] overflow-hidden xl:block"
      >
        <div
          ref={rightRailRef}
          className="flex flex-col gap-[2px] will-change-transform"
        >
          {RIGHT_STAMPS.map((stamp, idx) => (
            <PostageStamp key={`right-${stamp.id}-${idx}`} stamp={stamp} />
          ))}
        </div>
      </aside>

      {/* Margin Cream-Ink Editorial Doodles (Hero & Mid-page Parallax) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-0 hidden overflow-hidden xl:block"
        style={{ height: '100%' }}
      >
        {/* Top-left Hero doodle: Pour-over brew / late-night fuel */}
        <div
          ref={upFloatARef}
          className="absolute top-[520px] left-[76px] opacity-65 will-change-transform"
        >
          <svg width="96" height="130" viewBox="0 0 96 130" fill="none">
            <path
              d="M26 24h44l-8 34 10 42c1 4-2 8-6 8H30c-4 0-7-4-6-8l10-42-8-34Z"
              stroke="#f2e3cf"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <path d="M36 58h24" stroke="#e35342" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M40 12c-2 4 2 6 0 10M54 10c-2 4 2 6 0 10" stroke="#f2e3cf" strokeWidth="2" strokeLinecap="round" />
            <text x="27" y="92" fill="#f2e3cf" fontSize="10" fontFamily="monospace" opacity="0.8">
              CAFFEINE
            </text>
          </svg>
        </div>

        {/* Top-right Hero doodle: Neural node + noodle/prompt bowl */}
        <div
          ref={upFloatBRef}
          className="absolute top-[340px] right-[74px] opacity-70 will-change-transform"
        >
          <svg width="118" height="106" viewBox="0 0 118 106" fill="none">
            <rect x="14" y="16" width="88" height="58" rx="10" stroke="#f2e3cf" strokeWidth="2.2" />
            <line x1="14" y1="32" x2="102" y2="32" stroke="#f2e3cf" strokeWidth="2" />
            <circle cx="25" cy="24" r="2.2" fill="#e35342" />
            <circle cx="34" cy="24" r="2.2" fill="#f2e3cf" />
            <polyline points="28,46 38,53 28,60" stroke="#e35342" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
            <line x1="45" y1="60" x2="72" y2="60" stroke="#f2e3cf" strokeWidth="2.4" strokeLinecap="round" />
            <path d="M76 88l8-10 10 8" stroke="#f2e3cf" strokeWidth="1.8" strokeLinecap="round" opacity="0.6" />
          </svg>
        </div>

        {/* Mid-page Right Parallax Polyhedron / Cloud Mesh Node (+0.07x) */}
        <div
          ref={downDieRef}
          className="absolute top-[1320px] right-[76px] opacity-65 will-change-transform"
        >
          <svg width="116" height="120" viewBox="0 0 116 120" fill="none">
            <polygon
              points="58,8 102,34 102,86 58,112 14,86 14,34"
              stroke="#f2e3cf"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <polygon
              points="58,24 88,78 28,78"
              stroke="#e35342"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <line x1="58" y1="8" x2="58" y2="24" stroke="#f2e3cf" strokeWidth="1.8" />
            <line x1="14" y1="34" x2="28" y2="78" stroke="#f2e3cf" strokeWidth="1.8" />
            <line x1="102" y1="34" x2="88" y2="78" stroke="#f2e3cf" strokeWidth="1.8" />
            <text x="48" y="67" fill="#f2e3cf" fontSize="13" fontWeight="bold" fontFamily="monospace">
              20
            </text>
          </svg>
        </div>

        {/* Lower Left Margin Doodle: Server Blueprint / Folded Map */}
        <div
          ref={footBirdRef}
          className="absolute top-[1680px] left-[76px] opacity-60 will-change-transform"
        >
          <svg width="108" height="102" viewBox="0 0 108 102" fill="none">
            <path
              d="M12 24l26-10 30 10 26-10v58L68 82 38 72 12 82V24Z"
              stroke="#f2e3cf"
              strokeWidth="2.1"
              strokeLinejoin="round"
            />
            <line x1="38" y1="14" x2="38" y2="72" stroke="#f2e3cf" strokeWidth="1.8" strokeDasharray="4 4" />
            <line x1="68" y1="24" x2="68" y2="82" stroke="#f2e3cf" strokeWidth="1.8" strokeDasharray="4 4" />
            <path d="M22 44c16-10 30 14 58-2" stroke="#e35342" strokeWidth="2.2" strokeLinecap="round" strokeDasharray="5 4" />
            <circle cx="80" cy="42" r="4" fill="#e35342" />
          </svg>
        </div>
      </div>
    </>
  );
}
