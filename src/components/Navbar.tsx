import { useState } from 'react';
import { Download, Menu, Moon, Search, Sun, X } from 'lucide-react';
import { RESUME_OPTIONS, SITE_CONFIG } from '../data/content';
import { ResumeDownloadMenu } from './ResumeDownloadMenu';

interface NavbarProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  activeSection: string;
  isDark: boolean;
  onToggleTheme: () => void;
}

const NAV_LINKS = [
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'experience', label: 'Experience', href: '#experience' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'education', label: 'Education', href: '#education' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export function Navbar({
  searchQuery,
  onSearchChange,
  activeSection,
  isDark,
  onToggleTheme,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 h-16 border-b border-[#dadad3] bg-[#ffffff] transition-colors dark:border-[#2a2d35] dark:bg-[#111214]">
      <div className="mx-auto flex h-full max-w-[1280px] items-center justify-between gap-3 px-4 sm:px-6">
        {/* Left Brand */}
        <a href="#top" className="pin-focus flex shrink-0 items-center gap-2.5 rounded-full">
          <img
            src={SITE_CONFIG.portraits.circle}
            alt={SITE_CONFIG.name}
            className="h-9 w-9 rounded-full object-cover object-top ring-1 ring-[#dadad3] dark:ring-[#2a2d35]"
          />
          <span className="hidden text-[15px] font-bold tracking-tight text-[#000000] sm:inline dark:text-[#ffffff]">
            {SITE_CONFIG.name}
          </span>
        </a>

        {/* Center Search Bar */}
        <div className="relative max-w-[360px] flex-1">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#62625b] dark:text-[#9ca3af]" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search projects & skills..."
            aria-label="Search portfolio projects and skills"
            className="pin-focus h-10 w-full rounded-full border border-transparent bg-[#f6f6f3] pr-8 pl-9 text-[14px] text-[#000000] placeholder-[#62625b] transition-colors focus:border-[#91918c] focus:bg-[#ffffff] focus:outline-none dark:bg-[#1f2228] dark:text-[#ffffff] dark:placeholder-[#9ca3af] dark:focus:border-[#4b5563] dark:focus:bg-[#181a1f]"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label="Clear search"
              className="absolute top-1/2 right-2.5 flex h-5 w-5 -translate-y-1/2 items-center justify-center rounded-full bg-[#e5e5e0] text-[#000000] dark:bg-[#374151] dark:text-[#ffffff]"
            >
              <X className="h-3 w-3" />
            </button>
          )}
        </div>

        {/* Desktop Nav Links with Active Section Highlight */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                className={`pin-focus rounded-[16px] px-3 py-1.5 text-[13px] font-semibold transition-colors ${
                  isActive
                    ? 'bg-[#f6f6f3] text-[#e60023] dark:bg-[#1f2228] dark:text-[#ff4d67]'
                    : 'text-[#000000] hover:bg-[#f6f6f3] dark:text-[#e5e5e0] dark:hover:bg-[#1f2228]'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Right Controls: Theme Toggle + Download Resume CTA + Avatar */}
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="pin-focus inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#f6f6f3] text-[#000000] transition-colors hover:bg-[#e5e5e0] dark:bg-[#1f2228] dark:text-[#f3f4f6] dark:hover:bg-[#2b2f38]"
          >
            {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <div className="hidden sm:block">
            <ResumeDownloadMenu variant="nav" align="right" />
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle mobile menu"
            className="pin-focus inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#f6f6f3] text-[#000000] lg:hidden dark:bg-[#1f2228] dark:text-[#ffffff]"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileOpen && (
        <div className="border-b border-[#dadad3] bg-[#ffffff] px-4 py-4 lg:hidden dark:border-[#2a2d35] dark:bg-[#111214]">
          <div className="flex flex-col gap-2">
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={`rounded-[16px] px-3 py-2 text-[14px] font-semibold ${
                  activeSection === link.id
                    ? 'bg-[#f6f6f3] text-[#e60023] dark:bg-[#1f2228]'
                    : 'text-[#000000] dark:text-[#f3f4f6]'
                }`}
              >
                {link.label}
              </a>
            ))}
            <div className="mt-2 space-y-1.5 border-t border-[#dadad3] pt-2 dark:border-[#2a2d35]">
              {RESUME_OPTIONS.map((opt) => (
                <a
                  key={opt.id}
                  href={opt.path}
                  download={opt.filename}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-between rounded-[16px] bg-[#e60023] px-4 py-2.5 text-[13px] font-bold text-[#ffffff]"
                >
                  <span>{opt.label}</span>
                  <Download className="h-3.5 w-3.5" />
                </a>
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
