import { useState } from 'react';
import { Github, Linkedin, Mail, Phone } from 'lucide-react';
import { SITE_CONFIG } from '../data/content';
import { ResumeDownloadMenu } from './ResumeDownloadMenu';

type NavKey = 'work' | 'about' | 'skills' | 'connect' | null;

const NAV_HINTS: Record<Exclude<NavKey, null>, { badge: string; shift: string }> = {
  work: { badge: 'stickers!', shift: 'translate-x-1 -translate-y-0.5 -rotate-6 scale-105' },
  about: { badge: 'story!', shift: 'translate-x-2 translate-y-0.5 rotate-6 scale-105' },
  skills: { badge: '57 tools!', shift: '-translate-x-0.5 -translate-y-1 -rotate-3 scale-105' },
  connect: { badge: 'say hi!', shift: 'translate-x-1.5 -translate-y-0.5 rotate-12 scale-110' },
};

export function Navbar() {
  const [connectOpen, setConnectOpen] = useState(false);
  const [hoveredNav, setHoveredNav] = useState<NavKey>(null);

  const activeHint = hoveredNav ? NAV_HINTS[hoveredNav] : null;

  return (
    <header className="relative z-40 mx-auto flex max-w-[1040px] flex-wrap items-center justify-between gap-4 px-4 pt-6 pb-2 sm:px-6">
      {/* Left Hand-Drawn Brand + Animated Circular Photo Mascot */}
      <a href="#top" className="pin-focus group relative flex items-center gap-3 rounded-full">
        <div
          className={`relative flex h-11 w-11 items-center justify-center rounded-full border-2 border-[#f2e3cf] bg-[#171717] p-0.5 transition-all duration-300 group-hover:-rotate-6 ${
            activeHint ? activeHint.shift : ''
          }`}
        >
          <img
            src={SITE_CONFIG.portraits.circle}
            alt={SITE_CONFIG.name}
            className="h-full w-full rounded-full object-cover object-top"
          />
          {activeHint && (
            <span className="font-hand pointer-events-none absolute -top-4 -right-9 rounded-full bg-[#e35342] px-2 py-0.5 text-[13px] leading-none text-[#fffbf5] shadow-md transition-all">
              {activeHint.badge}
            </span>
          )}
        </div>
        <span className="font-hand text-[24px] tracking-wide text-[#f2e3cf] transition-all duration-200 group-hover:scale-105 group-hover:text-[#e35342]">
          Puneeth :)
        </span>
      </a>

      {/* Center / Right Handwritten Navigation */}
      <nav aria-label="Primary navigation" className="flex flex-wrap items-center gap-4 sm:gap-7">
        <a
          href="#projects"
          onMouseEnter={() => setHoveredNav('work')}
          onMouseLeave={() => setHoveredNav(null)}
          className="font-hand pin-focus relative rounded-lg px-2 py-1 text-[22px] text-[#f2e3cf] transition-all duration-200 hover:-translate-y-0.5 hover:text-[#e35342]"
        >
          work
        </a>
        <a
          href="#experience"
          onMouseEnter={() => setHoveredNav('about')}
          onMouseLeave={() => setHoveredNav(null)}
          className="font-hand pin-focus relative rounded-lg px-2 py-1 text-[22px] text-[#f2e3cf] transition-all duration-200 hover:-translate-y-0.5 hover:text-[#e35342]"
        >
          about
        </a>
        <a
          href="#skills"
          onMouseEnter={() => setHoveredNav('skills')}
          onMouseLeave={() => setHoveredNav(null)}
          className="font-hand pin-focus relative rounded-lg px-2 py-1 text-[22px] text-[#f2e3cf] transition-all duration-200 hover:-translate-y-0.5 hover:text-[#e35342]"
        >
          skills
        </a>

        {/* Interactive "Connect" with Chalk Oval + Pop-up Socials */}
        <div
          className="relative"
          onMouseEnter={() => setHoveredNav('connect')}
          onMouseLeave={() => setHoveredNav(null)}
        >
          <button
            type="button"
            onClick={() => setConnectOpen((prev) => !prev)}
            aria-expanded={connectOpen}
            className="font-hand pin-focus relative cursor-pointer px-3 py-1 text-[22px] text-[#f2e3cf] transition-all duration-200 hover:-translate-y-0.5 hover:text-[#e35342]"
          >
            <span>connect</span>
            {(connectOpen || hoveredNav === 'connect') && (
              <svg
                aria-hidden="true"
                viewBox="0 0 110 46"
                className={`pointer-events-none absolute -inset-x-2 -inset-y-1 h-[calc(100%+8px)] w-[calc(100%+16px)] transition-opacity ${
                  connectOpen ? 'text-[#f2e3cf] opacity-100' : 'text-[#e35342] opacity-80'
                }`}
              >
                <ellipse
                  cx="55"
                  cy="23"
                  rx="50"
                  ry="18"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeDasharray="240"
                  transform="rotate(-3 55 23)"
                />
              </svg>
            )}
          </button>

          {connectOpen && (
            <div className="absolute top-full right-0 z-50 mt-2 flex items-center gap-2 rounded-2xl border-2 border-[#f2e3cf] bg-[#171717] px-3 py-2 shadow-[0_10px_24px_rgba(0,0,0,0.5)]">
              <a
                href={SITE_CONFIG.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#f2e3cf]/40 text-[#f2e3cf] transition hover:scale-110 hover:border-[#e35342] hover:text-[#e35342]"
              >
                <Github className="h-4 w-4" />
              </a>
              <a
                href={SITE_CONFIG.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#f2e3cf]/40 text-[#f2e3cf] transition hover:scale-110 hover:border-[#e35342] hover:text-[#e35342]"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                aria-label="Email"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#f2e3cf]/40 text-[#f2e3cf] transition hover:scale-110 hover:border-[#e35342] hover:text-[#e35342]"
              >
                <Mail className="h-4 w-4" />
              </a>
              <a
                href={`tel:${SITE_CONFIG.phone}`}
                aria-label="Phone"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#f2e3cf]/40 text-[#f2e3cf] transition hover:scale-110 hover:border-[#e35342] hover:text-[#e35342]"
              >
                <Phone className="h-4 w-4" />
              </a>
            </div>
          )}
        </div>

        <ResumeDownloadMenu variant="nav" align="right" />
      </nav>
    </header>
  );
}
