import { CheckCircle2 } from 'lucide-react';
import { EXPERIENCE_TIMELINE, type RoleLens } from '../data/content';
import { TechBadge } from './TechBadge';

interface ExperienceSectionProps {
  activeLens: RoleLens;
}

export function ExperienceSection({ activeLens }: ExperienceSectionProps) {
  return (
    <section
      id="experience"
      className="scroll-mt-16 border-t border-[#dadad3] bg-[#fbfbf9] py-16 transition-colors dark:border-[#2a2d35] dark:bg-[#14161a]"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
        <div className="mb-8">
          <h2 className="font-pin-display text-[28px] leading-[1.2] font-bold tracking-[-1.2px] text-[#000000] dark:text-[#ffffff]">
            Experience
          </h2>
          <p className="mt-1 text-[16px] leading-[1.4] text-[#62625b] dark:text-[#9ca3af]">
            Production AI pipelines, cloud deployments, and container orchestration.
          </p>
        </div>

        {/* Vertical Timeline */}
        <div className="relative space-y-6 pl-0 sm:pl-8">
          <div
            aria-hidden="true"
            className="absolute top-4 bottom-4 left-3 hidden w-0.5 bg-[#dadad3] sm:block dark:bg-[#2a2d35]"
          />

          {EXPERIENCE_TIMELINE.map((exp) => (
            <article key={exp.id} className="relative">
              <div
                aria-hidden="true"
                className="absolute top-6 -left-[25px] hidden h-3.5 w-3.5 rounded-full border-2 border-[#ffffff] bg-[#e60023] sm:block dark:border-[#14161a]"
              />

              <div className="rounded-[16px] bg-[#ffffff] p-6 dark:bg-[#1a1c20]">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <span className="inline-block rounded-full bg-[#c7f0da] px-3 py-1 text-[12px] leading-none font-bold text-[#103c25] dark:bg-[#123824] dark:text-[#86efac]">
                      {exp.badge}
                    </span>
                    <h3 className="mt-2 text-[22px] leading-[1.25] font-semibold text-[#000000] dark:text-[#ffffff]">
                      {exp.role}
                    </h3>
                    <p className="text-[14px] font-semibold text-[#62625b] dark:text-[#9ca3af]">
                      {exp.company} · {exp.location}
                    </p>
                  </div>
                  <span className="rounded-full bg-[#f6f6f3] px-3.5 py-1.5 text-[12px] leading-none font-bold text-[#000000] dark:bg-[#24272f] dark:text-[#f3f4f6]">
                    {exp.period}
                  </span>
                </div>

                <ul className="mt-4 space-y-2">
                  {exp.bullets.map((bullet, idx) => {
                    const matches = activeLens === 'all' || bullet.lenses.includes(activeLens);
                    return (
                      <li
                        key={idx}
                        className={`flex items-start gap-3 rounded-[16px] p-3 transition-opacity ${
                          matches
                            ? 'bg-[#f6f6f3] dark:bg-[#111214]'
                            : 'bg-[#fbfbf9] opacity-55 dark:bg-[#14161a]'
                        }`}
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#e60023]" />
                        <span className="flex-1 text-[14px] leading-[1.45] text-[#33332e] dark:text-[#e5e5e0]">
                          {bullet.text}
                        </span>
                        {bullet.metric && (
                          <span className="hidden shrink-0 rounded-full bg-[#ffffff] px-2.5 py-1 text-[12px] leading-none font-bold text-[#000000] sm:inline-block dark:bg-[#24272f] dark:text-[#f3f4f6]">
                            {bullet.metric}
                          </span>
                        )}
                      </li>
                    );
                  })}
                </ul>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {exp.stack.map((tech) => (
                    <TechBadge key={tech} label={tech} tone="cream" />
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
