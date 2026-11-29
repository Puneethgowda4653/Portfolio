import { useEffect, useRef, useState } from 'react';
import { ArrowDownRight } from 'lucide-react';
import { SITE_CONFIG } from '../data/content';
import { ResumeDownloadMenu } from './ResumeDownloadMenu';
import { TechLogoMarquee } from './TechBadge';

const ROTATING_WORDS = ['resilient', 'autonomous', 'observable', 'effortless', 'reliable'];

const BELIEFS = [
  {
    title: 'Zero hand-off between AI & Cloud.',
    body: 'I build the multi-agent LLM pipeline, the FastAPI backend, and the Docker/Kubernetes CI/CD runtime together so nothing stalls in a notebook.',
    paperClass: 'paper-lined -rotate-1',
    proofLabel: '~2 min 12-Slide Deck',
    proofDetail: 'iPreneur multi-agent Gemini pipeline off the request path.',
    clip: false,
  },
  {
    title: 'Measure reliability in real numbers.',
    body: 'Validate inputs, add guardrails, and automate away manual cycles before anything reaches production users.',
    paperClass: 'paper-kraft rotate-1',
    proofLabel: '40% Less Manual Effort',
    proofDetail: 'Python/ML pipelines across 10K+ records & 50+ KPIs (+25% accuracy).',
    clip: true,
  },
  {
    title: 'Automate the boring deployment path.',
    body: 'Containerize early, ship with GitHub Actions, and trace failures across API, container, database, and cache layers.',
    paperClass: 'paper-graph -rotate-1',
    proofLabel: '-30% Deploy Issues · 40+ Staff',
    proofDetail: 'Docker + K8s at Rooman & Cloud Run HR portal at Infopace.',
    clip: false,
  },
];

