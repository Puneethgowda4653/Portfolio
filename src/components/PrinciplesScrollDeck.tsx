import { useEffect, useRef, useState } from 'react';

interface StickyNoteCard {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  highlight: string;
  paperClass: string;
  hasClip?: boolean;
}

const STICKY_NOTES: StickyNoteCard[] = [
  {
    id: 'clarity',
    tag: '01 // CLARITY',
    title: 'Multi-Agent AI That Ships',
    subtitle:
      'Break vague goals into verifiable tool calls, retries, and clean async queues off the user request path.',
    highlight: '~2 min 12-slide decks · +25% data accuracy',
    paperClass: 'paper-lined',
  },
  {
    id: 'empower',
    tag: '02 // EMPOWER',
    title: 'Cloud & Kubernetes Scale',
    subtitle:
      'Containerize early with Docker, Terraform IaC, and Cloud Run / AWS EKS so rollouts never depend on guesswork.',
    highlight: '-30% deployment friction · 40+ active staff',
    paperClass: 'paper-graph',
  },
  {
    id: 'moments',
    tag: '03 // CRAFT',
    title: 'Zero-Handoff Ownership',
    subtitle:
      'Bridge React frontends, FastAPI services, Redis caches, and GitHub Actions CI/CD inside one cohesive loop.',
    highlight: '40% manual effort reduced · 10K+ records',
    paperClass: 'paper-kraft',
    hasClip: true,
  },
];

const FLANKING_LEFT = [
  {
    id: 'snap-1',
    badge: 'iPreneur Studio',
    title: 'Async LangGraph + Gemini Worker Pool',
    detail: 'Streams stage telemetry over SSE while composing branded investor decks.',
    tilt: '-rotate-2',
  },
  {
    id: 'snap-2',
    badge: 'InfoPace HR Ops',
    title: 'Cloud Run Containerized Service',
    detail: 'Serving 40+ employees with automated RBAC, attendance workflows & zero downtime.',
    tilt: 'rotate-2',
  },
  {
    id: 'snap-3',
    badge: 'GTM Strategy Engine',
    title: '211-Chunk Brand + Playbook RAG',
    detail: 'Deterministic PDF export & ChromaDB retrieval grounded in verified positioning.',
    tilt: '-rotate-1',
  },
];

const FLANKING_RIGHT = [
  {
    id: 'snap-4',
    badge: 'MailOps Platform',
    title: 'SMTP + Gmail OAuth Worker Queue',
    detail: 'Exponential backoff, bounce tracking, and Supabase audit logs at scale.',
    tilt: 'rotate-2',
  },
  {
    id: 'snap-5',
    badge: 'Rooman Infra',
    title: 'Docker + K8s + GitHub Actions',
    detail: 'Reusable CI/CD pipelines cutting environment drift and manual handoffs by 30%.',
    tilt: '-rotate-2',
  },
  {
    id: 'snap-6',
    badge: 'Risk Platform',
    title: 'AI Compliance & Financial Grader',
    detail: 'Automated scoring across 50+ KPIs with exportable PDF/CSV risk audits.',
    tilt: 'rotate-1',
  },
];

