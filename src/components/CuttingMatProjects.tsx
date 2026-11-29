import { useState, useRef } from 'react';
import {
  FEATURED_PROJECTS,
  SITE_CONFIG,
  type RoleLens,
  type ProjectCaseStudy,
} from '../data/content';
import { TechBadge } from './TechBadge';

type FilterLens = 'all' | RoleLens;

interface DragOffset {
  x: number;
  y: number;
}

const CARD_TILTS = ['-1.2deg', '1deg', '-0.75deg', '1.15deg'];
const RULER_TICKS = Array.from({ length: 18 }, (_, i) => i + 1);

interface PolaroidSticker {
  id: string;
  src: string;
  caption: string;
  tag: string;
  tilt: string;
}

const POLAROID_STICKERS: PolaroidSticker[] = [
  {
    id: 'polaroid-bw',
    src: SITE_CONFIG.portraits.bw,
    caption: 'Late-night systems debugging',
    tag: 'BLR // 2025',
    tilt: '-3deg',
  },
  {
    id: 'polaroid-crimson',
    src: SITE_CONFIG.portraits.crimson,
    caption: 'AI + Cloud Workbench',
    tag: 'SHIPPING',
    tilt: '2.5deg',
  },
];

export function CuttingMatProjects() {
  const [activeFilter, setActiveFilter] = useState<FilterLens>('all');
  const [expandedArch, setExpandedArch] = useState<Record<string, boolean>>({});
  const [offsets, setOffsets] = useState<Record<string, DragOffset>>({});
  const [zOrders, setZOrders] = useState<Record<string, number>>({});
  const topZRef = useRef(10);

  const filteredProjects =
    activeFilter === 'all'
      ? FEATURED_PROJECTS
      : FEATURED_PROJECTS.filter((p) => p.lenses.includes(activeFilter));

  const bringToFront = (id: string) => {
    topZRef.current += 1;
    const nextZ = topZRef.current;
    setZOrders((prev) => ({ ...prev, [id]: nextZ }));
  };

  const toggleArch = (id: string) => {
    setExpandedArch((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const resetBoard = () => {
    setOffsets({});
    setZOrders({});
    topZRef.current = 10;
  };

  const hasDraggedAny = Object.values(offsets).some((o) => o.x !== 0 || o.y !== 0);

  return (
    <section
      id="projects"
      className="relative scroll-mt-16 overflow-x-clip px-4 pt-12 pb-20 text-[#f2e3cf] sm:px-8 sm:pt-16"
    >
      {/* Top Workbench Doodle sitting right on the cutting mat edge */}
      <div
        aria-hidden="true"
        className="mx-auto -mb-3 flex max-w-[1160px] justify-center"
      >
        <svg width="260" height="72" viewBox="0 0 260 72" fill="none" className="text-[#e35342]">
          <path
            d="M36 66c22-18 52-24 94-24s72 6 94 24"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeDasharray="5 5"
          />
          <rect x="96" y="16" width="68" height="42" rx="7" stroke="currentColor" strokeWidth="2.2" fill="#212121" />
          <polyline points="112,33 121,39 112,45" stroke="#f2e3cf" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="127" y1="45" x2="144" y2="45" stroke="#f2e3cf" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="80" cy="48" r="5" stroke="currentColor" strokeWidth="2" />
          <circle cx="180" cy="48" r="5" stroke="currentColor" strokeWidth="2" />
        </svg>
      </div>

      {/* Layered Terracotta Backing Sheet (-1.2deg) under Rotated Dark Cutting Mat (+0.6deg) */}
      <div className="relative mx-auto max-w-[1180px]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -rotate-[1.15deg] rounded-[28px] bg-[#e35342] shadow-xl"
        />

        <div className="cutting-mat relative z-10 rounded-[28px] border-2 border-[#f2e3cf]/35 px-4 py-12 shadow-[0_24px_60px_rgba(0,0,0,0.55)] md:rotate-[0.45deg] sm:px-8 sm:py-16">
          {/* Top Cutting Mat Ruler Ticks (1 to 18) */}
          <div
            aria-hidden="true"
            className="mx-auto mb-8 hidden max-w-[1120px] select-none items-center justify-between border-b border-white/15 pb-2 font-mono-tech text-[10px] text-white/35 md:flex"
          >
            {RULER_TICKS.map((num) => (
              <div key={num} className="flex flex-col items-center gap-1">
                <span>{num}</span>
                <span className="h-2 w-px bg-white/25" />
              </div>
            ))}
          </div>

          <div className="mx-auto max-w-[1120px]">
        {/* Cutting Mat Header & Controls */}
        <div className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="mb-2 flex items-center gap-2 font-mono-tech text-xs uppercase tracking-[0.2em] text-[#e35342]">
              <span className="inline-block h-2 w-2 rounded-full bg-[#e35342]" />
              <span>Cutting Mat // Selected Builds</span>
            </div>
            <h2 className="font-serif-display text-3xl font-bold tracking-tight text-[#fffbf5] sm:text-5xl">
              Case studies on the board
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[#f2e3cf]/75 sm:text-base">
              Grab any die-cut sticker or Polaroid to rearrange the mat, inspect the architecture notes, or filter by engineering lens.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {(
              [
                { id: 'all', label: `All (${FEATURED_PROJECTS.length})` },
                { id: 'ai', label: 'AI & ML' },
                { id: 'cloud', label: 'Cloud & Infra' },
                { id: 'devops', label: 'DevOps & Auto' },
              ] as { id: FilterLens; label: string }[]
            ).map((pill) => {
              const active = activeFilter === pill.id;
              return (
                <button
                  key={pill.id}
                  type="button"
                  onClick={() => setActiveFilter(pill.id)}
                  className={`cursor-pointer rounded-full border px-3.5 py-1.5 font-mono-tech text-xs font-medium transition ${
                    active
                      ? 'border-[#e35342] bg-[#e35342] text-[#fffbf5] shadow-md shadow-[#e35342]/20'
                      : 'border-white/15 bg-white/5 text-[#f2e3cf]/80 hover:border-white/35 hover:text-[#fffbf5]'
                  }`}
                >
                  {pill.label}
                </button>
              );
            })}

            {hasDraggedAny && (
              <button
                type="button"
                onClick={resetBoard}
                className="cursor-pointer rounded-full border border-dashed border-[#f2e3cf]/35 px-3 py-1.5 font-mono-tech text-xs text-[#f2e3cf]/80 transition hover:border-[#e35342] hover:text-[#fffbf5]"
              >
                Reset Board
              </button>
            )}
          </div>
        </div>

        {/* Chalk Motto Corner Note */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-dashed border-white/10 pb-5">
          <p className="font-hand text-xl tracking-wide text-[#f2e3cf]/65 sm:text-2xl">
            &ldquo;Everything you build, ship it with care.&rdquo;
          </p>
          <span className="font-mono-tech text-[11px] uppercase tracking-widest text-white/40">
            Grid 10mm · Drag stickers anywhere
          </span>
        </div>

        {/* Draggable Die-Cut Sticker Grid */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          {filteredProjects.map((project, idx) => (
            <DraggableProjectSticker
              key={project.id}
              project={project}
              index={idx}
              tilt={CARD_TILTS[idx % CARD_TILTS.length]}
              offset={offsets[project.id] ?? { x: 0, y: 0 }}
              zIndex={zOrders[project.id] ?? idx + 1}
              isArchExpanded={!!expandedArch[project.id]}
              onToggleArch={() => toggleArch(project.id)}
              onBringToFront={() => bringToFront(project.id)}
              onUpdateOffset={(next) =>
                setOffsets((prev) => ({ ...prev, [project.id]: next }))
              }
            />
          ))}
        </div>

        {/* Bottom Polaroid Snapshots Strip */}
        <div className="mt-12 flex flex-col items-center justify-between gap-8 border-t border-white/10 pt-10 md:flex-row">
          <div className="max-w-md text-center md:text-left">
            <p className="font-hand text-2xl text-[#e35342]">
              Field Polaroids from the desk
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-[#f2e3cf]/75">
              Every project starts as pencil architecture on grid paper before turning into Docker containers, Terraform state, or multi-agent LLM pipelines.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-8">
            {POLAROID_STICKERS.map((photo, idx) => (
              <DraggablePolaroidSticker
                key={photo.id}
                photo={photo}
                offset={offsets[photo.id] ?? { x: 0, y: 0 }}
                zIndex={zOrders[photo.id] ?? 20 + idx}
                onBringToFront={() => bringToFront(photo.id)}
                onUpdateOffset={(next) =>
                  setOffsets((prev) => ({ ...prev, [photo.id]: next }))
                }
              />
            ))}
          </div>
        </div>
      </div>

          {/* Bottom Edge Ruler Line */}
          <div
            aria-hidden="true"
            className="mx-auto mt-12 hidden max-w-[1120px] select-none items-center justify-between border-t border-white/15 pt-2 font-mono-tech text-[10px] text-white/30 md:flex"
          >
            {RULER_TICKS.map((num) => (
              <div key={num} className="flex flex-col items-center gap-1">
                <span className="h-2 w-px bg-white/20" />
                <span>{num * 10}mm</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Peeking "About me" Polaroid Pull-Tab tucked beneath Cutting Mat (slides open on hover) */}
      <div className="relative z-20 mx-auto -mt-5 flex max-w-[1160px] justify-center">
        <a
          href="#experience"
          className="group relative flex flex-col items-center rounded-xl border-2 border-dashed border-[#e35342] bg-[#212121]/95 px-5 pt-3 pb-3 shadow-lg transition-all duration-300 hover:bg-[#171717]"
        >
          <span className="font-mono-tech text-[10px] font-bold uppercase tracking-[0.18em] text-[#e35342]">
            Pull Tab · About Me ↓
          </span>
          <div className="mt-2 flex items-center gap-3 rounded-sm bg-[#fffbf5] px-3 py-2 text-[#171717] shadow-md transition-transform duration-300 group-hover:translate-y-1.5 group-hover:-rotate-2 group-hover:scale-105">
            <img
              src={SITE_CONFIG.portraits.circle}
              alt={SITE_CONFIG.name}
              className="h-9 w-9 rounded-full border border-[#e35342] object-cover object-top"
            />
            <div className="text-left">
              <p className="font-hand text-xl leading-none text-[#e35342]">Puneeth :)</p>
              <p className="font-mono-tech text-[10px] text-[#444]">
                Experience &amp; Dossier
              </p>
            </div>
          </div>
        </a>
      </div>
    </section>
  );
}

interface DraggableProjectStickerProps {
  project: ProjectCaseStudy;
  index: number;
  tilt: string;
  offset: DragOffset;
  zIndex: number;
  isArchExpanded: boolean;
  onToggleArch: () => void;
  onBringToFront: () => void;
  onUpdateOffset: (next: DragOffset) => void;
}

function DraggableProjectSticker({
  project,
  index,
  tilt,
  offset,
  zIndex,
  isArchExpanded,
  onToggleArch,
  onBringToFront,
  onUpdateOffset,
}: DraggableProjectStickerProps) {
  const [dragging, setDragging] = useState(false);
  const dragOriginRef = useRef<{ startX: number; startY: number; baseX: number; baseY: number } | null>(null);

  const handlePointerDown = (e: React.PointerEvent<HTMLElement>) => {
    const target = e.target as HTMLElement;
    if (target.closest('button, a, summary, input, [data-no-drag="true"]')) {
      return;
    }
    onBringToFront();
    setDragging(true);
    dragOriginRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      baseX: offset.x,
      baseY: offset.y,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (!dragOriginRef.current) return;
    const dx = e.clientX - dragOriginRef.current.startX;
    const dy = e.clientY - dragOriginRef.current.startY;
    onUpdateOffset({
      x: dragOriginRef.current.baseX + dx,
      y: dragOriginRef.current.baseY + dy,
    });
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLElement>) => {
    if (!dragOriginRef.current) return;
    dragOriginRef.current = null;
    setDragging(false);
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  return (
    <article
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      style={{
        transform: `translate3d(${offset.x}px, ${offset.y}px, 0) rotate(${dragging ? '0deg' : tilt})`,
        zIndex: dragging ? zIndex + 50 : zIndex,
        touchAction: 'pan-y',
      }}
      className={`sticker-card relative flex flex-col justify-between rounded-xl p-5 text-[#171717] transition-shadow select-none sm:p-6 ${
        dragging ? 'cursor-grabbing shadow-2xl' : 'cursor-grab hover:shadow-2xl'
      }`}
    >
      {/* Top Stamp Strip */}
      <div>
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-[#d4c4b0]/70 pb-3">
          <div className="flex items-center gap-2">
            <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-[#171717] font-mono-tech text-[11px] font-bold text-[#fffbf5]">
              0{index + 1}
            </span>
            <span className="font-mono-tech text-[11px] font-semibold uppercase tracking-wider text-[#555]">
              {project.role}
            </span>
          </div>

          <span className="rounded-full border border-[#e35342]/30 bg-[#e35342]/10 px-2.5 py-0.5 font-mono-tech text-[11px] font-semibold text-[#c24234]">
            {project.status}
          </span>
        </div>

        {/* Title & Metric Callout */}
        <div className="flex flex-wrap items-start justify-between gap-3">
          <h3 className="font-serif-display text-2xl font-bold leading-snug text-[#171717]">
            {project.title}
          </h3>
          <span className="shrink-0 rounded-md border border-[#171717]/15 bg-[#f2e3cf] px-2.5 py-1 font-mono-tech text-[11px] font-semibold text-[#171717]">
            {project.impactMetric}
          </span>
        </div>

        <p className="mt-2 text-sm font-medium leading-relaxed text-[#3a3a3a]">
          {project.pitch}
        </p>

        {/* Problem / Approach / Result Notes */}
        <dl className="mt-4 space-y-2 rounded-lg border border-[#d4c4b0]/70 bg-[#f5ece3]/80 p-3.5 text-xs leading-relaxed text-[#2a2a2a]">
          <div>
            <dt className="inline font-mono-tech font-bold uppercase tracking-wider text-[#c24234]">
              Problem:{' '}
            </dt>
            <dd className="inline">{project.problem}</dd>
          </div>
          <div>
            <dt className="inline font-mono-tech font-bold uppercase tracking-wider text-[#171717]">
              Approach:{' '}
            </dt>
            <dd className="inline">{project.approach}</dd>
          </div>
          <div>
            <dt className="inline font-mono-tech font-bold uppercase tracking-wider text-[#171717]">
              Result:{' '}
            </dt>
            <dd className="inline font-medium text-[#171717]">{project.result}</dd>
          </div>
        </dl>

        {/* Expandable Inline Architecture Blueprint */}
        {isArchExpanded && (
          <div className="mt-3 rounded-lg border border-dashed border-[#e35342]/45 bg-[#171717] p-3.5 text-xs text-[#f2e3cf]">
            <p className="mb-2 font-mono-tech text-[10px] font-semibold uppercase tracking-[0.18em] text-[#e35342]">
              System Architecture Flow
            </p>
            <ol className="space-y-1.5">
              {project.architecture.map((step, i) => (
                <li key={step} className="flex items-start gap-2 leading-relaxed">
                  <span className="mt-0.5 font-mono-tech text-[10px] font-bold text-[#e35342]">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>
        )}
      </div>

      {/* Stack Badges & Actions */}
      <div className="mt-4 pt-2">
        <div className="flex flex-wrap gap-1.5">
          {project.stack.map((tech) => (
            <TechBadge key={tech} label={tech} tone="cream" />
          ))}
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#d4c4b0]/70 pt-3">
          <button
            type="button"
            onClick={onToggleArch}
            className="cursor-pointer rounded-md border border-[#171717]/20 bg-[#f2e3cf] px-3 py-1.5 font-mono-tech text-xs font-semibold text-[#171717] transition hover:border-[#e35342] hover:bg-[#e35342] hover:text-[#fffbf5]"
          >
            {isArchExpanded ? 'Hide Architecture' : 'Architecture'}
          </button>

          <div className="flex items-center gap-2">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-md border border-[#171717]/20 bg-[#fffbf5] px-3 py-1.5 font-mono-tech text-xs font-semibold text-[#171717] transition hover:border-[#171717] hover:bg-[#171717] hover:text-[#fffbf5]"
              >
                GitHub
                <span aria-hidden="true">↗</span>
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-md bg-[#e35342] px-3 py-1.5 font-mono-tech text-xs font-semibold text-[#fffbf5] transition hover:bg-[#c24234]"
              >
                Live Demo
                <span aria-hidden="true">↗</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

interface DraggablePolaroidStickerProps {
  photo: PolaroidSticker;
  offset: DragOffset;
  zIndex: number;
  onBringToFront: () => void;
  onUpdateOffset: (next: DragOffset) => void;
}

function DraggablePolaroidSticker({
  photo,
  offset,
  zIndex,
  onBringToFront,
  onUpdateOffset,
}: DraggablePolaroidStickerProps) {
  const [dragging, setDragging] = useState(false);
  const dragOriginRef = useRef<{ startX: number; startY: number; baseX: number; baseY: number } | null>(null);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    onBringToFront();
    setDragging(true);
    dragOriginRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      baseX: offset.x,
      baseY: offset.y,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragOriginRef.current) return;
    onUpdateOffset({
      x: dragOriginRef.current.baseX + (e.clientX - dragOriginRef.current.startX),
      y: dragOriginRef.current.baseY + (e.clientY - dragOriginRef.current.startY),
    });
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragOriginRef.current) return;
    dragOriginRef.current = null;
    setDragging(false);
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  return (
    <div
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      style={{
        transform: `translate3d(${offset.x}px, ${offset.y}px, 0) rotate(${dragging ? '0deg' : photo.tilt})`,
        zIndex: dragging ? zIndex + 50 : zIndex,
        touchAction: 'pan-y',
      }}
      className={`sticker-card relative w-[184px] select-none rounded-sm p-2.5 pb-4 text-[#171717] transition-shadow ${
        dragging ? 'cursor-grabbing shadow-2xl' : 'cursor-grab hover:shadow-2xl'
      }`}
    >
      <div className="relative h-40 w-full overflow-hidden rounded-[2px] bg-[#212121]">
        <img
          src={photo.src}
          alt={photo.caption}
          loading="lazy"
          draggable={false}
          className="h-full w-full scale-[1.14] object-cover object-top"
        />
      </div>
      <div className="mt-2.5 flex items-baseline justify-between gap-2 px-0.5">
        <p className="font-hand text-base leading-none text-[#171717]">
          {photo.caption}
        </p>
        <span className="font-mono-tech text-[9px] font-semibold text-[#c24234]">
          {photo.tag}
        </span>
      </div>
    </div>
  );
}
