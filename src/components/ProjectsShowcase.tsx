import { useEffect, useState, type MouseEvent } from 'react';
import { ArrowUpRight, Check, Eye, ExternalLink, Terminal, X } from 'lucide-react';
import {
  getProjectHref,
  type Locale,
  type ProjectCaseStudy,
  type ProjectCategory,
} from '../data/portfolio';

interface CopyLabels {
  filters: Record<ProjectCategory, string>;
  quickView: string;
  fullCaseStudy: string;
  inspectOverlay: string;
  screensLabel: string;
  demoLabel: string;
  codeLabel: string;
  backLabel: string;
  frontLabel: string;
  modalClose: string;
}

interface Props {
  locale: Locale;
  projects: ProjectCaseStudy[];
  labels: CopyLabels;
}

const FILTER_ORDER: ProjectCategory[] = ['all', 'go-prod', 'data-ml', 'backend-platforms'];

export default function ProjectsShowcase({ locale, projects, labels }: Props) {
  const [category, setCategory] = useState<ProjectCategory>('all');
  const [modalSlug, setModalSlug] = useState<string | null>(null);
  const [activeSlide, setActiveSlide] = useState(0);

  const filtered =
    category === 'all' ? projects : projects.filter((project) => project.category === category);

  const modalProject = projects.find((p) => p.slug === modalSlug) || null;

  useEffect(() => {
    setActiveSlide(0);
  }, [modalSlug]);

  useEffect(() => {
    if (!modalSlug) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setModalSlug(null);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [modalSlug]);

  const handleSpotlight = (e: MouseEvent<HTMLElement>) => {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--spot-x', `${e.clientX - rect.left}px`);
    el.style.setProperty('--spot-y', `${e.clientY - rect.top}px`);
    el.style.setProperty('--spot-opacity', '1');
  };

  const resetSpotlight = (e: MouseEvent<HTMLElement>) => {
    e.currentTarget.style.setProperty('--spot-opacity', '0');
  };

  const countFor = (cat: ProjectCategory) =>
    cat === 'all' ? projects.length : projects.filter((p) => p.category === cat).length;

  return (
    <div>
      {/* Filter Bar (swipeable horizontal rail on mobile, wrap on desktop) */}
      <div className="flex flex-nowrap sm:flex-wrap items-center gap-2 sm:gap-2.5 overflow-x-auto no-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0 pb-4 sm:pb-6 mb-6 sm:mb-8 border-b border-[#e2e8f0]">
        {FILTER_ORDER.map((cat) => {
          const isActive = category === cat;
          return (
            <button
              key={cat}
              type="button"
              aria-pressed={isActive}
              onClick={() => setCategory(cat)}
              className="filter-pill shrink-0 whitespace-nowrap px-3.5 sm:px-4 py-2 rounded-xl border-2 text-xs sm:text-sm font-bold transition-all cursor-pointer inline-flex items-center gap-2"
            >
              <span>{labels.filters[cat]}</span>
              <span
                className={`font-mono-code text-[11px] px-1.5 py-0.5 rounded-md ${
                  isActive ? 'bg-[#ea580c] text-white' : 'bg-[#f1f5f9] text-[#475569]'
                }`}
              >
                {countFor(cat)}
              </span>
            </button>
          );
        })}
      </div>

      {/* 3-Column Architectural Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((project) => {
          const previews = project.previews || [];
          const leadPreview = previews[0];
          const detailHref = getProjectHref(locale, project.slug);

          return (
            <article
              key={project.slug}
              onMouseMove={handleSpotlight}
              onMouseLeave={resetSpotlight}
              className="arch-card arch-card-hover overflow-hidden flex flex-col justify-between group"
            >
              {/* Top Media / Blueprint Frame */}
              {leadPreview ? (
                <button
                  type="button"
                  onClick={() => setModalSlug(project.slug)}
                  className="relative w-full aspect-[16/10] bg-[#f1f5f9] border-b-2 border-[#e2e8f0] overflow-hidden cursor-pointer text-left block"
                  aria-label={`${project.title} — ${labels.quickView}`}
                >
                  <img
                    src={leadPreview.src}
                    alt={`${project.title} preview`}
                    loading="lazy"
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                  <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#000000] text-white font-mono-code text-[10.5px] font-bold shadow-md">
                    {project.badge}
                  </span>
                  {previews.length > 1 && (
                    <span className="absolute bottom-3 right-3 px-2.5 py-1 rounded-md bg-[#000000]/85 text-white font-mono-code text-[10px] font-bold">
                      {previews.length} {labels.screensLabel}
                    </span>
                  )}
                  <span className="sm:hidden absolute bottom-3 left-3 px-2.5 py-1 rounded-md bg-white/95 text-[#09090b] border border-black/10 font-mono-code text-[10px] font-bold shadow-xs">
                    {labels.quickView} ↗
                  </span>
                  <span className="hidden sm:flex absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors items-center justify-center">
                    <span className="opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300 px-3.5 py-1.5 rounded-full bg-[#000000] text-white text-xs font-bold shadow-lg">
                      {labels.inspectOverlay}
                    </span>
                  </span>
                </button>
              ) : (
                <a
                  href={detailHref}
                  className="relative w-full aspect-[16/10] bg-[#09090b] text-white border-b-2 border-[#e2e8f0] p-5 flex flex-col justify-between overflow-hidden"
                >
                  <div
                    className="pointer-events-none absolute inset-0 opacity-20"
                    style={{
                      backgroundImage:
                        'linear-gradient(to right, rgba(255,255,255,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.12) 1px, transparent 1px)',
                      backgroundSize: '24px 24px',
                    }}
                  />
                  <div className="relative z-10 flex items-center justify-between gap-2">
                    <span className="px-2.5 py-1 rounded-full bg-white/10 border border-white/15 font-mono-code text-[10px] font-bold text-[#f97316]">
                      {project.badge}
                    </span>
                    <Terminal className="w-4 h-4 text-slate-400" />
                  </div>
                  <div className="relative z-10 font-mono-code text-[11px] space-y-1.5 text-slate-300">
                    <div className="text-[10px] uppercase tracking-widest text-slate-500">
                      {project.blueprintTag}
                    </div>
                    {project.blueprintLines?.map((line) => (
                      <div key={line} className="truncate border-l-2 border-[#ea580c] pl-2.5">
                        {line}
                      </div>
                    ))}
                  </div>
                </a>
              )}

              {/* Card Body */}
              <div className="p-6 flex-1 flex flex-col justify-between relative z-10">
                <div>
                  <div className="flex items-center justify-between gap-2 font-mono-code text-[11px] font-bold text-[#475569]">
                    <span>
                      {project.order} // {project.role}
                    </span>
                    <span className="text-[#64748b] font-normal">{project.period}</span>
                  </div>

                  <h3 className="mt-2 text-xl font-black tracking-tight text-[#000000] group-hover:underline decoration-2 underline-offset-4">
                    <a href={detailHref}>{project.title}</a>
                  </h3>

                  <p className="mt-2.5 text-sm text-[#1e293b] leading-relaxed">{project.summary}</p>

                  <ul className="mt-4 pt-3.5 border-t border-[#e2e8f0] space-y-2">
                    {project.highlights.slice(0, 2).map((h) => (
                      <li key={h} className="flex items-start gap-2 text-xs text-[#334155] leading-snug">
                        <Check className="w-3.5 h-3.5 text-[#ea580c] shrink-0 mt-0.5 stroke-[2.5]" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5">
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="font-mono-code text-[10.5px] font-semibold px-2.5 py-0.5 rounded-md bg-[#0f172a] text-white"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="pt-3.5 border-t border-[#e2e8f0] flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5">
                      {leadPreview && (
                        <button
                          type="button"
                          onClick={() => setModalSlug(project.slug)}
                          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-[#cbd5e1] text-xs font-bold text-[#0f172a] hover:border-black hover:bg-[#f8fafc] transition-colors cursor-pointer"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>{labels.quickView}</span>
                        </button>
                      )}
                      {project.live && (
                        <a
                          href={project.live}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-[#cbd5e1] text-xs font-bold text-[#0f172a] hover:border-black transition-colors"
                          aria-label={`${labels.demoLabel}: ${project.title}`}
                        >
                          <ExternalLink className="w-3.5 h-3.5 text-[#ea580c]" />
                        </a>
                      )}
                      {(project.github || project.githubBack) && (
                        <a
                          href={project.github || project.githubBack}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-[#cbd5e1] text-xs font-bold text-[#0f172a] hover:border-black transition-colors"
                          aria-label={`GitHub: ${project.title}`}
                        >
                          <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                            <path d="M9 18c-4.51 2-5-2-7-2" />
                          </svg>
                        </a>
                      )}
                    </div>

                    <a
                      href={detailHref}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#000000] text-white text-xs font-bold hover:bg-[#ea580c] transition-colors"
                    >
                      <span>{labels.fullCaseStudy}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Quick-Preview Modal (Bottom-sheet on mobile, centered dialog on desktop) */}
      {modalProject && (
        <div
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="quick-modal-title"
          onClick={() => setModalSlug(null)}
        >
          <div
            className="bg-white border-t-2 sm:border-2 border-black rounded-t-2xl sm:rounded-2xl max-w-3xl w-full max-h-[92dvh] sm:max-h-[90vh] flex flex-col overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <header className="bg-[#000000] text-white px-4 sm:px-6 py-3.5 sm:py-4 flex items-center justify-between gap-3 shrink-0">
              <div className="min-w-0">
                <div className="font-mono-code text-[10.5px] sm:text-[11px] font-bold uppercase tracking-wider text-[#f97316] truncate">
                  {modalProject.badge} · {modalProject.period}
                </div>
                <h3 id="quick-modal-title" className="text-base sm:text-xl font-black tracking-tight mt-0.5 truncate">
                  {modalProject.title} — {modalProject.role}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setModalSlug(null)}
                aria-label={labels.modalClose}
                className="w-10 h-10 rounded-lg bg-white/10 hover:bg-white/20 grid place-items-center text-white transition-colors cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </header>

            <div className="overflow-y-auto">
              {modalProject.previews && modalProject.previews[activeSlide] && (
                <div className="bg-[#f8fafc] border-b border-[#e2e8f0] p-3 sm:p-4">
                  <img
                    src={modalProject.previews[activeSlide].src}
                    alt={`${modalProject.title} — ${modalProject.previews[activeSlide].label}`}
                    className="max-h-[260px] sm:max-h-[380px] w-full object-contain rounded-lg border border-[#e2e8f0] bg-white mx-auto"
                  />
                  <div className="mt-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                    <p className="text-xs text-[#475569]">
                      {modalProject.previews[activeSlide].caption}
                    </p>
                    {modalProject.previews.length > 1 && (
                      <div className="flex flex-nowrap sm:flex-wrap gap-1.5 overflow-x-auto no-scrollbar pb-0.5" role="tablist">
                        {modalProject.previews.map((item, idx) => (
                          <button
                            key={item.label}
                            type="button"
                            role="tab"
                            aria-selected={idx === activeSlide}
                            onClick={() => setActiveSlide(idx)}
                            className="gallery-tab shrink-0 whitespace-nowrap px-3 py-1.5 rounded-lg border text-xs font-bold cursor-pointer transition-colors"
                          >
                            {item.label}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              )}

              <div className="p-4 sm:p-6 space-y-4">
                <p className="text-sm text-[#1e293b] leading-relaxed">{modalProject.summary}</p>
                <ul className="space-y-1.5">
                  {modalProject.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2 text-xs sm:text-sm text-[#334155]">
                      <Check className="w-4 h-4 text-[#ea580c] shrink-0 mt-0.5 stroke-[2.5]" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-4 border-t border-[#e2e8f0] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-1.5">
                    {modalProject.tech.map((t) => (
                      <span
                        key={t}
                        className="font-mono-code text-[11px] font-semibold px-2.5 py-0.5 rounded-md bg-[#0f172a] text-white"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="grid grid-cols-1 min-[400px]:flex items-center gap-2 w-full sm:w-auto">
                    {modalProject.live && (
                      <a
                        href={modalProject.live}
                        target="_blank"
                        rel="noreferrer"
                        className="btn-outline-arch h-11 sm:h-auto px-3.5 py-2 rounded-xl text-xs font-bold flex-1 sm:flex-initial"
                      >
                        <span>{labels.demoLabel}</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                    <a
                      href={getProjectHref(locale, modalProject.slug)}
                      className="btn-kinetic h-11 sm:h-auto px-4 py-2 rounded-xl text-xs font-bold flex-1 sm:flex-initial"
                    >
                      <span>{labels.fullCaseStudy}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
