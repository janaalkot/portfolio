import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'framer-motion'
import { ArrowUpRight, GitBranch, Plus } from 'lucide-react'
import { useEffect, useState, type MouseEvent } from 'react'
import {
  PROJECTS,
  TRACK_LENSES,
  TRACK_ORDER,
  type EngineeringProject,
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

export function SelectedWorkSection({
  activeTrack,
  expandedId,
  onSelectTrack,
  onToggleProject,
}: SelectedWorkSectionProps) {
  const [hoveredProject, setHoveredProject] = useState<EngineeringProject | null>(null)
  const [isFinePointer, setIsFinePointer] = useState(false)
  const prefersReducedMotion = useReducedMotion()
  const lens = TRACK_LENSES[activeTrack]

  const previewX = useMotionValue(0)
  const previewY = useMotionValue(0)
  const smoothPreviewX = useSpring(previewX, { stiffness: 300, damping: 28, mass: 0.45 })
  const smoothPreviewY = useSpring(previewY, { stiffness: 300, damping: 28, mass: 0.45 })

  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)')
    const sync = () => setIsFinePointer(mq.matches)
    sync()
    mq.addEventListener('change', sync)
    return () => mq.removeEventListener('change', sync)
  }, [])

  // Clear floating preview card when scrolling so it never hangs mid-air
  useEffect(() => {
    if (!hoveredProject) return
    const clearOnScroll = () => setHoveredProject(null)
    window.addEventListener('scroll', clearOnScroll, { passive: true })
    return () => window.removeEventListener('scroll', clearOnScroll)
  }, [hoveredProject])

  const filteredProjects =
    activeTrack === 'all'
      ? PROJECTS
      : PROJECTS.filter((project) => project.tracks.includes(activeTrack))

  const handleListMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !isFinePointer) return
    const clampedX = Math.min(event.clientX + 28, window.innerWidth - 340)
    const clampedY = Math.max(24, event.clientY - 120)
    previewX.set(clampedX)
    previewY.set(clampedY)
  }

  return (
    <section
      id="work"
      aria-labelledby="selected-work-heading"
      className="relative border-b border-[#e0b1cb]/16 px-4 py-16 sm:px-8 lg:px-12 lg:py-24"
    >
      <div className="mx-auto max-w-5xl">
        {/* Section Header + Synced Multi-Track Filter Pills */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={SCROLL_VIEWPORT}
          transition={{ duration: 0.7, ease: EDITORIAL_EASE }}
          className="mb-10 flex flex-col justify-between gap-6 border-b border-[#e0b1cb]/16 pb-7 sm:mb-12 xl:flex-row xl:items-end"
        >
          <div>
            <span className="meta-mono text-[#e0b1cb]">01 / Selected Work</span>
            <h2
              id="selected-work-heading"
              className="font-syne mt-2.5 text-3xl font-extrabold tracking-[-0.035em] text-[#F7F4FA] sm:text-4xl"
            >
              {lens.worksHeading}
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by track"
            className="inline-flex max-w-full self-start overflow-x-auto rounded-full border border-[#e0b1cb]/16 bg-[#231942] p-1 whitespace-nowrap xl:self-auto"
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
                  className={`relative inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold tracking-wide transition-colors duration-200 sm:px-4 ${
                    isSelected ? 'text-[#110D1D]' : 'text-[#A99FBE] hover:text-[#F7F4FA]'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="selectedWorkActiveTab"
                      transition={{ duration: 0.38, ease: EDITORIAL_EASE }}
                      className="absolute inset-0 rounded-full bg-[#e0b1cb]"
                    />
                  )}
                  <span className="relative z-10">{label}</span>
                  <span
                    className={`relative z-10 font-mono text-[10px] ${
                      isSelected ? 'text-[#110D1D]/75' : 'text-[#7C7096]'
                    }`}
                  >
                    {String(count).padStart(2, '0')}
                  </span>
                </button>
              )
            })}
          </div>
        </motion.div>

        {/* Project Rows (Desktop) / Stacked Matte Cards (Mobile) */}
        <div
          onMouseMove={handleListMouseMove}
          onMouseLeave={() => setHoveredProject(null)}
          className="space-y-4 md:space-y-0 md:divide-y md:divide-[#e0b1cb]/16 md:border-b md:border-[#e0b1cb]/16"
        >
          <AnimatePresence initial={false}>
            {filteredProjects.map((project) => {
              const isOpen = expandedId === project.id

              return (
                <motion.article
                  key={project.id}
                  id={`project-card-${project.id}`}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.32, ease: EDITORIAL_EASE }}
                  onMouseEnter={() => {
                    if (isFinePointer) setHoveredProject(project)
                  }}
                  className="rounded-2xl border border-[#e0b1cb]/16 bg-[#231942]/70 p-5 md:rounded-none md:border-0 md:bg-transparent md:p-0"
                >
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
                      <span className="font-mono text-xs font-medium tracking-[0.14em] text-[#e0b1cb] tabular-nums">
                        /{project.index}
                      </span>

                      <div>
                        <h3
                          className={`font-syne text-xl leading-[1.1] font-bold tracking-[-0.03em] transition-all duration-300 sm:text-3xl lg:text-[2.15rem] ${
                            isOpen
                              ? 'text-[#e0b1cb]'
                              : 'text-[#F7F4FA] md:group-hover:translate-x-2.5 md:group-hover:text-[#e0b1cb]'
                          }`}
                        >
                          {project.title}
                        </h3>
                        <p className="mt-1 text-xs font-medium text-[#A99FBE] transition-transform duration-300 sm:text-sm md:group-hover:translate-x-2.5">
                          {project.subtitle}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3 pl-9 md:justify-end md:pl-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-md border border-[#e0b1cb]/16 bg-[#231942] px-2 py-0.5 font-mono text-[10px] text-[#e0b1cb]">
                          {project.clipCode} · {project.duration}
                        </span>
                        {project.uiDesignedByMe && (
                          <span className="inline-flex items-center rounded-full border border-[#e0b1cb]/28 bg-[#e0b1cb]/10 px-2.5 py-0.5 font-mono text-[10px] tracking-[0.1em] text-[#e0b1cb] uppercase">
                            UI &amp; Direction by Me
                          </span>
                        )}
                        <span className="meta-mono text-[#A99FBE]">{project.categoryLabel}</span>
                      </div>

                      <span
                        aria-hidden="true"
                        className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                          isOpen
                            ? 'rotate-45 border-[#e0b1cb] bg-[#e0b1cb] text-[#110D1D]'
                            : 'border-[#e0b1cb]/22 bg-[#231942] text-[#F7F4FA] group-hover:border-[#e0b1cb]/60'
                        }`}
                      >
                        <Plus className="h-4 w-4" />
                      </span>
                    </div>
                  </button>

                  {/* Mobile Compact Summary Fallback when collapsed */}
                  {!isOpen && (
                    <p className="mt-2.5 line-clamp-2 pl-9 text-xs leading-relaxed text-[#A99FBE] md:hidden">
                      {project.problemSolution}
                    </p>
                  )}

                  {/* Inline Case Study & System Schematic Drawer */}
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`project-panel-${project.id}`}
                        role="region"
                        aria-labelledby={`project-row-${project.id}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.38, ease: EDITORIAL_EASE }}
                        className="overflow-hidden"
                      >
                        <div className="mt-4 grid grid-cols-1 gap-6 rounded-2xl border border-[#e0b1cb]/16 bg-[#231942] p-5 sm:p-7 md:mt-0 md:mb-7 lg:grid-cols-12 lg:gap-8">
                          {/* Left: Architecture Blueprint + 3 Metrics */}
                          <div className="space-y-3 lg:col-span-5">
                            <div className="overflow-hidden rounded-xl border border-[#e0b1cb]/16 bg-[#110D1D] p-4">
                              <div className="mb-3 flex items-center justify-between">
                                <span className="meta-mono text-[#e0b1cb]">
                                  {project.clipCode} // ARCHITECTURE
                                </span>
                                <span className="h-1.5 w-1.5 rounded-full bg-[#e0b1cb]" />
                              </div>
                              <ProjectBlueprintSchematic projectId={project.id} />
                              <div className="mt-3 border-t border-[#e0b1cb]/14 pt-2.5 font-mono text-[10.5px] tracking-[0.04em] text-[#A99FBE]">
                                {project.architectureNote}
                              </div>
                            </div>

                            <div className="grid grid-cols-3 gap-2">
                              {project.metrics.map((m) => (
                                <div
                                  key={m.label}
                                  className="rounded-xl border border-[#e0b1cb]/16 bg-[#110D1D] p-2.5"
                                >
                                  <div className="font-mono text-[9.5px] tracking-wider text-[#7C7096] uppercase">
                                    {m.label}
                                  </div>
                                  <div className="mt-0.5 text-xs font-semibold text-[#F7F4FA]">
                                    {m.value}
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>

                          {/* Right: Problem -> What I Built, Stack & Links */}
                          <div className="flex flex-col justify-between lg:col-span-7">
                            <div>
                              <span className="meta-mono text-[#e0b1cb]">
                                What I Built
                              </span>

                              <p className="mt-3 text-sm leading-[1.78] text-[#F7F4FA]/92 sm:text-[15px]">
                                {project.problemSolution}
                              </p>

                              <ul
                                aria-label="Technologies used"
                                className="mt-5 flex flex-wrap gap-1.5"
                              >
                                {project.techStack.map((tech) => (
                                  <li
                                    key={tech}
                                    className="rounded-md border border-[#e0b1cb]/16 bg-[#110D1D] px-2.5 py-1 font-mono text-[11px] text-[#F7F4FA]/90"
                                  >
                                    {tech}
                                  </li>
                                ))}
                              </ul>
                            </div>

                            <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[#e0b1cb]/14 pt-5">
                              {project.liveUrl && (
                                <Magnetic strength={0.16}>
                                  <a
                                    id={`project-live-${project.id}`}
                                    data-cursor="OPEN"
                                    href={project.liveUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="group/btn inline-flex min-h-10 items-center gap-2 rounded-full bg-[#e0b1cb] px-4 py-2 text-xs font-semibold text-[#110D1D] transition-colors hover:bg-[#edd2e2]"
                                  >
                                    <span>{project.externalLabel ?? 'View Live'}</span>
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
                                    className="group/btn inline-flex min-h-10 items-center gap-2 rounded-full border border-[#e0b1cb]/24 bg-[#110D1D] px-4 py-2 text-xs font-medium text-[#F7F4FA] transition-colors hover:border-[#e0b1cb]/60"
                                  >
                                    <GitBranch className="h-3.5 w-3.5 text-[#e0b1cb]" />
                                    <span>View Code</span>
                                    <ArrowUpRight className="h-3.5 w-3.5 text-[#e0b1cb] transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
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
        </div>
      </div>

      {/* Desktop Fine-Pointer Floating Blueprint Preview Card */}
      {!prefersReducedMotion && isFinePointer && (
        <motion.div
          aria-hidden="true"
          style={{ x: smoothPreviewX, y: smoothPreviewY }}
          className="pointer-events-none fixed top-0 left-0 z-40 hidden xl:block"
        >
          <AnimatePresence>
            {hoveredProject && expandedId !== hoveredProject.id && (
              <motion.div
                key={hoveredProject.id}
                initial={{ opacity: 0, scale: 0.94, y: 8 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.94, y: 6 }}
                transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
                className="w-[305px] overflow-hidden rounded-2xl border border-[#e0b1cb]/32 bg-[#231942]/96 p-4 text-[#F7F4FA] shadow-[0_24px_60px_rgba(5,3,12,0.85)] backdrop-blur-md"
              >
                <div className="mb-2.5 flex items-center justify-between">
                  <span className="meta-mono text-[#e0b1cb]">
                    {hoveredProject.clipCode} · {hoveredProject.duration}
                  </span>
                  <span className="font-mono text-[9.5px] text-[#A99FBE]">
                    /{hoveredProject.index}
                  </span>
                </div>

                <div className="rounded-xl border border-[#e0b1cb]/16 bg-[#110D1D] p-3">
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
    case 'ai-lms-graduation':
      return (
        <svg viewBox="0 0 260 105" className="h-24 w-full" fill="none">
          <rect x="8" y="16" width="66" height="28" rx="6" stroke="#e0b1cb" strokeOpacity="0.5" fill="#231942" />
          <text x="16" y="33" fill="#F7F4FA" fontSize="8.2" fontFamily="JetBrains Mono, monospace">TRACKS DB</text>
          <rect x="8" y="58" width="66" height="28" rx="6" stroke="#e0b1cb" strokeOpacity="0.3" fill="#171128" />
          <text x="16" y="75" fill="#A99FBE" fontSize="8.2" fontFamily="JetBrains Mono, monospace">RAG TUTOR</text>
          <path d="M74 30 H100 V52 H114 M74 72 H100 V52" stroke="#e0b1cb" strokeOpacity="0.65" strokeWidth="1.2" />
          <rect x="114" y="35" width="66" height="34" rx="6" stroke="#e0b1cb" fill="#231942" />
          <text x="126" y="55" fill="#e0b1cb" fontSize="8.2" fontWeight="600" fontFamily="JetBrains Mono, monospace">FASTAPI</text>
          <path d="M180 52 H198" stroke="#e0b1cb" strokeWidth="1.2" />
          <rect x="198" y="26" width="54" height="52" rx="6" stroke="#e0b1cb" strokeOpacity="0.45" fill="#171128" />
          <text x="207" y="48" fill="#F7F4FA" fontSize="8" fontFamily="JetBrains Mono, monospace">DOCKER</text>
          <text x="207" y="62" fill="#e0b1cb" fontSize="7.8" fontFamily="JetBrains Mono, monospace">CI / CD</text>
        </svg>
      )
    case 'eventify-microservices':
      return (
        <svg viewBox="0 0 260 105" className="h-24 w-full" fill="none">
          <rect x="10" y="36" width="58" height="32" rx="6" stroke="#e0b1cb" fill="#231942" />
          <text x="17" y="55" fill="#e0b1cb" fontSize="8" fontWeight="600" fontFamily="JetBrains Mono, monospace">GATEWAY</text>
          <path d="M68 52 H96 M96 24 V80 M96 24 H116 M96 52 H116 M96 80 H116" stroke="#e0b1cb" strokeOpacity="0.55" strokeWidth="1.2" />
          <rect x="116" y="13" width="68" height="22" rx="4" stroke="#e0b1cb" strokeOpacity="0.35" fill="#171128" />
          <text x="125" y="27" fill="#F7F4FA" fontSize="7.8" fontFamily="JetBrains Mono, monospace">AUTH · JWT</text>
          <rect x="116" y="41" width="68" height="22" rx="4" stroke="#e0b1cb" strokeOpacity="0.35" fill="#171128" />
          <text x="125" y="55" fill="#F7F4FA" fontSize="7.8" fontFamily="JetBrains Mono, monospace">BOOKINGS</text>
          <rect x="116" y="69" width="68" height="22" rx="4" stroke="#e0b1cb" strokeOpacity="0.35" fill="#171128" />
          <text x="125" y="83" fill="#F7F4FA" fontSize="7.8" fontFamily="JetBrains Mono, monospace">EVENTS</text>
          <rect x="200" y="30" width="50" height="44" rx="6" stroke="#e0b1cb" strokeOpacity="0.5" strokeDasharray="3 3" fill="#231942" />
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
          <rect x="10" y="36" width="56" height="32" rx="6" stroke="#e0b1cb" strokeOpacity="0.45" fill="#171128" />
          <text x="19" y="55" fill="#F7F4FA" fontSize="8" fontFamily="JetBrains Mono, monospace">LEXER</text>
          <path d="M66 52 H92" stroke="#e0b1cb" strokeWidth="1.2" />
          <rect x="92" y="36" width="64" height="32" rx="6" stroke="#e0b1cb" fill="#231942" />
          <text x="103" y="55" fill="#e0b1cb" fontSize="8" fontWeight="600" fontFamily="JetBrains Mono, monospace">PARSER</text>
          <path d="M156 52 H182 M214 34 L196 66 M214 34 L232 66" stroke="#e0b1cb" strokeOpacity="0.7" strokeWidth="1.2" />
          <circle cx="214" cy="28" r="10" fill="#231942" stroke="#e0b1cb" />
          <text x="207" y="31" fill="#F7F4FA" fontSize="7" fontFamily="JetBrains Mono, monospace">AND</text>
          <circle cx="196" cy="72" r="9" fill="#171128" stroke="#e0b1cb" strokeOpacity="0.5" />
          <circle cx="232" cy="72" r="9" fill="#171128" stroke="#e0b1cb" strokeOpacity="0.5" />
        </svg>
      )
    default:
      return (
        <svg viewBox="0 0 260 105" className="h-24 w-full" fill="none">
          <rect x="10" y="16" width="240" height="22" rx="4" stroke="#e0b1cb" strokeOpacity="0.5" fill="#231942" />
          <text x="18" y="30" fill="#e0b1cb" fontSize="7.8" fontWeight="600" fontFamily="JetBrains Mono, monospace">V1 · 3D AI SCENE CUTS // 24 FPS</text>
          <rect x="10" y="44" width="145" height="18" rx="4" stroke="#e0b1cb" strokeOpacity="0.32" fill="#171128" />
          <text x="18" y="56" fill="#F7F4FA" fontSize="7.4" fontFamily="JetBrains Mono, monospace">V2 · KINETIC TYPE &amp; GRADE</text>
          <rect x="162" y="44" width="88" height="18" rx="4" stroke="#e0b1cb" strokeOpacity="0.32" fill="#171128" />
          <text x="170" y="56" fill="#A99FBE" fontSize="7.4" fontFamily="JetBrains Mono, monospace">VFX COMP</text>
          <rect x="10" y="68" width="240" height="22" rx="4" stroke="#e0b1cb" strokeOpacity="0.28" fill="#171128" />
          <path d="M20 79 Q 35 69, 50 79 T 80 79 T 110 79 T 140 79 T 170 79 T 200 79 T 238 79" stroke="#e0b1cb" strokeWidth="1.3" />
          <line x1="128" y1="10" x2="128" y2="95" stroke="#e0b1cb" strokeWidth="1.2" />
        </svg>
      )
  }
}
