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
        {/* Left botanical & Right perched bird cream-ink footer doodles matching reference */}
        <svg
          aria-hidden="true"
          width="110"
          height="130"
          viewBox="0 0 110 130"
          fill="none"
          className="pointer-events-none absolute top-14 -left-16 hidden -rotate-12 opacity-55 xl:block"
        >
          <path d="M55 112V48" stroke="#f2e3cf" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M55 78c-18-8-26-24-12-34 12 8 14 22 12 34Z" stroke="#f2e3cf" strokeWidth="2" />
          <path d="M55 66c18-10 28-22 16-34-12 6-16 20-16 34Z" stroke="#e35342" strokeWidth="2" />
          <circle cx="34" cy="24" r="6" stroke="#f2e3cf" strokeWidth="1.8" />
        </svg>

        <svg
          aria-hidden="true"
          width="112"
          height="112"
          viewBox="0 0 112 112"
          fill="none"
          className="pointer-events-none absolute right-[-64px] bottom-14 hidden opacity-55 xl:block"
        >
          <path
            d="M32 76c0-22 14-36 30-36 10 0 18 6 22 14l10-4-5 12c2 8 0 18-8 24H32Z"
            stroke="#f2e3cf"
            strokeWidth="2.1"
            strokeLinejoin="round"
          />
          <circle cx="72" cy="52" r="2.2" fill="#e35342" />
          <path d="M44 86v14M62 86v14M22 100h64" stroke="#f2e3cf" strokeWidth="2" strokeLinecap="round" />
        </svg>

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

            {/* Right 5 Cols: Progressive 3-Layer Engineering Schematic */}
            <div className="flex flex-col items-center lg:col-span-5">
              <div
                className={`relative w-full max-w-[360px] rounded-2xl border-2 border-dashed border-[#c7b59e] bg-[#fffbf5] p-5 shadow-md transition-transform duration-500 ${
                  allThreeChecked ? '-rotate-2 scale-[1.03] border-[#e35342]' : ''
                }`}
              >
                <div className="mb-3 flex items-center justify-between font-mono-tech text-[10px] font-bold uppercase tracking-wider text-[#666]">
                  <span>Blueprint // {checkedIds.length}/3 Active</span>
                  <span className={allThreeChecked ? 'text-[#c24234]' : ''}>
                    {allThreeChecked ? 'COMPLETE ✓' : 'IN PROGRESS'}
                  </span>
                </div>

                <svg
                  viewBox="0 0 320 260"
                  className="h-auto w-full"
                  role="img"
                  aria-label="Progressive AI and Cloud engineering schematic diagram"
                >
                  {/* Blueprint Grid Backdrop */}
                  <defs>
                    <pattern
                      id="blueprint-grid"
                      width="20"
                      height="20"
                      patternUnits="userSpaceOnUse"
                    >
                      <path
                        d="M 20 0 L 0 0 0 20"
                        fill="none"
                        stroke="#e8dccb"
                        strokeWidth="1"
                      />
                    </pattern>
                  </defs>
                  <rect width="320" height="260" rx="10" fill="url(#blueprint-grid)" />

                  {/* Layer 1: AI & LLM Inference Plane */}
                  <g
                    className="transition-all duration-500"
                    style={{ opacity: layerOneVisible ? 1 : 0.16 }}
                  >
                    <rect
                      x="24"
                      y="22"
                      width="272"
                      height="56"
                      rx="10"
                      fill={layerOneVisible ? '#e35342' : '#d4c4b0'}
                    />
                    <text
                      x="40"
                      y="46"
                      fill="#fffbf5"
                      fontSize="12"
                      fontWeight="700"
                      fontFamily="monospace"
                    >
                      01 // AI &amp; AGENT LAYER
                    </text>
                    <text
                      x="40"
                      y="64"
                      fill="#fffbf5"
                      fontSize="10"
                      fontFamily="sans-serif"
                    >
                      LangChain · Multi-Agent RAG · LLM Evals
                    </text>
                  </g>

                  {/* Connector 1 -> 2 */}
                  <line
                    x1="160"
                    y1="78"
                    x2="160"
                    y2="100"
                    stroke={layerOneVisible && layerTwoVisible ? '#c24234' : '#c7b59e'}
                    strokeWidth="2.5"
                    strokeDasharray="4 3"
                  />

                  {/* Layer 2: Cloud & Kubernetes Runtime Mesh */}
                  <g
                    className="transition-all duration-500"
                    style={{ opacity: layerTwoVisible ? 1 : 0.16 }}
                  >
                    <rect
                      x="24"
                      y="100"
                      width="272"
                      height="58"
                      rx="10"
                      fill={layerTwoVisible ? '#171717' : '#d4c4b0'}
                    />
                    <text
                      x="40"
                      y="124"
                      fill="#f2e3cf"
                      fontSize="12"
                      fontWeight="700"
                      fontFamily="monospace"
                    >
                      02 // CLOUD &amp; K8S RUNTIME
                    </text>
                    <text
                      x="40"
                      y="142"
                      fill="#f2e3cf"
                      fontSize="10"
                      fontFamily="sans-serif"
                    >
                      Docker · Kubernetes · Terraform · AWS / GCP
                    </text>
                  </g>

                  {/* Connector 2 -> 3 */}
                  <line
                    x1="160"
                    y1="158"
                    x2="160"
                    y2="180"
                    stroke={layerTwoVisible && layerThreeVisible ? '#c24234' : '#c7b59e'}
                    strokeWidth="2.5"
                    strokeDasharray="4 3"
                  />

                  {/* Layer 3: End-to-End Delivery & Observability */}
                  <g
                    className="transition-all duration-500"
                    style={{ opacity: layerThreeVisible ? 1 : 0.16 }}
                  >
                    <rect
                      x="24"
                      y="180"
                      width="272"
                      height="56"
                      rx="10"
                      fill={layerThreeVisible ? '#f2e3cf' : '#e8dccb'}
                      stroke={layerThreeVisible ? '#e35342' : '#c7b59e'}
                      strokeWidth="2"
                    />
                    <text
                      x="40"
                      y="204"
                      fill="#171717"
                      fontSize="12"
                      fontWeight="700"
                      fontFamily="monospace"
                    >
                      03 // ZERO-HANDOFF SHIPPING
                    </text>
                    <text
                      x="40"
                      y="222"
                      fill="#444444"
                      fontSize="10"
                      fontFamily="sans-serif"
                    >
                      FastAPI · React · CI/CD · Production SLA
                    </text>
                  </g>
                </svg>

                {allThreeChecked && (
                  <p className="mt-3 text-center font-hand text-xl text-[#c24234]">
                    Ready to build &amp; ship together!
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Smiling Retro CRT Terminal Doodle -> swaps to celebration banner on 3/3 checked */}
        <div className="mt-8 flex justify-center">
          {allThreeChecked ? (
            <div className="inline-flex items-center gap-3 rounded-2xl border-2 border-dashed border-[#e35342] bg-[#171717] px-5 py-3 shadow-lg transition-all">
              <span className="font-hand text-2xl text-[#e35342]">
                ✨ All 3 aligned — we have much to build!
              </span>
            </div>
          ) : (
            <div className="animate-float-gentle flex flex-col items-center opacity-80">
              <svg width="110" height="84" viewBox="0 0 110 84" fill="none">
                <rect x="20" y="10" width="70" height="50" rx="8" stroke="#f2e3cf" strokeWidth="2.2" />
                <rect x="28" y="18" width="54" height="32" rx="4" stroke="#e35342" strokeWidth="1.8" />
                <circle cx="45" cy="31" r="2.2" fill="#f2e3cf" />
                <circle cx="65" cy="31" r="2.2" fill="#f2e3cf" />
                <path d="M46 39c4 4 14 4 18 0" stroke="#f2e3cf" strokeWidth="2" strokeLinecap="round" />
                <path d="M35 60h40l8 14H27l8-14Z" stroke="#f2e3cf" strokeWidth="2" strokeLinejoin="round" />
              </svg>
              <span className="font-mono-tech mt-1 text-[10px] uppercase tracking-widest text-[#f2e3cf]/50">
                Tick remaining items above
              </span>
            </div>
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