export function PrinciplesScrollDeck() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [activeStage, setActiveStage] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let rafId = 0;

    const updateStage = () => {
      rafId = 0;
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const totalTravel = Math.max(rect.height - window.innerHeight * 0.55, 1);
      const passed = Math.min(Math.max(-rect.top + window.innerHeight * 0.25, 0), totalTravel);
      const ratio = passed / totalTravel;

      const nextStage = ratio < 0.34 ? 0 : ratio < 0.68 ? 1 : 2;
      setActiveStage((prev) => (prev === nextStage ? prev : nextStage));
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(updateStage);
    };

    updateStage();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Engineering principles scroll showcase"
      className="relative mx-auto max-w-[1160px] px-4 py-12 sm:px-8 lg:py-20"
    >
      <div className="mb-8 text-center">
        <p className="font-mono-tech text-xs font-bold uppercase tracking-[0.2em] text-[#e35342]">
          Field Mechanics // Scroll Deck
        </p>
        <h2 className="mt-1.5 font-serif-display text-3xl font-bold text-[#fffbf5] sm:text-4xl">
          How production systems come together
        </h2>
      </div>

      {/* Desktop 3-Column Sticky Deck + Flanking Snapshot Cards */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
        {/* Left Flanking Snapshot Column */}
        <div className="space-y-8 lg:col-span-4 lg:space-y-24 lg:pt-4">
          {FLANKING_LEFT.map((card, idx) => (
            <div
              key={card.id}
              onMouseEnter={() => setActiveStage(idx)}
              className={`sticker-card cursor-default rounded-2xl p-4 text-[#171717] transition-all duration-500 ${card.tilt} ${
                activeStage === idx
                  ? 'scale-[1.03] ring-2 ring-[#e35342] ring-offset-2 ring-offset-[#212121]'
                  : 'opacity-85 hover:opacity-100'
              }`}
            >
              <span className="inline-block rounded-full bg-[#e35342]/15 px-2.5 py-0.5 font-mono-tech text-[10px] font-bold uppercase tracking-wider text-[#c24234]">
                {card.badge}
              </span>
              <h3 className="mt-2 font-serif-display text-lg font-bold text-[#171717]">
                {card.title}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[#444]">{card.detail}</p>
            </div>
          ))}
        </div>

        {/* Center Sticky 3D Flipping Paper Deck (pins at top-28 while sides scroll past) */}
        <div className="lg:sticky lg:top-28 lg:col-span-4">
          <div className="relative mx-auto h-[320px] w-full max-w-[340px]">
            {STICKY_NOTES.map((note, idx) => {
              const offsetFromActive = (idx - activeStage + 3) % 3;
              // 0 = active front card, 1 = slightly peeking right/rotated, 2 = peeking left/tucked
              let transformStyle = '';
              let zIndex = 10;
              let opacity = 1;

              if (offsetFromActive === 0) {
                transformStyle = 'perspective(1100px) translate3d(0px, 0px, 0px) rotate(0deg) rotateX(0deg) scale(1.03)';
                zIndex = 30;
                opacity = 1;
              } else if (offsetFromActive === 1) {
                transformStyle = 'perspective(1100px) translate3d(14px, 18px, 0px) rotate(4.5deg) rotateX(-6deg) scale(0.95)';
                zIndex = 20;
                opacity = 0.92;
              } else {
                transformStyle = 'perspective(1100px) translate3d(-14px, 26px, 0px) rotate(-5deg) rotateX(-10deg) scale(0.91)';
                zIndex = 10;
                opacity = 0.85;
              }

              return (
                <button
                  key={note.id}
                  type="button"
                  onClick={() => setActiveStage(idx)}
                  style={{
                    transform: transformStyle,
                    zIndex,
                    opacity,
                  }}
                  className={`${note.paperClass} absolute inset-0 flex cursor-pointer flex-col justify-between rounded-2xl border-2 border-[#d4c4b0] p-6 text-left text-[#171717] shadow-[0_18px_40px_rgba(0,0,0,0.45)] transition-all duration-500 ease-out`}
                >
                  {note.hasClip && (
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 28 52"
                      className="absolute -top-4 right-5 h-10 w-6 text-[#57534e]"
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

                  <div>
                    <span className="font-mono-tech text-[11px] font-bold uppercase tracking-[0.18em] text-[#c24234]">
                      {note.tag}
                    </span>
                    <h3 className="mt-2 font-serif-display text-2xl font-bold leading-snug text-[#171717]">
                      {note.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#333]">{note.subtitle}</p>
                  </div>

                  <div className="border-t border-[#171717]/15 pt-3">
                    <p className="font-hand text-xl text-[#e35342]">{note.highlight}</p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Interactive stage dots */}
          <div className="mt-10 flex items-center justify-center gap-2">
            {STICKY_NOTES.map((note, idx) => (
              <button
                key={note.id}
                type="button"
                onClick={() => setActiveStage(idx)}
                aria-label={`Show principle ${idx + 1}: ${note.title}`}
                className={`h-2.5 cursor-pointer rounded-full transition-all ${
                  activeStage === idx
                    ? 'w-8 bg-[#e35342]'
                    : 'w-2.5 bg-[#f2e3cf]/30 hover:bg-[#f2e3cf]/60'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Right Flanking Snapshot Column */}
        <div className="space-y-8 lg:col-span-4 lg:space-y-24 lg:pt-12">
          {FLANKING_RIGHT.map((card, idx) => (
            <div
              key={card.id}
              onMouseEnter={() => setActiveStage(idx)}
              className={`sticker-card cursor-default rounded-2xl p-4 text-[#171717] transition-all duration-500 ${card.tilt} ${
                activeStage === idx
                  ? 'scale-[1.03] ring-2 ring-[#e35342] ring-offset-2 ring-offset-[#212121]'
                  : 'opacity-85 hover:opacity-100'
              }`}
            >
              <span className="inline-block rounded-full bg-[#171717]/10 px-2.5 py-0.5 font-mono-tech text-[10px] font-bold uppercase tracking-wider text-[#171717]">
                {card.badge}
              </span>
              <h3 className="mt-2 font-serif-display text-lg font-bold text-[#171717]">
                {card.title}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[#444]">{card.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
