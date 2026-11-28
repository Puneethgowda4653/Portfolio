import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Download } from 'lucide-react';
import { RESUME_OPTIONS } from '../data/content';

interface ResumeDownloadMenuProps {
  variant?: 'nav' | 'hero' | 'contact';
  align?: 'left' | 'right';
  direction?: 'down' | 'up';
}

export function ResumeDownloadMenu({
  variant = 'hero',
  align = 'left',
  direction = 'down',
}: ResumeDownloadMenuProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onMouseDown = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onMouseDown);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  const buttonClasses =
    variant === 'nav'
      ? 'h-10 bg-[#e60023] px-3.5 text-[13px] text-[#ffffff] hover:bg-[#cc001f]'
      : variant === 'contact'
        ? 'h-10 bg-[#e60023] px-4 text-[14px] text-[#ffffff] hover:bg-[#cc001f]'
        : 'h-10 bg-[#e5e5e0] px-4 text-[14px] text-[#000000] hover:bg-[#c8c8c1] dark:bg-[#24272f] dark:text-[#ffffff] dark:hover:bg-[#323640]';

  const label = variant === 'nav' ? 'Resumes' : 'Download Resume';

  return (
    <div ref={containerRef} className="relative inline-block">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-haspopup="menu"
        aria-expanded={open}
        className={`pin-focus inline-flex items-center justify-center gap-1.5 rounded-[16px] leading-none font-bold transition-colors ${buttonClasses}`}
      >
        <Download className="h-3.5 w-3.5" />
        <span>{label}</span>
        <ChevronDown className={`h-3.5 w-3.5 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>

      {open && (
        <div
          role="menu"
          aria-label="Choose resume to download"
          className={`absolute z-50 w-72 rounded-[16px] border border-[#dadad3] bg-[#ffffff] p-2 shadow-[0_8px_28px_rgba(0,0,0,0.16)] dark:border-[#2a2d35] dark:bg-[#1a1c20] ${
            direction === 'up' ? 'bottom-full mb-2' : 'mt-2'
          } ${
            align === 'right' ? 'right-0' : 'left-0'
          }`}
        >
          <div className="px-3 py-1.5 text-[11px] font-bold tracking-wider text-[#62625b] uppercase dark:text-[#9ca3af]">
            Select Role-Tailored PDF
          </div>
          <div className="space-y-1">
            {RESUME_OPTIONS.map((opt) => (
              <a
                key={opt.id}
                role="menuitem"
                href={opt.path}
                download={opt.filename}
                onClick={() => setOpen(false)}
                className="pin-focus flex items-start justify-between gap-2 rounded-[12px] px-3 py-2.5 transition-colors hover:bg-[#f6f6f3] dark:hover:bg-[#24272f]"
              >
                <div className="min-w-0">
                  <div className="text-[13px] font-bold text-[#000000] dark:text-[#ffffff]">
                    {opt.label}
                  </div>
                  <div className="mt-0.5 text-[11px] text-[#62625b] dark:text-[#9ca3af]">
                    {opt.subtitle}
                  </div>
                </div>
                <Download className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#e60023]" />
              </a>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
