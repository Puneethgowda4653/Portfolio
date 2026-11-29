import { useState } from 'react';
import {
  ABOUT_INFO,
  CERTIFICATIONS_LIST,
  EDUCATION_LIST,
  EXPERIENCE_TIMELINE,
  SITE_CONFIG,
  SKILL_CATEGORIES,
} from '../data/content';
import { TechBadge } from './TechBadge';

export function FolderExperienceSkills() {
  const [skillQuery, setSkillQuery] = useState('');
  const normalizedQuery = skillQuery.trim().toLowerCase();

  return (
    <>
      {/* Peeking Red Manila Folder: Experience, About, Education & Certifications */}
      <section
        id="experience"
        className="relative scroll-mt-16 bg-[#212121] px-4 pt-12 pb-16 sm:px-8 sm:pt-16"
      >
        <div className="mx-auto max-w-[1160px]">
          {/* Manila Folder Tab Ear */}
          <div className="relative z-10 inline-flex items-center gap-3 rounded-t-2xl bg-[#e35342] px-5 py-3 shadow-md">
            <img
              src={SITE_CONFIG.portraits.circle}
              alt={SITE_CONFIG.name}
              className="h-9 w-9 rounded-full border-2 border-[#fffbf5] object-cover object-top"
            />
            <div>
              <p className="font-mono-tech text-[10px] font-bold uppercase tracking-[0.2em] text-[#fffbf5]/85">
                Dossier // Field Notes
              </p>
              <h2 className="font-serif-display text-lg font-bold leading-tight text-[#fffbf5] sm:text-xl">
                Experience &amp; Engineering Background
              </h2>
            </div>
          </div>

          {/* Red Folder Body */}
          <div className="relative rounded-b-2xl rounded-tr-2xl border-2 border-[#b2382a] bg-[#e35342] p-4 shadow-[0_24px_60px_rgba(0,0,0,0.5)] sm:p-8">
            {/* Subtle folder crease line */}
            <div className="pointer-events-none absolute inset-x-6 top-2 h-px bg-white/25" />

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              {/* Left 7 Cols: Experience Timeline Sheets */}
              <div className="space-y-6 lg:col-span-7">
                {EXPERIENCE_TIMELINE.map((exp, idx) => (
                  <article
                    key={exp.id}
                    className={`paper-lined relative rounded-xl border border-[#d4c4b0] p-5 text-[#171717] shadow-lg sm:p-6 ${
                      idx === 0 ? 'lg:-rotate-[0.5deg]' : 'lg:rotate-[0.45deg]'
                    }`}
                  >
                    {/* Red Push Pin */}
                    <span
                      aria-hidden="true"
                      className="absolute -top-2.5 right-6 h-5 w-5 rounded-full border-2 border-[#fffbf5] bg-[#c24234] shadow-md"
                    />

                    <div className="flex flex-wrap items-start justify-between gap-2 border-b border-[#d4c4b0]/70 pb-3">
                      <div>
                        <span className="inline-block rounded-full bg-[#e35342]/15 px-2.5 py-0.5 font-mono-tech text-[11px] font-bold uppercase tracking-wider text-[#c24234]">
                          {exp.badge}
                        </span>
                        <h3 className="mt-1.5 font-serif-display text-2xl font-bold text-[#171717]">
                          {exp.role}
                        </h3>
                        <p className="text-sm font-semibold text-[#3f3f3f]">
                          {exp.company} · {exp.location}
                        </p>
                      </div>
                      <span className="rounded-md border border-[#171717]/15 bg-[#fffbf5] px-2.5 py-1 font-mono-tech text-xs font-semibold text-[#171717]">
                        {exp.period}
                      </span>
                    </div>

                    <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#252525]">
                      {exp.bullets.map((bullet) => (
                        <li key={bullet.text} className="flex items-start gap-2.5">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#e35342]" />
                          <span>
                            {bullet.text}
                            {bullet.metric && (
                              <span className="ml-2 inline-block rounded bg-[#f2e3cf] px-1.5 py-0.5 font-mono-tech text-[11px] font-bold text-[#c24234]">
                                {bullet.metric}
                              </span>
                            )}
                          </span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-4 flex flex-wrap gap-1.5 pt-2">
                      {exp.stack.map((tech) => (
                        <TechBadge key={tech} label={tech} tone="cream" />
                      ))}
                    </div>
                  </article>
                ))}
              </div>

              {/* Right 5 Cols: About Index Card + Education & Certifications */}
              <div className="space-y-6 lg:col-span-5">
                {/* About / Philosophy Note */}
                <article
                  id="about"
                  className="paper-kraft scroll-mt-20 relative rounded-xl border border-[#d4c4b0] p-5 text-[#171717] shadow-lg sm:p-6 lg:rotate-[0.6deg]"
                >
                  <div className="mb-3 flex items-center justify-between border-b border-[#d4c4b0] pb-2">
                    <span className="font-mono-tech text-[11px] font-bold uppercase tracking-[0.18em] text-[#c24234]">
                      About Me
                    </span>
                    <span className="font-hand text-base text-[#555]">
                      {SITE_CONFIG.location}
                    </span>
                  </div>
                  <h3 className="font-serif-display text-xl font-bold text-[#171717]">
                    {ABOUT_INFO.heading}
                  </h3>
                  <div className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#2d2d2d]">
                    {ABOUT_INFO.lines.map((line) => (
                      <p key={line}>{line}</p>
                    ))}
                  </div>
                  <p className="mt-4 inline-flex items-center gap-1.5 rounded-md border border-[#171717]/15 bg-[#fffbf5] px-2.5 py-1 font-mono-tech text-[11px] font-medium text-[#171717]">
                    <span className="h-2 w-2 rounded-full bg-[#e35342]" />
                    {SITE_CONFIG.relocation}
                  </p>
                </article>

                {/* Education & Certifications Card */}
                <article
                  id="education"
                  className="scroll-mt-20 rounded-xl border border-[#d4c4b0] bg-[#fffbf5] p-5 text-[#171717] shadow-lg sm:p-6 lg:-rotate-[0.45deg]"
                >
                  <p className="font-mono-tech text-[11px] font-bold uppercase tracking-[0.18em] text-[#c24234]">
                    Education &amp; Credentials
                  </p>

                  <div className="mt-3 space-y-3 border-b border-[#d4c4b0]/70 pb-4">
                    {EDUCATION_LIST.map((edu) => (
                      <div key={edu.degree}>
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <h4 className="font-serif-display text-base font-bold text-[#171717]">
                            {edu.degree}
                          </h4>
                          <span className="font-mono-tech text-[11px] font-semibold text-[#c24234]">
                            {edu.year}
                          </span>
                        </div>
                        <p className="text-xs text-[#4a4a4a]">{edu.institution}</p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-4 space-y-2.5">
                    <p className="font-mono-tech text-[10px] font-bold uppercase tracking-[0.16em] text-[#555]">
                      Verified Certifications
                    </p>
                    {CERTIFICATIONS_LIST.map((cert) => (
                      <div
                        key={cert.name}
                        className="flex items-start justify-between gap-2 rounded-lg border border-[#d4c4b0]/60 bg-[#f5ece3]/70 px-3 py-2 text-xs"
                      >
                        <div>
                          <p className="font-semibold text-[#171717]">{cert.name}</p>
                          <p className="text-[11px] text-[#555]">
                            {cert.issuer}
                            {cert.year ? ` · ${cert.year}` : ''}
                          </p>
                        </div>
                        {cert.verifyUrl && (
                          <a
                            href={cert.verifyUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="shrink-0 font-mono-tech text-[11px] font-semibold text-[#c24234] underline decoration-[#e35342]/60 underline-offset-2 hover:text-[#171717]"
                          >
                            Verify ↗
                          </a>
                        )}
                      </div>
                    ))}
                  </div>
                </article>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Torn-Spiral Graph Paper Sheet: 7-Category Skills Matrix */}
      <section id="skills" className="relative scroll-mt-16 bg-[#212121] px-4 pb-16 sm:px-8">
        <div className="mx-auto max-w-[1160px] overflow-hidden rounded-2xl border border-[#d4c4b0] shadow-[0_24px_60px_rgba(0,0,0,0.45)]">
          {/* Spiral Binding Edge */}
          <div className="spiral-edge h-6 w-full bg-[#fffbf5]" aria-hidden="true" />

          <div className="paper-graph px-5 py-8 text-[#171717] sm:px-8 sm:py-10">
            <div className="mb-8 flex flex-col gap-4 border-b border-[#d4c4b0] pb-6 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="font-mono-tech text-xs font-bold uppercase tracking-[0.2em] text-[#c24234]">
                  Workbench Inventory // No Fluff Bars
                </p>
                <h2 className="mt-1 font-serif-display text-3xl font-bold text-[#171717] sm:text-4xl">
                  Core Engineering Stack
                </h2>
                <p className="mt-1.5 text-sm text-[#4a4a4a]">
                  7 production domains spanning AI/ML pipelines, backend APIs, cloud platforms, Kubernetes, and automation.
                </p>
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="search"
                  value={skillQuery}
                  onChange={(e) => setSkillQuery(e.target.value)}
                  placeholder="Filter skills (FastAPI, Docker, RAG)..."
                  aria-label="Filter skills"
                  className="w-full rounded-full border border-[#c7b59e] bg-[#fffbf5] px-4 py-2 font-mono-tech text-xs text-[#171717] placeholder:text-[#777] focus:border-[#e35342] focus:outline-none sm:w-80"
                />
                {skillQuery && (
                  <button
                    type="button"
                    onClick={() => setSkillQuery('')}
                    className="cursor-pointer rounded-full border border-[#c7b59e] bg-[#f2e3cf] px-3 py-2 font-mono-tech text-xs font-semibold text-[#171717] hover:border-[#e35342]"
                  >
                    Clear
                  </button>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {SKILL_CATEGORIES.map((category) => (
                <div
                  key={category.id}
                  className="rounded-xl border border-[#d4c4b0] bg-[#fffbf5]/90 p-4 shadow-sm"
                >
                  <div className="mb-3 flex items-center justify-between gap-2 border-b border-[#e8dccb] pb-2">
                    <h3 className="font-serif-display text-lg font-bold text-[#171717]">
                      {category.title}
                    </h3>
                    <span className="font-mono-tech text-[10px] font-bold text-[#c24234]">
                      {category.items.length}
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {category.items.map((item) => {
                      const matches =
                        normalizedQuery.length > 0 &&
                        item.toLowerCase().includes(normalizedQuery);
                      const dimmed =
                        normalizedQuery.length > 0 && !matches;

                      return (
                        <TechBadge
                          key={item}
                          label={item}
                          tone="cream"
                          logoClassName="h-[18px] w-[18px]"
                          highlighted={matches}
                          dimmed={dimmed}
                        />
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
