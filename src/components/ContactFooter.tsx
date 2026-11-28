import { useState } from 'react';
import { Check, Copy, Github, Linkedin, Mail, Phone } from 'lucide-react';
import { SITE_CONFIG } from '../data/content';
import { ResumeDownloadMenu } from './ResumeDownloadMenu';

export function ContactFooter() {
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);

  const copyValue = async (value: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // ignore clipboard restrictions
    }
  };

  return (
    <>
      {/* 8. CONTACT */}
      <section
        id="contact"
        className="scroll-mt-16 border-t border-[#dadad3] bg-[#fbfbf9] py-16 transition-colors dark:border-[#2a2d35] dark:bg-[#14161a]"
      >
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-8 rounded-[16px] bg-[#262622] p-6 text-[#ffffff] sm:p-8 lg:flex-row lg:items-center dark:bg-[#1a1c20]">
            {/* Left Info */}
            <div className="max-w-xl">
              <div className="flex items-center gap-4">
                <img
                  src={SITE_CONFIG.portraits.circle}
                  alt={SITE_CONFIG.name}
                  loading="lazy"
                  className="h-16 w-16 shrink-0 rounded-full object-cover object-top"
                />
                <div>
                  <h2 className="font-pin-display text-[28px] leading-[1.2] font-bold tracking-[-1.2px] text-[#ffffff]">
                    Contact Me
                  </h2>
                  <p className="mt-1 text-[14px] text-[#ffffff]/75">
                    {SITE_CONFIG.location} · {SITE_CONFIG.relocation}
                  </p>
                </div>
              </div>

              <p className="mt-4 text-[15px] leading-[1.5] text-[#ffffff]/80">
                Open to {SITE_CONFIG.targetRoles.join(', ')} roles. Reach out directly by email or
                phone, or download a role-tailored resume.
              </p>
            </div>

            {/* Right Direct Actions & Resume Picker */}
            <div className="flex flex-col gap-3 lg:min-w-[560px]">
              <div className="grid gap-2.5 sm:grid-cols-12">
                <div className="flex items-center justify-between gap-2 rounded-[16px] bg-[#ffffff]/10 px-4 py-3 sm:col-span-7">
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="flex items-center gap-2 text-[13px] font-semibold text-[#ffffff] hover:underline"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-[#e60023]" />
                    <span>{SITE_CONFIG.email}</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => copyValue(SITE_CONFIG.email, 'email')}
                    className="shrink-0 rounded-full bg-[#ffffff] px-2.5 py-1 text-[11px] font-bold text-[#000000]"
                  >
                    {copiedField === 'email' ? (
                      <span className="inline-flex items-center gap-1 text-[#103c25]">
                        <Check className="h-3 w-3" />
                        Copied
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1">
                        <Copy className="h-3 w-3" />
                        Copy
                      </span>
                    )}
                  </button>
                </div>

                <div className="flex items-center justify-between gap-2 rounded-[16px] bg-[#ffffff]/10 px-4 py-3 sm:col-span-5">
                  <a
                    href={`tel:${SITE_CONFIG.phone}`}
                    className="flex items-center gap-2 text-[13px] font-semibold whitespace-nowrap text-[#ffffff] hover:underline"
                  >
                    <Phone className="h-4 w-4 shrink-0 text-[#e60023]" />
                    <span>{SITE_CONFIG.phone}</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => copyValue(SITE_CONFIG.phone, 'phone')}
                    className="shrink-0 rounded-full bg-[#ffffff] px-2.5 py-1 text-[11px] font-bold text-[#000000]"
                  >
                    {copiedField === 'phone' ? (
                      <span className="inline-flex items-center gap-1 text-[#103c25]">
                        <Check className="h-3 w-3" />
                        Copied
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1">
                        <Copy className="h-3 w-3" />
                        Copy
                      </span>
                    )}
                  </button>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <ResumeDownloadMenu variant="contact" align="left" direction="up" />

                <a
                  href={SITE_CONFIG.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="pin-focus inline-flex h-10 items-center gap-2 rounded-[16px] bg-[#ffffff]/10 px-4 text-[14px] font-bold text-[#ffffff] hover:bg-[#ffffff]/20"
                >
                  <Linkedin className="h-4 w-4" />
                  LinkedIn
                </a>

                <a
                  href={SITE_CONFIG.github}
                  target="_blank"
                  rel="noreferrer"
                  className="pin-focus inline-flex h-10 items-center gap-2 rounded-[16px] bg-[#ffffff]/10 px-4 text-[14px] font-bold text-[#ffffff] hover:bg-[#ffffff]/20"
                >
                  <Github className="h-4 w-4" />
                  GitHub
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9. FOOTER */}
      <footer className="border-t border-[#dadad3] bg-[#ffffff] px-6 pt-8 pb-20 text-[14px] text-[#62625b] transition-colors sm:pb-10 dark:border-[#2a2d35] dark:bg-[#111214] dark:text-[#9ca3af]">
        <div className="mx-auto flex max-w-[1280px] flex-col items-center justify-between gap-4 sm:flex-row sm:pr-44">
          <div className="text-center sm:text-left">
            <div className="flex items-center justify-center gap-2 sm:justify-start">
              <img
                src={SITE_CONFIG.portraits.circle}
                alt={SITE_CONFIG.name}
                loading="lazy"
                className="h-6 w-6 rounded-full object-cover object-top ring-1 ring-[#dadad3] dark:ring-[#2a2d35]"
              />
              <span className="font-bold text-[#000000] dark:text-[#ffffff]">
                {SITE_CONFIG.name}
              </span>
              <span>© {new Date().getFullYear()}</span>
            </div>
            <p className="mt-1 text-[13px]">{SITE_CONFIG.footerStackNote}</p>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={SITE_CONFIG.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="pin-focus inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#f6f6f3] text-[#000000] hover:bg-[#e5e5e0] dark:bg-[#1f2228] dark:text-[#ffffff]"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href={SITE_CONFIG.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="pin-focus inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#f6f6f3] text-[#000000] hover:bg-[#e5e5e0] dark:bg-[#1f2228] dark:text-[#ffffff]"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${SITE_CONFIG.email}`}
              aria-label="Email"
              className="pin-focus inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#f6f6f3] text-[#000000] hover:bg-[#e5e5e0] dark:bg-[#1f2228] dark:text-[#ffffff]"
            >
              <Mail className="h-4 w-4" />
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
