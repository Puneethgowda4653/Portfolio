import { useEffect, useRef, type ReactNode } from 'react';

type StampVariant = 'coral' | 'dark';

interface StampDef {
  id: string;
  label: string;
  variant: StampVariant;
  icon: (ink: string, accentBg: string) => ReactNode;
}

// High-density woodcut / linocut inspired postage stamps (56x59px) matching reference rhythm
const STAMP_DEFINITIONS: StampDef[] = [
  {
    id: 'diamond-flora',
    label: 'Neural Constellations',
    variant: 'dark',
    icon: (ink) => (
      <g fill="none" stroke={ink} strokeLinecap="round" strokeLinejoin="round">
        <polygon points="22,3 41,22 22,41 3,22" strokeWidth="1.8" />
        <polygon points="22,7 37,22 22,37 7,22" strokeWidth="1" strokeDasharray="2 2" />
        <path d="M22 10c3 5 3 9 0 12-3-3-3-7 0-12Z" fill={ink} />
        <path d="M22 22c5-3 9-3 12 0-3 3-7 3-12 0Z" fill={ink} />
        <path d="M22 22c3 5 3 9 0 12-3-3-3-7 0-12Z" fill={ink} />
        <path d="M10 22c3-3 7-3 12 0-3 3-7 3-12 0Z" fill={ink} />
        <circle cx="22" cy="22" r="2.2" fill="#212121" />
      </g>
    ),
  },
  {
    id: 'browser-cursor',
    label: 'Production UI & Tools',
    variant: 'coral',
    icon: (ink, bg) => (
      <g>
        <rect x="6" y="7" width="32" height="29" rx="3" fill="none" stroke={ink} strokeWidth="2.2" />
        <line x1="6" y1="14" x2="38" y2="14" stroke={ink} strokeWidth="2" />
        <circle cx="10.5" cy="10.5" r="1.3" fill={ink} />
        <circle cx="15" cy="10.5" r="1.3" fill={ink} />
        <circle cx="19.5" cy="10.5" r="1.3" fill={ink} />
        <polygon points="16,18 30,24 23,26 26,33 22,34 19,27 15,30" fill={ink} stroke={bg} strokeWidth="0.8" />
      </g>
    ),
  },
  {
    id: 'owl-sentinel',
    label: 'Monitoring & Observability',
    variant: 'dark',
    icon: (ink) => (
      <g>
        <rect x="5" y="5" width="34" height="34" rx="4" fill="none" stroke={ink} strokeWidth="1.6" />
        <path d="M8 34c5-5 10-8 14-8s9 3 14 8" fill="none" stroke={ink} strokeWidth="1.8" />
        <path d="M15 30c-1-7 1-14 7-17 6 3 8 10 7 17H15Z" fill={ink} />
        <circle cx="19.5" cy="18.5" r="2.3" fill="#171717" />
        <circle cx="24.5" cy="18.5" r="2.3" fill="#171717" />
        <circle cx="19.5" cy="18.5" r="0.9" fill={ink} />
        <circle cx="24.5" cy="18.5" r="0.9" fill={ink} />
        <path d="M14 14l4 2M30 14l-4 2" stroke={ink} strokeWidth="2" strokeLinecap="round" />
      </g>
    ),
  },
  {
    id: 'terminal-crest',
    label: 'FastAPI & Linux Runtime',
    variant: 'coral',
    icon: (ink, bg) => (
      <g>
        <path d="M10 11h24v20c0 5-12 9-12 9s-12-4-12-9V11Z" fill={ink} />
        <polyline points="15,18 20,22 15,26" fill="none" stroke={bg} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        <line x1="22" y1="26" x2="29" y2="26" stroke={bg} strokeWidth="2.4" strokeLinecap="round" />
        <path d="M7 9l4 2M37 9l-4 2" stroke={ink} strokeWidth="2" strokeLinecap="round" />
      </g>
    ),
  },
  {
    id: 'cloud-bowl',
    label: 'Kubernetes Cluster',
    variant: 'dark',
    icon: (ink) => (
      <g>
        <circle cx="22" cy="22" r="16" fill="none" stroke={ink} strokeWidth="1.8" />
        <circle cx="22" cy="22" r="12.5" fill="none" stroke={ink} strokeWidth="1" strokeDasharray="2 2" />
        <polygon points="22,10 31,15.5 31,27.5 22,33 13,27.5 13,15.5" fill={ink} />
        <circle cx="22" cy="21.5" r="3.5" fill="#171717" />
        <path d="M22 10v8M31 15.5l-6 4M31 27.5l-6-4M22 33v-8M13 27.5l6-4M13 15.5l6 4" stroke="#171717" strokeWidth="1.5" />
      </g>
    ),
  },
  {
    id: 'wavy-glyph',
    label: 'Agentic Data Flows',
    variant: 'coral',
    icon: (ink) => (
      <g fill="none" stroke={ink} strokeWidth="2.4" strokeLinecap="round">
        <path d="M10 10c6 2 8-4 14-2s8 6 10 10" />
        <path d="M8 18c8-3 10 6 16 2s8-5 12 0" />
        <path d="M9 27c7 4 10-5 15-1s7 6 11 1" />
        <path d="M13 35c6-2 10 3 16 0" />
        <circle cx="31" cy="14" r="2.2" fill={ink} stroke="none" />
      </g>
    ),
  },
  {
    id: 'rag-scroll',
    label: 'RAG & Vector Knowledge',
    variant: 'dark',
    icon: (ink) => (
      <g>
        <path d="M11 8h18c3 0 5 2 5 5v20c0 3-2 5-5 5H11c-2 0-3-2-3-4V12c0-2 1-4 3-4Z" fill="none" stroke={ink} strokeWidth="2" />
        <path d="M13 15h14M13 20h14M13 25h9" stroke={ink} strokeWidth="2.2" strokeLinecap="round" />
        <circle cx="31" cy="30" r="6" fill="#171717" stroke={ink} strokeWidth="2" />
        <line x1="35" y1="34" x2="39" y2="38" stroke={ink} strokeWidth="2.4" strokeLinecap="round" />
      </g>
    ),
  },
  {
    id: 'botanical-sprout',
    label: 'Crafted With Care',
    variant: 'coral',
    icon: (ink) => (
      <g>
        <path d="M22 38V14" stroke={ink} strokeWidth="2.4" strokeLinecap="round" />
        <path d="M22 28c-8-1-12-7-10-13 6 1 10 6 10 13Z" fill={ink} />
        <path d="M22 23c8-1 12-7 10-13-6 1-10 6-10 13Z" fill={ink} />
        <circle cx="22" cy="9" r="3" fill={ink} />
        <path d="M12 37h20" stroke={ink} strokeWidth="2" strokeLinecap="round" />
      </g>
    ),
  },
];

