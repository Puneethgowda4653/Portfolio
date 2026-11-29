import { useState } from 'react';
import { SITE_CONFIG } from '../data/content';
import { ResumeDownloadMenu } from './ResumeDownloadMenu';

interface LookForItem {
  id: string;
  label: string;
  hint: string;
}

const LOOK_FOR_ITEMS: LookForItem[] = [
  {
    id: 'ai-products',
    label: 'High-leverage AI & LLM products',
    hint: 'Multi-agent workflows, RAG systems, and evaluation loops in production.',
  },
  {
    id: 'cloud-scale',
    label: 'Production cloud & Kubernetes scale',
    hint: 'Dockerized microservices, Terraform IaC, AWS/GCP, and reliable CI/CD.',
  },
  {
    id: 'zero-handoff',
    label: 'Zero hand-off engineering teams',
    hint: 'Owning discovery, backend APIs, UI polish, and deployment end-to-end.',
  },
];

export function ChecklistFooter() {
  const [checkedIds, setCheckedIds] = useState<string[]>([
    'ai-products',
    'cloud-scale',
  ]);
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);

  const toggleItem = (id: string) => {
    setCheckedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const layerOneVisible = checkedIds.includes('ai-products');
  const layerTwoVisible = checkedIds.includes('cloud-scale');
  const layerThreeVisible = checkedIds.includes('zero-handoff');
  const allThreeChecked = checkedIds.length === LOOK_FOR_ITEMS.length;

  const copyValue = async (field: 'email' | 'phone', value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 1800);
    } catch {
      window.location.href = field === 'email' ? `mailto:${value}` : `tel:${value}`;
    }
  };

  return (
    <footer
      id="contact"
      className="relative scroll-mt-16 border-t border-white/10 bg-[#212121] pt-14 text-[#f2e3cf]"
    >
      {/* Interactive "What I look for" Cream Notebook Checklist + Direct Contact */}
      <div className="relative mx-auto max-w-[1160px] px-4 pb-12 sm:px-8">
        {/* Left Botanical Wildflowers & Right Songbird Woodcut Margin Illustrations */}
        <img
          aria-hidden="true"
          src="/images/art-margin-botanical.jpg"
          alt=""
          className="pointer-events-none absolute top-4 -left-24 hidden w-[160px] -rotate-6 opacity-90 mix-blend-screen xl:block"
        />

        <img
          aria-hidden="true"
          src="/images/art-margin-bird.jpg"
          alt=""
          className="pointer-events-none absolute right-[-84px] bottom-8 hidden w-[148px] opacity-90 mix-blend-screen xl:block"
        />

        <div
          className={`paper-kraft overflow-hidden rounded-2xl border-2 border-[#d4c4b0] p-6 text-[#171717] shadow-[0_24px_60px_rgba(0,0,0,0.45)] transition-transform duration-500 sm:p-10 ${
            allThreeChecked ? '-rotate-[0.7deg]' : ''
          }`}
        >
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            {/* Left 7 Cols: Interactive 3-Checkbox Criteria & Direct Actions */}
            <div className="lg:col-span-7">
              <p className="font-mono-tech text-xs font-bold uppercase tracking-[0.2em] text-[#c24234]">
                Team Fit // Next Chapter
              </p>
              <h2 className="mt-1.5 font-serif-display text-3xl font-bold text-[#171717] sm:text-4xl">
                What I look for
              </h2>
              <p className="mt-2 text-sm text-[#4a4a4a]">
                Tick all three boxes to assemble the full engineering schematic on the right.
              </p>

              <ul className="mt-6 space-y-3">
                {LOOK_FOR_ITEMS.map((item) => {
                  const checked = checkedIds.includes(item.id);
                  return (
                    <li key={item.id}>
                      <button
                        type="button"
                        onClick={() => toggleItem(item.id)}
                        aria-pressed={checked}
                        className={`flex w-full cursor-pointer items-start gap-3.5 rounded-xl border px-4 py-3 text-left transition ${
                          checked
                            ? 'border-[#e35342]/45 bg-[#fffbf5] shadow-sm'
                            : 'border-[#d4c4b0] bg-[#fffbf5]/60 hover:border-[#171717]/40'
                        }`}
                      >
                        <span
                          className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border-2 font-mono-tech text-xs font-bold transition ${
                            checked
                              ? 'border-[#e35342] bg-[#e35342] text-[#fffbf5]'
                              : 'border-[#171717]/35 bg-white text-transparent'
                          }`}
                        >
                          ✓
                        </span>
                        <div>
                          <p
                            className={`font-serif-display text-lg font-bold transition ${
                              checked
                                ? 'text-[#c24234] line-through decoration-[#e35342] decoration-2'
                                : 'text-[#171717]'
                            }`}
                          >
                            {item.label}
                          </p>
                          <p className="mt-0.5 text-xs text-[#555]">{item.hint}</p>
                        </div>
                      </button>
                    </li>
                  );
                })}
              </ul>

              {/* Direct Contact Actions (Zero Forms) */}
              <div className="mt-7 border-t border-[#d4c4b0] pt-6">
                <p className="mb-3 font-mono-tech text-[11px] font-bold uppercase tracking-[0.18em] text-[#555]">
                  Direct Workbench Contact · {SITE_CONFIG.location} ({SITE_CONFIG.relocation})
                </p>
                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => copyValue('email', SITE_CONFIG.email)}
                    className="cursor-pointer rounded-full bg-[#171717] px-4 py-2.5 font-mono-tech text-xs font-semibold text-[#fffbf5] transition hover:bg-[#e35342]"
                  >
                    {copiedField === 'email'
                      ? 'Copied Email ✓'
                      : SITE_CONFIG.email}
                  </button>

                  <button
                    type="button"
                    onClick={() => copyValue('phone', SITE_CONFIG.phone)}
                    className="cursor-pointer rounded-full border border-[#171717]/25 bg-[#fffbf5] px-4 py-2.5 font-mono-tech text-xs font-semibold text-[#171717] transition hover:border-[#e35342] hover:text-[#c24234]"
                  >
                    {copiedField === 'phone' ? 'Copied Phone ✓' : SITE_CONFIG.phone}
                  </button>

                  <a
                    href={SITE_CONFIG.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-full border border-[#171717]/25 bg-[#fffbf5] px-4 py-2.5 font-mono-tech text-xs font-semibold text-[#171717] transition hover:border-[#171717] hover:bg-[#171717] hover:text-[#fffbf5]"
                  >
                    LinkedIn ↗
                  </a>

                  <a
                    href={SITE_CONFIG.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-full border border-[#171717]/25 bg-[#fffbf5] px-4 py-2.5 font-mono-tech text-xs font-semibold text-[#171717] transition hover:border-[#171717] hover:bg-[#171717] hover:text-[#fffbf5]"
                  >
                    GitHub ↗
                  </a>

                  <ResumeDownloadMenu
                    variant="contact"
                    align="left"
                    direction="up"
                  />
                </div>
              </div>
            </div>

            {/* Right 5 Cols: Hand-Drawn Terracotta Risograph Illustration + Interactive Layer Pills */}
            <div className="flex flex-col items-center lg:col-span-5">
              <div
                className={`relative w-full max-w-[380px] rounded-2xl border-2 border-[#e35342]/75 bg-[#f5ece3] p-4 shadow-md transition-transform duration-500 ${
                  allThreeChecked ? '-rotate-2 scale-[1.03] border-[#e35342]' : ''
                }`}
              >
                <div className="mb-2 flex items-center justify-between font-mono-tech text-[10px] font-bold uppercase tracking-wider text-[#c24234]">
                  <span>Studio Scene // {checkedIds.length}/3 Active</span>
                  <span>{allThreeChecked ? 'FULL ALIGNMENT ✓' : 'TICK CHECKBOXES'}</span>
                </div>

                {/* Risograph artwork: faint wireframe outline at 0/3, glows to crisp full print when 2+ checked */}
                <div className="relative overflow-hidden rounded-xl bg-[#f5ece3]">
                  <img
                    src="/images/art-checklist-risograph.jpg"
                    alt="Hand-inked risograph illustration of builders exploring cloud constellations and engineering notebooks"
                    className={`h-auto w-full mix-blend-multiply transition-all duration-500 ${
                      checkedIds.length >= 2
                        ? 'scale-100 opacity-100'
                        : checkedIds.length === 1
                          ? 'scale-[0.98] opacity-55'
                          : 'scale-95 opacity-15 grayscale'
                    }`}
                  />
                </div>

                {/* Live Progressive Status Pills aligned with the 3 checkboxes */}
                <div className="mt-2.5 flex flex-wrap items-center justify-center gap-1.5">
                  <span
                    className={`rounded-full px-2.5 py-0.5 font-mono-tech text-[10px] font-bold transition ${
                      layerOneVisible
                        ? 'bg-[#e35342] text-[#fffbf5]'
                        : 'bg-[#171717]/10 text-[#666]'
                    }`}
                  >
                    AI &amp; Agents
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 font-mono-tech text-[10px] font-bold transition ${
                      layerTwoVisible
                        ? 'bg-[#171717] text-[#f2e3cf]'
                        : 'bg-[#171717]/10 text-[#666]'
                    }`}
                  >
                    Cloud &amp; K8s
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 font-mono-tech text-[10px] font-bold transition ${
                      layerThreeVisible
                        ? 'border border-[#e35342] bg-[#fffbf5] text-[#c24234]'
                        : 'bg-[#171717]/10 text-[#666]'
                    }`}
                  >
                    Zero-Handoff
                  </span>
                </div>

                {allThreeChecked && (
                  <p className="mt-2 text-center font-hand text-xl text-[#c24234]">
                    Ready to build &amp; ship together!
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Smiling Retro CRT Terminal Woodcut -> swaps to celebration banner on 3/3 checked */}
        <div className="mt-8 flex flex-col items-center">
          {allThreeChecked ? (
            <div className="inline-flex items-center gap-3 rounded-2xl border-2 border-dashed border-[#e35342] bg-[#171717] px-5 py-3 shadow-lg transition-all">
              <span className="font-hand text-2xl text-[#e35342]">
                ✨ All 3 aligned — we have much to build!
              </span>
            </div>
          ) : (
            <>
              <div className="animate-float-gentle mix-blend-screen">
                <img
                  src="/images/art-retro-terminal.jpg"
                  alt="Retro smiling CRT terminal doodle"
                  className="h-auto w-[148px]"
                />
              </div>
              <span className="font-mono-tech -mt-2 text-[10px] uppercase tracking-widest text-[#f2e3cf]/55">
                Tick remaining items above
              </span>
            </>
          )}
        </div>
      </div>

      {/* Scrolling Ticker Banner */}
      <div className="overflow-hidden border-y border-white/10 bg-[#171717] py-3">
        <div className="animate-marquee flex w-max items-center gap-8 whitespace-nowrap font-mono-tech text-xs uppercase tracking-[0.2em] text-[#f2e3cf]/75">
          {[0, 1, 2].map((dup) => (
            <div key={dup} className="flex items-center gap-8">
              <span>{SITE_CONFIG.footerStackNote}</span>
              <span className="text-[#e35342]">★</span>
              <span>AI ENGINEER · CLOUD ENGINEER · DEVOPS ENGINEER</span>
              <span className="text-[#e35342]">★</span>
              <span>{SITE_CONFIG.location}</span>
              <span className="text-[#e35342]">★</span>
            </div>
          ))}
        </div>
      </div>

      {/* Giant Signature Footer */}
      <div className="mx-auto flex max-w-[1160px] flex-col items-center justify-between gap-4 px-4 py-12 text-center sm:flex-row sm:px-8 sm:text-left">
        <div>
          <p className="font-hand text-7xl leading-none text-[#e35342] sm:text-8xl">
            Puneeth
          </p>
          <p className="mt-2 font-mono-tech text-xs text-[#f2e3cf]/65">
            {SITE_CONFIG.name} · {SITE_CONFIG.title}
          </p>
        </div>

        <div className="space-y-1 font-mono-tech text-xs text-[#f2e3cf]/65 sm:text-right">
          <p>{SITE_CONFIG.location} · {SITE_CONFIG.relocation}</p>
          <p>© {new Date().getFullYear()} {SITE_CONFIG.name}. Crafted cleanly in React &amp; Vite.</p>
        </div>
      </div>
    </footer>
  );
}
