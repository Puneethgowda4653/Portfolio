import { useState } from 'react';
import { ChevronDown, ChevronUp, ExternalLink, Github, Layers, PlayCircle } from 'lucide-react';
import { FEATURED_PROJECTS, type RoleLens } from '../data/content';
import { TechBadge } from './TechBadge';

interface ProjectsSectionProps {
  searchQuery: string;
}

export function ProjectsSection({ searchQuery }: ProjectsSectionProps) {
  const [filter, setFilter] = useState<RoleLens>('all');
  const [expandedArch, setExpandedArch] = useState<Record<string, boolean>>({});

  const q = searchQuery.trim().toLowerCase();

  const projects = FEATURED_PROJECTS.filter((p) => {
    const lensMatch = filter === 'all' || p.lenses.includes(filter);
    if (!lensMatch) return false;
    if (!q) return true;
    return (
      p.title.toLowerCase().includes(q) ||
      p.pitch.toLowerCase().includes(q) ||
      p.problem.toLowerCase().includes(q) ||
      p.approach.toLowerCase().includes(q) ||
      p.stack.some((s) => s.toLowerCase().includes(q))
    );
  });

  const toggleArchitecture = (id: string) => {
    setExpandedArch((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section
      id="projects"
      className="scroll-mt-16 border-t border-[#dadad3] bg-[#ffffff] py-16 transition-colors dark:border-[#2a2d35] dark:bg-[#111214]"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
        <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="font-pin-display text-[28px] leading-[1.2] font-bold tracking-[-1.2px] text-[#000000] dark:text-[#ffffff]">
              Featured Projects
            </h2>
            <p className="mt-1 text-[16px] leading-[1.4] text-[#62625b] dark:text-[#9ca3af]">
              Production systems &amp; case studies — Problem → Approach → Result.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {(
              [
                { id: 'all', label: 'All (4)' },
                { id: 'ai', label: 'AI & ML' },
                { id: 'cloud', label: 'Cloud & DevOps' },
                { id: 'automation', label: 'Automation' },
              ] as { id: RoleLens; label: string }[]
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`pin-focus rounded-full px-4 py-2 text-[13px] leading-none font-bold transition-colors ${
                  filter === tab.id
                    ? 'bg-[#000000] text-[#ffffff] dark:bg-[#e60023]'
                    : 'bg-[#f6f6f3] text-[#000000] hover:bg-[#e5e5e0] dark:bg-[#1f2228] dark:text-[#e5e5e0] dark:hover:bg-[#2b2f38]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {projects.map((project) => {
            const isOpen = !!expandedArch[project.id];
            return (
              <article
                key={project.id}
                className="flex flex-col justify-between rounded-[16px] bg-[#f6f6f3] p-6 transition-transform duration-200 hover:-translate-y-0.5 dark:bg-[#1a1c20]"
              >
                <div>
                  {/* Header Badges */}
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full bg-[#ffffff] px-3 py-1 text-[12px] leading-none font-bold text-[#000000] dark:bg-[#24272f] dark:text-[#f3f4f6]">
                      {project.role}
                    </span>
                    <div className="flex items-center gap-2">
                      <span className="rounded-full bg-[#c7f0da] px-3 py-1 text-[12px] leading-none font-bold text-[#103c25] dark:bg-[#123824] dark:text-[#86efac]">
                        {project.impactMetric}
                      </span>
                      <span className="rounded-full bg-[#e5e5e0] px-2.5 py-1 text-[11px] leading-none font-bold text-[#33332e] dark:bg-[#2b2f38] dark:text-[#d1d5db]">
                        {project.status}
                      </span>
                    </div>
                  </div>

                  {/* Title & One-line Pitch */}
                  <h3 className="mt-3 text-[20px] leading-[1.25] font-semibold text-[#000000] dark:text-[#ffffff]">
                    {project.title}
                  </h3>
                  <p className="mt-1 text-[15px] font-medium text-[#33332e] dark:text-[#d1d5db]">
                    {project.pitch}
                  </p>

                  {/* Problem -> Approach -> Result (3 short lines) */}
                  <dl className="mt-4 space-y-2 rounded-[16px] bg-[#ffffff] p-4 text-[13px] leading-[1.45] dark:bg-[#111214]">
                    <div className="flex gap-2">
                      <dt className="w-20 shrink-0 font-bold text-[#62625b] dark:text-[#9ca3af]">
                        Problem
                      </dt>
                      <dd className="text-[#33332e] dark:text-[#e5e5e0]">{project.problem}</dd>
                    </div>
                    <div className="flex gap-2">
                      <dt className="w-20 shrink-0 font-bold text-[#62625b] dark:text-[#9ca3af]">
                        Approach
                      </dt>
                      <dd className="text-[#33332e] dark:text-[#e5e5e0]">{project.approach}</dd>
                    </div>
                    <div className="flex gap-2">
                      <dt className="w-20 shrink-0 font-bold text-[#e60023] dark:text-[#ff4d67]">
                        Result
                      </dt>
                      <dd className="font-semibold text-[#000000] dark:text-[#ffffff]">
                        {project.result}
                      </dd>
                    </div>
                  </dl>

                  {/* Expandable Architecture View */}
                  {isOpen && (
                    <div className="mt-3 rounded-[16px] border border-[#dadad3] bg-[#ffffff] p-4 dark:border-[#2a2d35] dark:bg-[#111214]">
                      <div className="mb-2 text-[12px] font-bold tracking-wide text-[#e60023] uppercase dark:text-[#ff4d67]">
                        System Architecture Flow
                      </div>
                      <ol className="space-y-2">
                        {project.architecture.map((step, idx) => (
                          <li
                            key={step}
                            className="flex items-start gap-2.5 text-[13px] text-[#33332e] dark:text-[#d1d5db]"
                          >
                            <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#f6f6f3] text-[11px] font-bold text-[#000000] dark:bg-[#24272f] dark:text-[#ffffff]">
                              {idx + 1}
                            </span>
                            <span>{step}</span>
                          </li>
                        ))}
                      </ol>
                    </div>
                  )}
                </div>

                {/* Stack Tags & Action Buttons */}
                <div className="mt-4">
                  <div className="mb-4 flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <TechBadge key={tech} label={tech} tone="canvas" />
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#dadad3] pt-3.5 dark:border-[#2a2d35]">
                    <button
                      type="button"
                      onClick={() => toggleArchitecture(project.id)}
                      aria-expanded={isOpen}
                      className="pin-focus inline-flex h-9 items-center gap-1.5 rounded-[16px] bg-[#ffffff] px-3.5 text-[13px] leading-none font-bold text-[#000000] transition-colors hover:bg-[#e5e5e0] dark:bg-[#24272f] dark:text-[#ffffff] dark:hover:bg-[#2f333d]"
                    >
                      <Layers className="h-3.5 w-3.5 text-[#e60023]" />
                      Architecture
                      {isOpen ? (
                        <ChevronUp className="h-3.5 w-3.5" />
                      ) : (
                        <ChevronDown className="h-3.5 w-3.5" />
                      )}
                    </button>

                    <div className="flex flex-wrap items-center gap-2">
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="pin-focus inline-flex h-9 items-center gap-1.5 rounded-[16px] bg-[#e5e5e0] px-3.5 text-[13px] leading-none font-bold text-[#000000] transition-colors hover:bg-[#c8c8c1] dark:bg-[#24272f] dark:text-[#ffffff] dark:hover:bg-[#323640]"
                        >
                          <Github className="h-3.5 w-3.5" />
                          GitHub
                        </a>
                      )}
                      {project.demoVideoUrl && (
                        <a
                          href={project.demoVideoUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="pin-focus inline-flex h-9 items-center gap-1.5 rounded-[16px] bg-[#e5e5e0] px-3.5 text-[13px] leading-none font-bold text-[#000000] transition-colors hover:bg-[#c8c8c1] dark:bg-[#24272f] dark:text-[#ffffff]"
                        >
                          <PlayCircle className="h-3.5 w-3.5" />
                          Demo Video
                        </a>
                      )}
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="pin-focus inline-flex h-9 items-center gap-1.5 rounded-[16px] bg-[#e60023] px-3.5 text-[13px] leading-none font-bold text-[#ffffff] transition-colors hover:bg-[#cc001f]"
                        >
                          Live Demo
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {projects.length === 0 && (
          <div className="rounded-[16px] bg-[#f6f6f3] p-8 text-center dark:bg-[#1a1c20]">
            <p className="text-[16px] font-semibold text-[#000000] dark:text-[#ffffff]">
              No projects matched &ldquo;{searchQuery}&rdquo;
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
