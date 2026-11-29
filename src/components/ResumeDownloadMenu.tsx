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
      ? 'h-9 border border-[#e35342]/60 bg-[#e35342] px-3 text-[13px] text-[#fffbf5] hover:bg-[#c24234]'
      : variant === 'contact'
        ? 'h-10 bg-[#e35342] px-4 text-[14px] text-[#fffbf5] hover:bg-[#c24234]'
        : 'h-10 border border-[#171717]/20 bg-[#fffbf5] px-4 text-[14px] text-[#171717] hover:bg-[#e8d6be]';

  const label = variant === 'nav' ? 'resumes' : 'Download Resume';

  return (
    <div ref={containerRef} className="relative inline-block">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-haspopup="menu"
        aria-expanded={open}
        className={`pin-focus inline-flex items-center justify-center gap-1.5 rounded-xl leading-none font-bold shadow-xs transition-colors ${buttonClasses}`}
      >
        <Download className="h-3.5 w-3.5" />
        <span className={variant === 'nav' ? 'font-hand text-[17px] font-normal' : ''}>
          {label}
        </span>
        <ChevronDown className={`h-3.5 w-3.5 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>

      {open && (
        <div
          role="menu"
          aria-label="Choose resume to download"
          className={`absolute z-50 w-72 rounded-2xl border-2 border-[#171717] bg-[#fffbf5] p-2 text-[#171717] shadow-[0_12px_28px_rgba(0,0,0,0.45)] ${
            direction === 'up' ? 'bottom-full mb-2' : 'mt-2'
          } ${align === 'right' ? 'right-0' : 'left-0'}`}
        >
          <div className="font-mono-tech px-3 py-1 text-[10px] font-bold tracking-wider text-[#78716c] uppercase">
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
                className="pin-focus flex items-start justify-between gap-2 rounded-xl px-3 py-2 transition-colors hover:bg-[#f2e3cf]"
              >
                <div className="min-w-0">
                  <div className="text-[13px] font-bold text-[#171717]">{opt.label}</div>
                  <div className="mt-0.5 text-[11px] text-[#57534e]">{opt.subtitle}</div>
                </div>
                <Download className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#e35342]" />
              </a>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