// Permuted order on right rail mirrors jackiezhang.co.za asymmetric stamp rhythm
const RIGHT_ORDER = [2, 5, 1, 6, 3, 7, 0, 4];
const LEFT_STAMPS = Array.from({ length: 4 }, () => STAMP_DEFINITIONS).flat();
const RIGHT_STAMPS = Array.from({ length: 4 }, () =>
  RIGHT_ORDER.map((idx) => STAMP_DEFINITIONS[idx]),
).flat();

function PostageStamp({ stamp }: { stamp: StampDef }) {
  const isCoral = stamp.variant === 'coral';
  const ink = isCoral ? '#171717' : '#e35342';
  const bg = isCoral ? '#e35342' : '#191919';

  return (
    <div
      title={stamp.label}
      className={`group relative flex h-[59px] w-[56px] shrink-0 items-center justify-center rounded-[5px] border transition-transform duration-300 hover:scale-105 ${
        isCoral
          ? 'border-[#b93d2e] bg-[#e35342] shadow-[0_3px_10px_rgba(227,83,66,0.22)]'
          : 'border-[#33302d] bg-[#191919] shadow-[0_3px_10px_rgba(0,0,0,0.45)]'
      }`}
    >
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-[3px] rounded-[3px] border border-dashed ${
          isCoral ? 'border-[#171717]/25' : 'border-[#e35342]/30'
        }`}
      />
      <svg viewBox="0 0 44 44" className="h-10 w-10" aria-hidden="true">
        {stamp.icon(ink, bg)}
      </svg>
    </div>
  );
}

export function StampRails() {
  const leftRailRef = useRef<HTMLDivElement | null>(null);
  const rightRailRef = useRef<HTMLDivElement | null>(null);
  const coffeeRef = useRef<HTMLDivElement | null>(null);
  const dieRef = useRef<HTMLDivElement | null>(null);
  const birdTopRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let rafId = 0;

    const applyParallax = () => {
      rafId = 0;
      const y = window.scrollY;
      const stampOffset = (y * 0.42) % 488;
      if (leftRailRef.current) {
        leftRailRef.current.style.transform = `translate3d(0, ${stampOffset - 488}px, 0)`;
      }
      if (rightRailRef.current) {
        rightRailRef.current.style.transform = `translate3d(0, ${stampOffset - 488}px, 0)`;
      }
      if (coffeeRef.current) {
        coffeeRef.current.style.transform = `translate3d(0, ${-y * 0.08}px, 0) rotate(-4deg)`;
      }
      if (dieRef.current) {
        dieRef.current.style.transform = `translate3d(0, ${y * 0.08}px, 0) rotate(12deg)`;
      }
      if (birdTopRef.current) {
        birdTopRef.current.style.transform = `translate3d(0, ${-y * 0.09}px, 0) rotate(4deg)`;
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
      <div
        aria-hidden="true"
        className="noise-overlay pointer-events-none fixed inset-0 z-0"
      />

      {/* Left Fixed Viewport Stamp Rail */}
      <aside
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-10 hidden h-screen w-[58px] overflow-hidden xl:block"
      >
        <div ref={leftRailRef} className="flex flex-col gap-[2px] will-change-transform">
          {LEFT_STAMPS.map((stamp, idx) => (
            <PostageStamp key={`left-${stamp.id}-${idx}`} stamp={stamp} />
          ))}
        </div>
      </aside>

      {/* Right Fixed Viewport Stamp Rail */}
      <aside
        aria-hidden="true"
        className="pointer-events-none fixed top-0 right-0 z-10 hidden h-screen w-[58px] overflow-hidden xl:block"
      >
        <div ref={rightRailRef} className="flex flex-col gap-[2px] will-change-transform">
          {RIGHT_STAMPS.map((stamp, idx) => (
            <PostageStamp key={`right-${stamp.id}-${idx}`} stamp={stamp} />
          ))}
        </div>
      </aside>

      {/* Margin Woodcut Chalk Illustrations (mix-blend-screen on the transformed wrapper itself blends directly onto #212121) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 hidden overflow-hidden xl:block"
        style={{ height: '100%' }}
      >
        {/* Top-left Hero margin: Pour-over Coffee Carafe & Steaming Mug */}
        <div
          ref={coffeeRef}
          className="mix-blend-screen absolute top-[480px] left-[68px] w-[126px] will-change-transform"
        >
          <img
            src="/images/art-margin-coffee.jpg"
            alt=""
            className="h-auto w-full"
          />
        </div>

        {/* Upper-right Hero margin: Perched Woodcut Songbird */}
        <div
          ref={birdTopRef}
          className="mix-blend-screen absolute top-[260px] right-[68px] w-[122px] will-change-transform"
        >
          <img
            src="/images/art-margin-bird.jpg"
            alt=""
            className="h-auto w-full"
          />
        </div>

        {/* Mid-right Hero/Margin Parallax D20 Polyhedron */}
        <div
          ref={dieRef}
          className="mix-blend-screen absolute top-[880px] right-[68px] w-[122px] will-change-transform"
        >
          <img
            src="/images/art-margin-d20.jpg"
            alt=""
            className="h-auto w-full"
          />
        </div>
      </div>
    </>
  );
}
