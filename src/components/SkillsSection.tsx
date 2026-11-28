import { SKILL_CATEGORIES, type RoleLens } from '../data/content';
import { TechBadge } from './TechBadge';

interface SkillsSectionProps {
  activeLens: RoleLens;
  searchQuery: string;
}

export function SkillsSection({ activeLens, searchQuery }: SkillsSectionProps) {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  return (
    <section
      id="skills"
      className="scroll-mt-16 border-t border-[#dadad3] bg-[#ffffff] py-16 transition-colors dark:border-[#2a2d35] dark:bg-[#111214]"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
        <div className="mb-8">
          <h2 className="font-pin-display text-[28px] leading-[1.2] font-bold tracking-[-1.2px] text-[#000000] dark:text-[#ffffff]">
            Skills
          </h2>
          <p className="mt-1 text-[16px] leading-[1.4] text-[#62625b] dark:text-[#9ca3af]">
            Grouped by engineering domain across AI/ML, Backend, Frontend, Cloud, DevOps, Databases, and Tools.
          </p>
        </div>

        <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {SKILL_CATEGORIES.map((category) => {
            const isHighlighted = activeLens === 'all' || category.lenses.includes(activeLens);
            return (
              <div
                key={category.id}
                className={`rounded-[16px] bg-[#f6f6f3] p-5 transition-opacity dark:bg-[#1a1c20] ${
                  isHighlighted ? 'opacity-100' : 'opacity-60'
                }`}
              >
                <div className="mb-3 flex items-center justify-between gap-2">
                  <h3 className="text-[17px] leading-[1.3] font-semibold text-[#000000] dark:text-[#ffffff]">
                    {category.title}
                  </h3>
                  {isHighlighted && activeLens !== 'all' && (
                    <span className="rounded-full bg-[#e60023] px-2.5 py-1 text-[11px] leading-none font-bold text-[#ffffff]">
                      Match
                    </span>
                  )}
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {category.items.map((item) => {
                    const isMatch =
                      normalizedQuery.length > 0 && item.toLowerCase().includes(normalizedQuery);
                    const isDimmed =
                      normalizedQuery.length > 0 && !item.toLowerCase().includes(normalizedQuery);
                    return (
                      <TechBadge
                        key={item}
                        label={item}
                        highlighted={isMatch}
                        dimmed={isDimmed}
                        tone="canvas"
                        logoClassName="h-[18px] w-[18px]"
                      />
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
