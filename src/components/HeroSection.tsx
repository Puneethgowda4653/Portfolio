import { Github, Linkedin, Mail } from 'lucide-react';
import { ROLE_PROFILES, SITE_CONFIG, type RoleLens } from '../data/content';
import { ResumeDownloadMenu } from './ResumeDownloadMenu';
import { TechLogoMarquee } from './TechBadge';

interface HeroSectionProps {
  activeLens: RoleLens;
  onChangeLens: (lens: RoleLens) => void;
  onPauseLoop: (paused: boolean) => void;
}

export function HeroSection({ activeLens, onChangeLens, onPauseLoop }: HeroSectionProps) {
  const activeProfile = ROLE_PROFILES[activeLens];
  const lensKeys = Object.keys(ROLE_PROFILES) as RoleLens[];

  return (
    <section
      id="top"
      className="scroll-mt-16 bg-[#fbfbf9] pt-5 pb-14 transition-colors sm:pt-7 dark:bg-[#14161a]"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
        {/* Top Row: Clean Sliding Role Pill Bar + Open to Opportunities Badge */}
        <div
          onMouseEnter={() => onPauseLoop(true)}
          onMouseLeave={() => onPauseLoop(false)}
          className="mb-5 flex flex-wrap items-center justify-between gap-3"
        >
          <div className="inline-flex flex-wrap items-center gap-1 rounded-full bg-[#f6f6f3] p-1 dark:bg-[#1f2228]">
            {lensKeys.map((lensKey) => {
              const isSelected = activeLens === lensKey;
              return (
                <button
                  key={lensKey}
                  type="button"
                  onClick={() => onChangeLens(lensKey)}
                  className={`pin-focus relative rounded-full px-4 py-2 text-[13px] leading-none font-bold transition-all duration-300 ${
                    isSelected
                      ? 'bg-[#ffffff] text-[#000000] ring-1 ring-[#dadad3] dark:bg-[#2b2f38] dark:text-[#ffffff] dark:ring-[#3e434f]'
                      : 'text-[#62625b] hover:text-[#000000] dark:text-[#9ca3af] dark:hover:text-[#ffffff]'
                  }`}
                >
                  {ROLE_PROFILES[lensKey].shortLabel}
                </button>
              );
            })}
          </div>

          <span className="inline-flex items-center gap-2 rounded-full bg-[#c7f0da] px-3.5 py-1.5 text-[12px] leading-none font-bold text-[#103c25] dark:bg-[#123824] dark:text-[#86efac]">
            <span className="h-2 w-2 rounded-full bg-[#103c25] dark:bg-[#4ade80]" />
            Open to opportunities: {SITE_CONFIG.targetRoles.join(' · ')}
          </span>
        </div>

        {/* Asymmetric Split: Left Narrative (higher alignment) + Right 4-Portrait Collage */}
        <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Narrative (6 cols) */}
          <div className="lg:col-span-6 lg:pt-4">
            <p className="text-[14px] font-bold text-[#e60023] dark:text-[#ff4d67]">
              {SITE_CONFIG.name} — {SITE_CONFIG.title}
            </p>

            {/* Smooth Single-Slide Transition (no clipped adjacent text) */}
            <div className="mt-2.5 overflow-hidden">
              <div
                key={activeLens}
                className="animate-[heroSlide_0.32s_cubic-bezier(0.22,1,0.36,1)]"
              >
                <p className="mb-2 text-[13px] font-semibold text-[#62625b] dark:text-[#9ca3af]">
                  {activeProfile.eyebrow}
                </p>
                <h1 className="font-pin-display text-[40px] leading-[1.08] font-semibold tracking-[-1.2px] text-[#000000] sm:text-[54px] lg:text-[64px] dark:text-[#ffffff]">
                  {activeProfile.headline}
                </h1>
                <p className="mt-4 max-w-[540px] text-[16px] leading-[1.45] text-[#33332e] dark:text-[#d1d5db]">
                  {activeProfile.summary}
                </p>
              </div>
              <style>{`
                @keyframes heroSlide {
                  from { opacity: 0; transform: translateX(16px); }
                  to { opacity: 1; transform: translateX(0); }
                }
              `}</style>
            </div>

            {/* 3 Required CTA Buttons: View Projects, Download Resume, Contact Me */}
            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              <a
                href="#projects"
                className="pin-focus inline-flex h-10 items-center justify-center rounded-[16px] bg-[#e60023] px-4 text-[14px] leading-none font-bold text-[#ffffff] transition-colors hover:bg-[#cc001f]"
              >
                View Projects
              </a>

              <ResumeDownloadMenu variant="hero" align="left" />

              <a
                href="#contact"
                className="pin-focus inline-flex h-10 items-center justify-center rounded-[16px] bg-[#f6f6f3] px-4 text-[14px] leading-none font-bold text-[#000000] transition-colors hover:bg-[#e5e5e0] dark:bg-[#1f2228] dark:text-[#f3f4f6] dark:hover:bg-[#2b2f38]"
              >
                Contact Me
              </a>
            </div>

            {/* Social Icons: GitHub, LinkedIn, Email + Current Role */}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#dadad3] pt-4 dark:border-[#2a2d35]">
              <div className="flex items-center gap-2">
                <a
                  href={SITE_CONFIG.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub profile"
                  className="pin-focus inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#f6f6f3] text-[#000000] transition-colors hover:bg-[#e5e5e0] dark:bg-[#1f2228] dark:text-[#ffffff] dark:hover:bg-[#2b2f38]"
                >
                  <Github className="h-4 w-4" />
                </a>
                <a
                  href={SITE_CONFIG.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn profile"
                  className="pin-focus inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#f6f6f3] text-[#000000] transition-colors hover:bg-[#e5e5e0] dark:bg-[#1f2228] dark:text-[#ffffff] dark:hover:bg-[#2b2f38]"
                >
                  <Linkedin className="h-4 w-4" />
                </a>
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  aria-label="Send email"
                  className="pin-focus inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#f6f6f3] text-[#000000] transition-colors hover:bg-[#e5e5e0] dark:bg-[#1f2228] dark:text-[#ffffff] dark:hover:bg-[#2b2f38]"
                >
                  <Mail className="h-4 w-4" />
                </a>
                <span className="ml-2 text-[13px] font-medium text-[#62625b] dark:text-[#9ca3af]">
                  {SITE_CONFIG.location} · {SITE_CONFIG.currentRole}
                </span>
              </div>
            </div>
            <span className="sr-only">{activeProfile.eyebrow}</span>
          </div>

          {/* Right Staggered 4-Portrait Masonry Collage */}
          <div className="lg:col-span-6">
            <div className="grid grid-cols-2 gap-2">
              <div className="space-y-2">
                <div className="relative overflow-hidden rounded-[32px] bg-[#f6f6f3] dark:bg-[#1f2228]">
                  <img
                    src={SITE_CONFIG.portraits.slate}
                    alt={`${SITE_CONFIG.name} studio portrait`}
                    className="aspect-[3/4] w-full scale-[1.15] object-cover object-top"
                  />
                  <span className="absolute top-3 left-3 rounded-full bg-[#ffffff] px-3 py-1.5 text-[12px] leading-none font-bold text-[#000000]">
                    Junior AI Engineer
                  </span>
                  <div className="absolute bottom-3 left-3 flex items-center gap-2 rounded-full bg-[#ffffff] py-1 pr-3 pl-1">
                    <img
                      src={SITE_CONFIG.portraits.circle}
                      alt={SITE_CONFIG.name}
                      className="h-6 w-6 rounded-full object-cover object-top"
                    />
                    <span className="text-[12px] font-bold text-[#000000]">
                      {SITE_CONFIG.name}
                    </span>
                  </div>
                </div>

                <div className="relative overflow-hidden rounded-[16px] bg-[#f6f6f3] dark:bg-[#1f2228]">
                  <img
                    src={SITE_CONFIG.portraits.crimson}
                    alt={`${SITE_CONFIG.name} formal suit portrait`}
                    className="aspect-[4/3] w-full scale-[1.15] object-cover object-top"
                  />
                  <span className="absolute bottom-3 left-3 rounded-full bg-[#ffffff] px-3 py-1.5 text-[12px] leading-none font-bold text-[#000000]">
                    40+ Staff Off Paper
                  </span>
                </div>
              </div>

              <div className="space-y-2 pt-5">
                <div className="relative overflow-hidden rounded-[16px] bg-[#f6f6f3] dark:bg-[#1f2228]">
                  <img
                    src={SITE_CONFIG.portraits.circle}
                    alt={`${SITE_CONFIG.name} formal headshot`}
                    className="aspect-square w-full scale-[1.06] object-cover object-top"
                  />
                  <span className="absolute top-3 left-3 rounded-full bg-[#ffffff] px-3 py-1.5 text-[12px] leading-none font-bold text-[#000000]">
                    GCP &amp; Kubernetes
                  </span>
                </div>

                <div className="relative overflow-hidden rounded-[32px] bg-[#f6f6f3] dark:bg-[#1f2228]">
                  <img
                    src={SITE_CONFIG.portraits.bw}
                    alt={`${SITE_CONFIG.name} monochrome studio portrait`}
                    className="aspect-[3/4] w-full scale-[1.15] object-cover object-top"
                  />
                  <span className="absolute top-3 left-3 rounded-full bg-[#ffffff] px-3 py-1.5 text-[12px] leading-none font-bold text-[#000000]">
                    ~2 min Pitch Decks
                  </span>
                  <span className="absolute bottom-3 left-3 rounded-full bg-[#e60023] px-3 py-1.5 text-[12px] leading-none font-bold text-[#ffffff]">
                    Open to Hire
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Continuous Tech Logo Marquee */}
        <div className="mt-8">
          <TechLogoMarquee />
        </div>
      </div>
    </section>
  );
}
