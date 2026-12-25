import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'framer-motion'
import { ArrowUpRight, GitBranch, Plus } from 'lucide-react'
import { useState, type MouseEvent } from 'react'
import {
  PROJECTS,
  TRACK_LENSES,
  TRACK_ORDER,
  type EngineeringProject,
  type ProjectCategory,
  type TrackLensId,
} from '../data/projects'
import { EDITORIAL_EASE, SCROLL_VIEWPORT } from '../lib/motion'
import { Magnetic } from './Magnetic'

interface SelectedWorkSectionProps {
  activeTrack: TrackLensId
  expandedId: string | null
  onSelectTrack: (track: TrackLensId) => void
  onToggleProject: (id: string) => void
}

function trackCssColor(category: ProjectCategory): string {
  if (category === 'AI') return 'var(--track-ai)'
  if (category === 'Software') return 'var(--track-swe)'
  return 'var(--track-motion)'
}

export function SelectedWorkSection({
  activeTrack,
  expandedId,
  onSelectTrack,
  onToggleProject,
}: SelectedWorkSectionProps) {
  const [hoveredProject, setHoveredProject] = useState<EngineeringProject | null>(null)
  const prefersReducedMotion = useReducedMotion()
  const lens = TRACK_LENSES[activeTrack]

  const previewX = useMotionValue(0)
  const previewY = useMotionValue(0)
  const smoothPreviewX = useSpring(previewX, { stiffness: 300, damping: 28, mass: 0.45 })
  const smoothPreviewY = useSpring(previewY, { stiffness: 300, damping: 28, mass: 0.45 })

  const filteredProjects =
    activeTrack === 'all'
      ? PROJECTS
      : PROJECTS.filter((project) => project.tracks.includes(activeTrack))

  const handleListMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion) return
    const clampedX = Math.min(event.clientX + 28, window.innerWidth - 340)
    const clampedY = Math.max(24, event.clientY - 120)
    previewX.set(clampedX)
    previewY.set(clampedY)
  }

  return (
    <section
      id="work"
      aria-labelledby="selected-work-heading"
      className="relative hairline-b px-4 py-16 sm:px-8 lg:px-12 lg:py-24"
    >
      <div className="mx-auto max-w-5xl">
        {/* Section Header + Synced Multi-Track Filter Pills */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={SCROLL_VIEWPORT}
          transition={{ duration: 0.7, ease: EDITORIAL_EASE }}
          className="mb-10 flex flex-col justify-between gap-6 hairline-b pb-7 sm:mb-12 xl:flex-row xl:items-end"
        >
          <div>
            <span className="meta-mono" style={{ color: 'var(--accent-active)' }}>
              01 / Selected Work
            </span>
            <h2
              id="selected-work-heading"
              className="font-syne mt-2.5 text-3xl font-extrabold tracking-[-0.035em] sm:text-4xl"
            >
              {lens.worksHeading}
            </h2>
          </div>

          {/* Interactive Filter Tabs synced with Multi-Track Timeline */}
          <div
            role="tablist"
            aria-label="Filter projects by track"
            className="inline-flex max-w-full self-start overflow-x-auto rounded-full hairline-border p-1 whitespace-nowrap xl:self-auto"
            style={{ backgroundColor: 'var(--bg-surface)' }}
          >
            {TRACK_ORDER.map((trackId) => {
              const isSelected = activeTrack === trackId
              const count =
                trackId === 'all'
                  ? PROJECTS.length
                  : PROJECTS.filter((p) => p.tracks.includes(trackId)).length
              const label = trackId === 'all' ? 'All' : TRACK_LENSES[trackId].shortLabel

              return (
                <button
                  key={trackId}
                  id={`work-filter-${trackId.toLowerCase()}`}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => {
                    setHoveredProject(null)
                    onSelectTrack(trackId)
                  }}
                  className="relative inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold tracking-wide transition-colors duration-200 sm:px-4"
                  style={{ color: isSelected ? '#110D1D' : 'var(--text-muted)' }}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="selectedWorkActiveTab"
                      transition={{ duration: 0.4, ease: EDITORIAL_EASE }}
                      className="absolute inset-0 rounded-full"
                      style={{ backgroundColor: 'var(--accent-active)' }}
                    />
                  )}
                  <span className="relative z-10">{label}</span>
                  <span
                    className="relative z-10 font-mono text-[10px]"
                    style={{
                      color: isSelected ? 'rgba(17,13,29,0.72)' : 'var(--text-faint)',
                    }}
                  >
                    {String(count).padStart(2, '0')}
                  </span>
                </button>
              )
            })}
          </div>
        </motion.div>

        {/* Editorial Index Rows */}
        <motion.div
          layout
          onMouseMove={handleListMouseMove}
          onMouseLeave={() => setHoveredProject(null)}
          className="space-y-4 md:space-y-0"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => {
              const isOpen = expandedId === project.id
              const [shortName, subtitle] = project.title.split(' — ')
              const accentColor = trackCssColor(project.category)

              return (
                <motion.article
                  layout
                  key={project.id}
                  id={`project-card-${project.id}`}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.4, ease: EDITORIAL_EASE }}
                  onMouseEnter={() => setHoveredProject(project)}
                  className="rounded-2xl hairline-border p-5 transition-colors duration-300 md:rounded-none md:border-x-0 md:border-t-0 md:bg-transparent md:p-0"
                  style={{
                    backgroundColor: 'transparent',
                    borderBottomColor: 'var(--border-hairline)',
                  }}
                >
                  {/* Row Trigger */}
                  <button
                    id={`project-row-${project.id}`}
                    type="button"
                    data-cursor="VIEW"
                    aria-expanded={isOpen}
                    aria-controls={`project-panel-${project.id}`}
                    onClick={() => onToggleProject(project.id)}
                    className="group flex w-full cursor-pointer flex-col justify-between gap-4 text-left md:flex-row md:items-center md:py-7"
                  >
                    <div className="flex items-baseline gap-4 sm:gap-6">
                      <span
                        className="font-mono text-xs font-medium tracking-[0.14em] tabular-nums"
                        style={{ color: accentColor }}
                      >
                        /{project.index}
                      </span>

                      <div>
                        <h3
                          className="font-syne text-xl leading-[1.1] font-bold tracking-[-0.03em] transition-transform duration-300 sm:text-3xl lg:text-[2.15rem] md:group-hover:translate-x-2.5"
                          style={{
                            color: isOpen ? accentColor : 'var(--text-primary)',
                          }}
                        >
                          {shortName}
                        </h3>
                        {subtitle && (
                          <p
                            className="mt-1 text-xs font-medium transition-transform duration-300 sm:text-sm md:group-hover:translate-x-2.5"
                            style={{ color: 'var(--text-muted)' }}
                          >
                            {subtitle}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3 pl-9 md:justify-end md:pl-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className="rounded-md hairline-border px-2 py-0.5 font-mono text-[10px]"
                          style={{
                            backgroundColor: 'var(--bg-surface)',
                            color: accentColor,
                          }}
                        >
                          {project.clipCode} · {project.duration}
                        </span>
                        {project.uiDesignedByMe && (
                          <span
                            className="inline-flex items-center rounded-full hairline-border px-2.5 py-0.5 font-mono text-[10px] tracking-[0.1em] uppercase"
                            style={{ color: accentColor }}
                          >
                            Crafted by Me
                          </span>
                        )}
                        <span className="meta-mono" style={{ color: 'var(--text-muted)' }}>
                          {project.categoryLabel}
                        </span>
                      </div>

                      <span
                        aria-hidden="true"
                        className={`inline-flex h-8.5 w-8.5 shrink-0 items-center justify-center rounded-full hairline-border transition-all duration-300 ${
                          isOpen ? 'rotate-45' : ''
                        }`}
                        style={{
                          backgroundColor: isOpen ? accentColor : 'var(--bg-surface)',
                          color: isOpen ? '#110D1D' : 'var(--text-primary)',
                        }}
                      >
                        <Plus className="h-4 w-4" />
                      </span>
                    </div>
                  </button>

                  {!isOpen && (
                    <p
                      className="mt-2.5 line-clamp-2 pl-9 text-xs leading-relaxed md:hidden"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      {project.problemSolution}
                    </p>
                  )}

                  {/* Inline Case Study & System Blueprint Drawer */}
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`project-panel-${project.id}`}
                        role="region"
                        aria-labelledby={`project-row-${project.id}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.42, ease: EDITORIAL_EASE }}
                        className="overflow-hidden"
                      >
                        <div
                          className="mt-4 grid grid-cols-1 gap-6 rounded-2xl hairline-border p-5 sm:p-7 md:mt-0 md:mb-7 lg:grid-cols-12 lg:gap-8"
                          style={{ backgroundColor: 'var(--bg-surface)' }}
                        >
                          {/* Left: Architecture Schematic + Metrics */}
                          <div className="space-y-3 lg:col-span-5">
                            <div
                              className="overflow-hidden rounded-xl hairline-border p-4"
                              style={{ backgroundColor: '#110D1D' }}
                            >
                              <div className="mb-3 flex items-center justify-between">
                                <span className="meta-mono text-[#e0b1cb]">
                                  {project.clipCode} // BLUEPRINT
                                </span>
                                <span className="h-1.5 w-1.5 rounded-full bg-[#e0b1cb]" />
                              </div>
                              <ProjectBlueprintSchematic projectId={project.id} />
                              <div className="mt-3 border-t border-[#e0b1cb]/15 pt-2.5 font-mono text-[10.5px] tracking-[0.05em] text-[#A99FBE]">
                                {project.architectureNote}
                              </div>
                            </div>

                            {/* 3 Key Metrics */}
                            <div className="grid grid-cols-3 gap-2">
                              {project.metrics.map((m) => (
                                <div
                                  key={m.label}
                                  className="rounded-xl hairline-border p-2.5"
                                  style={{ backgroundColor: 'var(--bg-canvas)' }}
                                >
                                  <div
                                    className="font-mono text-[9.5px] tracking-wider uppercase"
                                    style={{ color: 'var(--text-faint)' }}
                                  >
                                    {m.label}
                                  </div>
                                  <div className="mt-0.5 text-xs font-semibold">{m.value}</div>
                                </div>
                              ))}
                            </div>
                          </div>

                          {/* Right: Problem -> Solution, Stack & Links */}
                          <div className="flex flex-col justify-between lg:col-span-7">
                            <div>
                              <div className="flex flex-wrap items-center gap-2.5">
                                <span className="meta-mono" style={{ color: accentColor }}>
                                  Context → Execution
                                </span>
                              </div>

                              <p
                                className="mt-3 text-sm leading-[1.78] sm:text-[15px]"
                                style={{ color: 'var(--text-primary)' }}
                              >
                                {project.problemSolution}
                              </p>

                              <ul
                                aria-label="Technologies used"
                                className="mt-5 flex flex-wrap gap-1.5"
                              >
                                {project.techStack.map((tech) => (
                                  <li
                                    key={tech}
                                    className="rounded-md hairline-border px-2.5 py-1 font-mono text-[11px]"
                                    style={{
                                      backgroundColor: 'var(--bg-canvas)',
                                      color: 'var(--text-primary)',
                                    }}
                                  >
                                    {tech}
                                  </li>
                                ))}
                              </ul>
                            </div>

                            <div className="mt-6 flex flex-wrap items-center gap-3 hairline-t pt-5">
                              {project.liveUrl && (
                                <Magnetic strength={0.16}>
                                  <a
                                    id={`project-live-${project.id}`}
                                    data-cursor="OPEN"
                                    href={project.liveUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="group/btn inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition-opacity hover:opacity-90"
                                    style={{ backgroundColor: accentColor, color: '#110D1D' }}
                                  >
                                    <span>{project.externalLabel ?? 'Live Showcase'}</span>
                                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                                  </a>
                                </Magnetic>
                              )}

                              {project.githubUrl && (
                                <Magnetic strength={0.16}>
                                  <a
                                    id={`project-github-${project.id}`}
                                    data-cursor="OPEN"
                                    href={project.githubUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="group/btn inline-flex items-center gap-2 rounded-full hairline-border px-4 py-2 text-xs font-medium transition-colors"
                                    style={{
                                      backgroundColor: 'var(--bg-canvas)',
                                      color: 'var(--text-primary)',
                                    }}
                                  >
                                    <GitBranch className="h-3.5 w-3.5" style={{ color: accentColor }} />
                                    <span>Source on GitHub</span>
                                    <ArrowUpRight
                                      className="h-3.5 w-3.5 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                                      style={{ color: accentColor }}
                                    />
                                  </a>
                                </Magnetic>
                              )}
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.article>
              )
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Desktop Floating Cursor-Following Blueprint Preview Card */}
      {!prefersReducedMotion && (
        <motion.div
          aria-hidden="true"
          style={{ x: smoothPreviewX, y: smoothPreviewY }}
          className="pointer-events-none fixed top-0 left-0 z-40 hidden xl:block"
        >
          <AnimatePresence>
            {hoveredProject && expandedId !== hoveredProject.id && (
              <motion.div
                key={hoveredProject.id}
                initial={{ opacity: 0, scale: 0.92, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.92, y: 8 }}
                transition={{ duration: 0.22, ease: EDITORIAL_EASE }}
                className="w-[305px] overflow-hidden rounded-2xl border border-[#e0b1cb]/35 bg-[#231942]/96 p-4 text-[#F7F4FA] shadow-[0_26px_65px_rgba(5,3,12,0.85)] backdrop-blur-md"
              >
                <div className="mb-2.5 flex items-center justify-between">
                  <span className="meta-mono text-[#e0b1cb]">
                    {hoveredProject.clipCode} · {hoveredProject.duration}
                  </span>
                  <span className="font-mono text-[9.5px] text-[#A99FBE]">
                    /{hoveredProject.index}
                  </span>
                </div>

                <div className="rounded-xl border border-[#e0b1cb]/18 bg-[#110D1D] p-3">
                  <ProjectBlueprintSchematic projectId={hoveredProject.id} />
                </div>

                <p className="mt-2.5 font-mono text-[10.5px] leading-snug text-[#F7F4FA]">
                  {hoveredProject.architectureNote}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </section>
  )
}

function ProjectBlueprintSchematic({ projectId }: { projectId: string }) {
  switch (projectId) {
    case 'kbm-platform':
    case 'ai-lms-graduation':
      return (
        <svg viewBox="0 0 260 105" className="h-24 w-full" fill="none">
          <rect x="8" y="16" width="66" height="28" rx="6" stroke="#e0b1cb" strokeOpacity="0.5" fill="#231942" />
          <text x="15" y="33" fill="#F7F4FA" fontSize="8.2" fontFamily="JetBrains Mono, monospace">PDF CHUNKS</text>
          <rect x="8" y="58" width="66" height="28" rx="6" stroke="#e0b1cb" strokeOpacity="0.3" fill="#171128" />
          <text x="15" y="75" fill="#A99FBE" fontSize="8.2" fontFamily="JetBrains Mono, monospace">CHROMADB</text>
          <path d="M74 30 H100 V52 H114 M74 72 H100 V52" stroke="#e0b1cb" strokeOpacity="0.65" strokeWidth="1.2" />
          <rect x="114" y="35" width="66" height="34" rx="6" stroke="#e0b1cb" fill="#231942" />
          <text x="122" y="55" fill="#e0b1cb" fontSize="8.2" fontWeight="600" fontFamily="JetBrains Mono, monospace">RAG ENGINE</text>
          <path d="M180 52 H198" stroke="#e0b1cb" strokeWidth="1.2" />
          <rect x="198" y="26" width="54" height="52" rx="6" stroke="#e0b1cb" strokeOpacity="0.45" fill="#171128" />
          <text x="205" y="48" fill="#F7F4FA" fontSize="8" fontFamily="JetBrains Mono, monospace">.NET 10</text>
          <text x="205" y="62" fill="#e0b1cb" fontSize="7.8" fontFamily="JetBrains Mono, monospace">REACT UI</text>
        </svg>
      )
    case 'eventify-microservices':
      return (
        <svg viewBox="0 0 260 105" className="h-24 w-full" fill="none">
          <rect x="10" y="36" width="58" height="32" rx="6" stroke="#c5b8f8" fill="#231942" />
          <text x="17" y="55" fill="#c5b8f8" fontSize="8" fontWeight="600" fontFamily="JetBrains Mono, monospace">GATEWAY</text>
          <path d="M68 52 H96 M96 24 V80 M96 24 H116 M96 52 H116 M96 80 H116" stroke="#c5b8f8" strokeOpacity="0.55" strokeWidth="1.2" />
          <rect x="116" y="13" width="68" height="22" rx="4" stroke="#c5b8f8" strokeOpacity="0.35" fill="#171128" />
          <text x="125" y="27" fill="#F7F4FA" fontSize="7.8" fontFamily="JetBrains Mono, monospace">AUTH · JWT</text>
          <rect x="116" y="41" width="68" height="22" rx="4" stroke="#c5b8f8" strokeOpacity="0.35" fill="#171128" />
          <text x="125" y="55" fill="#F7F4FA" fontSize="7.8" fontFamily="JetBrains Mono, monospace">BOOKINGS</text>
          <rect x="116" y="69" width="68" height="22" rx="4" stroke="#c5b8f8" strokeOpacity="0.35" fill="#171128" />
          <text x="125" y="83" fill="#F7F4FA" fontSize="7.8" fontFamily="JetBrains Mono, monospace">EVENTS</text>
          <rect x="200" y="30" width="50" height="44" rx="6" stroke="#c5b8f8" strokeOpacity="0.5" strokeDasharray="3 3" fill="#231942" />
          <text x="208" y="55" fill="#A99FBE" fontSize="7.8" fontFamily="JetBrains Mono, monospace">EUREKA</text>
        </svg>
      )
    case 'retinal-eye-classification':
      return (
        <svg viewBox="0 0 260 105" className="h-24 w-full" fill="none">
          <rect x="12" y="16" width="76" height="72" rx="6" stroke="#e0b1cb" strokeOpacity="0.4" fill="#171128" />
          <circle cx="50" cy="48" r="17" stroke="#e0b1cb" strokeDasharray="3 2" fill="#e0b1cb" fillOpacity="0.14" />
          <circle cx="50" cy="48" r="6" fill="#e0b1cb" />
          <text x="20" y="81" fill="#A99FBE" fontSize="7.4" fontFamily="JetBrains Mono, monospace">4,217 SCANS</text>
          <path d="M88 52 H112" stroke="#e0b1cb" strokeWidth="1.2" />
          <rect x="112" y="28" width="76" height="48" rx="6" stroke="#e0b1cb" fill="#231942" />
          <text x="119" y="49" fill="#e0b1cb" fontSize="7.8" fontWeight="600" fontFamily="JetBrains Mono, monospace">MOBILENETV2</text>
          <text x="119" y="63" fill="#F7F4FA" fontSize="7.4" fontFamily="JetBrains Mono, monospace">FINE-TUNED</text>
          <path d="M188 52 H204" stroke="#e0b1cb" strokeWidth="1.2" />
          <rect x="204" y="28" width="46" height="48" rx="6" stroke="#e0b1cb" strokeOpacity="0.4" fill="#171128" />
          <text x="211" y="55" fill="#F7F4FA" fontSize="8" fontFamily="JetBrains Mono, monospace">4-CLS</text>
        </svg>
      )
    case 'cardio-stacked-ensemble':
      return (
        <svg viewBox="0 0 260 105" className="h-24 w-full" fill="none">
          <rect x="10" y="14" width="66" height="20" rx="4" stroke="#e0b1cb" strokeOpacity="0.35" fill="#171128" />
          <text x="18" y="27" fill="#F7F4FA" fontSize="7.6" fontFamily="JetBrains Mono, monospace">XGBOOST</text>
          <rect x="10" y="42" width="66" height="20" rx="4" stroke="#e0b1cb" strokeOpacity="0.35" fill="#171128" />
          <text x="18" y="55" fill="#F7F4FA" fontSize="7.6" fontFamily="JetBrains Mono, monospace">LIGHTGBM</text>
          <rect x="10" y="70" width="66" height="20" rx="4" stroke="#e0b1cb" strokeOpacity="0.35" fill="#171128" />
          <text x="18" y="83" fill="#F7F4FA" fontSize="7.6" fontFamily="JetBrains Mono, monospace">CATBOOST</text>
          <path d="M76 24 L112 52 M76 52 H112 M76 80 L112 52" stroke="#e0b1cb" strokeOpacity="0.6" strokeWidth="1.2" />
          <rect x="112" y="34" width="70" height="36" rx="6" stroke="#e0b1cb" fill="#231942" />
          <text x="120" y="55" fill="#e0b1cb" fontSize="8" fontWeight="600" fontFamily="JetBrains Mono, monospace">STACKED ML</text>
          <path d="M182 52 H198" stroke="#e0b1cb" strokeWidth="1.2" />
          <rect x="198" y="28" width="52" height="48" rx="6" stroke="#e0b1cb" strokeOpacity="0.45" fill="#171128" />
          <text x="205" y="49" fill="#F7F4FA" fontSize="8" fontFamily="JetBrains Mono, monospace">84.4%</text>
          <text x="205" y="63" fill="#e0b1cb" fontSize="7.5" fontFamily="JetBrains Mono, monospace">PREC.</text>
        </svg>
      )
    case 'boolean-rule-compiler':
      return (
        <svg viewBox="0 0 260 105" className="h-24 w-full" fill="none">
          <rect x="10" y="36" width="56" height="32" rx="6" stroke="#c5b8f8" strokeOpacity="0.45" fill="#171128" />
          <text x="19" y="55" fill="#F7F4FA" fontSize="8" fontFamily="JetBrains Mono, monospace">LEXER</text>
          <path d="M66 52 H92" stroke="#c5b8f8" strokeWidth="1.2" />
          <rect x="92" y="36" width="64" height="32" rx="6" stroke="#c5b8f8" fill="#231942" />
          <text x="103" y="55" fill="#c5b8f8" fontSize="8" fontWeight="600" fontFamily="JetBrains Mono, monospace">PARSER</text>
          <path d="M156 52 H182 M214 34 L196 66 M214 34 L232 66" stroke="#c5b8f8" strokeOpacity="0.7" strokeWidth="1.2" />
          <circle cx="214" cy="28" r="10" fill="#231942" stroke="#c5b8f8" />
          <text x="207" y="31" fill="#F7F4FA" fontSize="7" fontFamily="JetBrains Mono, monospace">AND</text>
          <circle cx="196" cy="72" r="9" fill="#171128" stroke="#c5b8f8" strokeOpacity="0.5" />
          <circle cx="232" cy="72" r="9" fill="#171128" stroke="#c5b8f8" strokeOpacity="0.5" />
        </svg>
      )
    default:
      // Motion & Film NLE Multi-Track Waveform Blueprint
      return (
        <svg viewBox="0 0 260 105" className="h-24 w-full" fill="none">
          <rect x="10" y="16" width="240" height="22" rx="4" stroke="#f2c6b8" strokeOpacity="0.45" fill="#231942" />
          <text x="18" y="30" fill="#f2c6b8" fontSize="7.8" fontWeight="600" fontFamily="JetBrains Mono, monospace">V1 · 3D AI SCENE CUTS // 24 FPS</text>
          <rect x="10" y="44" width="145" height="18" rx="4" stroke="#e0b1cb" strokeOpacity="0.35" fill="#171128" />
          <text x="18" y="56" fill="#F7F4FA" fontSize="7.4" fontFamily="JetBrains Mono, monospace">V2 · KINETIC TYPE &amp; GRADE</text>
          <rect x="162" y="44" width="88" height="18" rx="4" stroke="#e0b1cb" strokeOpacity="0.35" fill="#171128" />
          <text x="170" y="56" fill="#A99FBE" fontSize="7.4" fontFamily="JetBrains Mono, monospace">VFX COMP</text>
          <rect x="10" y="68" width="240" height="22" rx="4" stroke="#f2c6b8" strokeOpacity="0.3" fill="#171128" />
          <path d="M20 79 Q 35 69, 50 79 T 80 79 T 110 79 T 140 79 T 170 79 T 200 79 T 238 79" stroke="#f2c6b8" strokeWidth="1.4" />
          <line x1="128" y1="10" x2="128" y2="95" stroke="#f2c6b8" strokeWidth="1.3" />
        </svg>
      )
  }
}