export function HeroNotebook() {
  const [wordIndex, setWordIndex] = useState(0);
  const topPageRef = useRef<HTMLDivElement | null>(null);
  const bottomPageRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setWordIndex((prev) => (prev + 1) % ROTATING_WORDS.length);
    }, 2200);
    return () => window.clearInterval(timer);
  }, []);

  // Scroll-driven 3D notebook hinge unfold matching jackiezhang.co.za
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let rafId = 0;

    const updateFold = () => {
      rafId = 0;
      const y = window.scrollY;
      // Smoothly unfold bottom page between y=0 and y=700
      const progress = Math.min(Math.max(y / 650, 0), 1);

      if (topPageRef.current) {
        const topRotate = -3 - progress * 5; // -3deg -> -8deg
        topPageRef.current.style.transform = `perspective(3800px) rotateX(${topRotate.toFixed(2)}deg)`;
      }

      if (bottomPageRef.current) {
        // Starts slightly tilted forward (16deg), lays flat (~0deg) mid-scroll, tilts gently (-9deg) as it exits
        const bottomRotate = 16 - progress * 25;
        bottomPageRef.current.style.transform = `perspective(3200px) rotateX(${bottomRotate.toFixed(2)}deg)`;
      }
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(updateFold);
    };

    updateFold();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section id="top" className="relative mx-auto max-w-[1040px] px-4 pt-6 pb-14 sm:px-6">
      {/* Open Red Leather Engineering Notebook */}
      <div className="relative">
        {/* Decorative red bookmark ribbon tails extending off notebook edges */}
        <div
          aria-hidden="true"
          className="absolute top-[50%] -left-5 z-0 hidden h-10 w-20 -rotate-6 rounded-l-md bg-[#c24234] shadow-md sm:block"
        />
        <div
          aria-hidden="true"
          className="absolute top-[47%] -right-5 z-0 hidden h-16 w-12 rotate-6 rounded-r-md bg-[#c24234] shadow-md sm:block"
        />

        <div className="leather-cover relative z-10 rounded-[36px] p-3 shadow-[0_22px_56px_rgba(0,0,0,0.58)] sm:rounded-[48px] sm:p-5">
          {/* TOP NOTEBOOK PAGE (tilts slightly back at spine on scroll; z-30 without overflow-hidden so Resume dropdown opens cleanly over spine) */}
          <div
            ref={topPageRef}
            style={{ transformOrigin: '50% 100%' }}
            className="paper-graph relative z-30 rounded-t-[26px] rounded-b-[6px] border-t border-[#fff6ed]/70 px-6 py-8 text-[#171717] shadow-inner will-change-transform sm:rounded-t-[36px] sm:px-10 sm:py-10"
          >
            <div className="grid items-center gap-8 lg:grid-cols-12">
              {/* Left Narrative Column (7 cols) */}
              <div className="lg:col-span-7">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="font-hand text-[28px] leading-none text-[#e35342]">
                    {SITE_CONFIG.name}
                  </span>
                  <span className="font-mono-tech rounded-full border border-[#e35342]/40 bg-[#fffbf5] px-3 py-1 text-[11px] font-bold text-[#c24234]">
                    Open to AI · Cloud · DevOps
                  </span>
                </div>

                <p className="font-serif-display mt-3 text-[19px] text-[#57534e]">
                  AI Engineer &amp; Cloud Infrastructure Builder
                </p>

                <h1 className="font-serif-display mt-3 text-[38px] leading-[1.08] font-bold tracking-tight text-[#e35342] sm:text-[52px]">
                  Systems should feel{' '}
                  <button
                    key={wordIndex}
                    type="button"
                    onClick={() => setWordIndex((prev) => (prev + 1) % ROTATING_WORDS.length)}
                    title="Click to cycle"
                    className="font-hand animate-word-squash inline-block cursor-pointer text-[44px] font-normal text-[#171717] underline decoration-[#e35342]/60 decoration-wavy underline-offset-8 transition-transform hover:scale-105 sm:text-[58px]"
                  >
                    {ROTATING_WORDS[wordIndex]}
                  </button>
                </h1>

                <p className="mt-5 max-w-xl text-[16px] leading-[1.55] text-[#292524]">
                  Junior AI Engineer at <strong className="font-bold">Infopace</strong> (1.5+ yrs
                  production). Shipping multi-agent Gemini apps, FastAPI backends, and
                  Docker/Kubernetes deployments on GCP &amp; AWS.
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <a
                    href="#projects"
                    className="pin-focus inline-flex h-10 items-center gap-1.5 rounded-xl bg-[#e35342] px-4 text-[14px] font-bold text-[#fffbf5] shadow-xs transition hover:-translate-y-0.5 hover:bg-[#c24234]"
                  >
                    <span>Explore Cutting Mat</span>
                    <ArrowDownRight className="h-4 w-4" />
                  </a>

                  <ResumeDownloadMenu variant="hero" align="left" />
                </div>

                <div className="font-mono-tech mt-6 flex flex-wrap items-center gap-x-4 gap-y-1 text-[12px] text-[#57534e]">
                  <span>{SITE_CONFIG.location} · IST +5:30</span>
                  <span>•</span>
                  <span>Open to relocate across India</span>
                </div>
              </div>

              {/* Right Terracotta Sketch & Taped Polaroid Portrait (5 cols) */}
              <div className="relative flex justify-center lg:col-span-5">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 320 340"
                  className="pointer-events-none absolute -inset-3 h-[calc(100%+24px)] w-[calc(100%+24px)] text-[#e35342]/35"
                >
                  <rect
                    x="14"
                    y="16"
                    width="292"
                    height="306"
                    rx="18"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeDasharray="6 6"
                  />
                  <circle cx="42" cy="40" r="4" fill="currentColor" />
                  <circle cx="56" cy="40" r="4" fill="currentColor" />
                  <path
                    d="M24 275 Q 70 250, 95 280 T 165 275"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                  />
                </svg>

                {/* Taped Polaroid Portrait */}
                <div className="relative z-10 w-64 rotate-2 rounded-sm bg-[#fffbf5] p-3 pb-5 shadow-[0_12px_28px_rgba(23,23,23,0.22)] transition-transform duration-300 hover:scale-[1.02] hover:rotate-0 sm:w-72">
                  <div
                    aria-hidden="true"
                    className="absolute -top-3 left-1/2 h-6 w-20 -translate-x-1/2 -rotate-2 bg-[#e35342]/80 shadow-xs"
                  />
                  <div className="aspect-[4/4.6] overflow-hidden rounded-xs bg-[#171717]">
                    <img
                      src={SITE_CONFIG.portraits.slate}
                      alt={`${SITE_CONFIG.name} studio portrait`}
                      className="h-full w-full scale-[1.14] object-cover object-top"
                    />
                  </div>
                  <div className="mt-3 flex items-center justify-between px-1">
                    <span className="font-hand text-[22px] leading-none text-[#e35342]">
                      shipped in prod!
                    </span>
                    <span className="font-mono-tech text-[11px] font-bold text-[#57534e]">
                      v2.6
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* CENTER NOTEBOOK SPINE DIVIDER */}
          <div className="relative my-2 flex h-9 items-center justify-center rounded-md bg-[#c24234] px-6 shadow-inner">
            <div className="h-0.5 w-full border-t border-dashed border-[#f2e3cf]/40" />
            <span className="font-mono-tech absolute bg-[#c24234] px-3 text-[11px] font-bold tracking-widest text-[#f2e3cf] uppercase">
              Field Notes · 3 Principles I Build By
            </span>
          </div>

          {/* BOTTOM NOTEBOOK PAGE — 3D Hinged Fold-Open Page */}
          <div
            ref={bottomPageRef}
            style={{ transformOrigin: '50% 0%' }}
            className="paper-graph relative overflow-hidden rounded-t-[6px] rounded-b-[26px] border-b border-[#000000]/20 px-6 py-8 text-[#171717] will-change-transform sm:rounded-b-[36px] sm:px-10 sm:py-10"
          >
            <h2 className="font-serif-display text-[26px] font-bold text-[#e35342] sm:text-[32px]">
              3 things I engineer around
            </h2>

            <div className="mt-6 space-y-5">
              {BELIEFS.map((item, idx) => (
                <div key={item.title} className="grid items-center gap-4 lg:grid-cols-12">
                  <div
                    className={`relative rounded-xl border border-[#171717]/15 p-5 shadow-[0_6px_14px_rgba(23,23,23,0.09)] transition-transform duration-300 hover:rotate-0 lg:col-span-7 ${item.paperClass}`}
                  >
                    {item.clip && (
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 28 52"
                        className="absolute -top-4 right-5 h-10 w-6 text-[#78716c]"
                      >
                        <path
                          d="M14 4c-5 0-9 4-9 9v24c0 6.5 5 11 11 11s10-4.5 10-11V15c0-3.5-2.8-6-6-6s-6 2.5-6 6v19"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.4"
                          strokeLinecap="round"
                        />
                      </svg>
                    )}
                    <div className="flex items-baseline gap-2.5">
                      <span className="font-mono-tech text-[12px] font-bold text-[#e35342]">
                        0{idx + 1}.
                      </span>
                      <h3 className="font-serif-display text-[20px] font-bold text-[#171717]">
                        {item.title}
                      </h3>
                    </div>
                    <p className="mt-1.5 text-[14px] leading-[1.5] text-[#44403c]">{item.body}</p>
                  </div>

                  <div className="rounded-xl border border-dashed border-[#e35342]/60 bg-[#fffbf5]/90 p-4 lg:col-span-5">
                    <div className="font-hand text-[24px] leading-none text-[#e35342]">
                      {item.proofLabel}
                    </div>
                    <p className="mt-1.5 text-[13px] leading-[1.4] text-[#44403c]">
                      {item.proofDetail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Tech Logo Marquee resting on the dark desk right below the notebook */}
      <div className="mt-6">
        <TechLogoMarquee />
      </div>
    </section>
  );
}
