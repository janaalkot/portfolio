import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'framer-motion'
import { ArrowUpRight, GitBranch, Plus } from 'lucide-react'
import { useState, type MouseEvent } from 'react'
import { PROJECTS, type EngineeringProject, type ProjectCategory } from '../data/projects'
import { EDITORIAL_EASE, SCROLL_VIEWPORT } from '../lib/motion'
import { Magnetic } from './Magnetic'

type FilterOption = 'All' | ProjectCategory

const FILTERS: FilterOption[] = ['All', 'AI', 'Software']

export function SelectedWorkSection() {
  const [activeFilter, setActiveFilter] = useState<FilterOption>('All')
  const [expandedId, setExpandedId] = useState<string | null>(PROJECTS[0]?.id ?? null)
  const [hoveredProject, setHoveredProject] = useState<EngineeringProject | null>(null)
  const prefersReducedMotion = useReducedMotion()

  const previewX = useMotionValue(0)
  const previewY = useMotionValue(0)
  const smoothPreviewX = useSpring(previewX, { stiffness: 300, damping: 28, mass: 0.45 })
  const smoothPreviewY = useSpring(previewY, { stiffness: 300, damping: 28, mass: 0.45 })

  const filteredProjects =
    activeFilter === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeFilter)

  const handleListMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion) return
    // Offset floating card neatly to the upper-right of the cursor so it never blocks clicks
    const clampedX = Math.min(event.clientX + 28, window.innerWidth - 340)
    const clampedY = Math.max(24, event.clientY - 120)
    previewX.set(clampedX)
    previewY.set(clampedY)
  }

  const handleFilterChange = (filter: FilterOption) => {
    setActiveFilter(filter)
    setHoveredProject(null)
    const nextList =
      filter === 'All' ? PROJECTS : PROJECTS.filter((project) => project.category === filter)
    if (!nextList.some((p) => p.id === expandedId)) {
      setExpandedId(nextList[0]?.id ?? null)
    }
  }

  const toggleProject = (id: string) => {
    setExpandedId((current) => (current === id ? null : id))
  }

  return (
    <section
      id="work"
      aria-labelledby="selected-work-heading"
      className="relative mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28"
    >
      {/* Section Header + Animated Filter Tabs (layoutId) */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={SCROLL_VIEWPORT}
        transition={{ duration: 0.7, ease: EDITORIAL_EASE }}
        className="mb-12 flex flex-col justify-between gap-6 border-b border-[#e0b1cb]/[0.16] pb-8 sm:mb-14 md:flex-row md:items-end"
      >
        <div>
          <span className="meta-mono text-[#e0b1cb]">01 / Selected Work</span>
          <h2
            id="selected-work-heading"
            className="font-syne mt-3 text-3xl font-extrabold tracking-[-0.035em] text-[#F7F4FA] sm:text-5xl"
          >
            Index of shipped systems.
          </h2>
        </div>

        {/* Interactive Filter Tabs with Framer Motion layoutId */}
        <div
          role="tablist"
          aria-label="Filter projects by discipline"
          className="inline-flex self-start rounded-full border border-[#e0b1cb]/[0.18] bg-[#231942] p-1 md:self-auto"
        >
          {FILTERS.map((filter) => {
            const isSelected = activeFilter === filter
            const count =
              filter === 'All'
                ? PROJECTS.length
                : PROJECTS.filter((p) => p.category === filter).length

            return (
              <button
                key={filter}
                id={`work-filter-${filter.toLowerCase()}`}
                role="tab"
                type="button"
                aria-selected={isSelected}
                onClick={() => handleFilterChange(filter)}
                className={`relative inline-flex cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold tracking-wide transition-colors duration-200 sm:px-5 ${
                  isSelected ? 'text-[#110D1D]' : 'text-[#A99FBE] hover:text-[#F7F4FA]'
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="selectedWorkActiveTab"
                    transition={{ duration: 0.42, ease: EDITORIAL_EASE }}
                    className="absolute inset-0 rounded-full bg-[#e0b1cb]"
                  />
                )}
                <span className="relative z-10">{filter}</span>
                <span
                  className={`relative z-10 font-mono text-[10px] ${
                    isSelected ? 'text-[#110D1D]/75' : 'text-[#A99FBE]/70'
                  }`}
                >
                  {String(count).padStart(2, '0')}
                </span>
              </button>
            )
          })}
        </div>
      </motion.div>

      {/* Oversized Editorial Index List (Desktop) / Stacked Editorial Cards (Mobile) */}
      <motion.div
        layout
        onMouseMove={handleListMouseMove}
        onMouseLeave={() => setHoveredProject(null)}
        className="space-y-4 md:space-y-0 md:divide-y md:divide-[#e0b1cb]/[0.16] md:border-b md:border-[#e0b1cb]/[0.16]"
      >
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project) => {
            const isOpen = expandedId === project.id
            const [shortName, subtitle] = project.title.split(' — ')

            return (
              <motion.article
                layout
                key={project.id}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
                onMouseEnter={() => setHoveredProject(project)}
                className="rounded-2xl border border-[#e0b1cb]/[0.16] bg-[#231942]/75 p-5 transition-colors duration-300 md:rounded-none md:border-0 md:bg-transparent md:p-0"
              >
                {/* Interactive Index Row Trigger */}
                <button
                  id={`project-row-${project.id}`}
                  type="button"
                  data-cursor="VIEW"
                  aria-expanded={isOpen}
                  aria-controls={`project-panel-${project.id}`}
                  onClick={() => toggleProject(project.id)}
                  className="group flex w-full cursor-pointer flex-col justify-between gap-4 text-left md:flex-row md:items-center md:py-8"
                >
                  {/* Left: Index Number + Oversized Shifting Editorial Title */}
                  <div className="flex items-baseline gap-4 sm:gap-7">
                    <span className="font-mono text-xs font-medium tracking-[0.16em] text-[#e0b1cb] tabular-nums">
                      /{project.index}
                    </span>

                    <div>
                      <h3
                        className={`font-syne text-2xl leading-[1.08] font-bold tracking-[-0.03em] transition-all duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] sm:text-4xl lg:text-[2.6rem] ${
                          isOpen
                            ? 'text-[#e0b1cb]'
                            : 'text-[#F7F4FA] md:group-hover:translate-x-3.5 md:group-hover:text-[#e0b1cb]'
                        }`}
                      >
                        {shortName}
                      </h3>
                      {subtitle && (
                        <p className="mt-1 text-sm font-medium text-[#A99FBE] transition-transform duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] md:group-hover:translate-x-3.5">
                          {subtitle}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Right: Category Metadata + UI Badge + Expand Icon */}
                  <div className="flex flex-wrap items-center justify-between gap-3 pl-9 md:justify-end md:pl-0">
                    <div className="flex flex-wrap items-center gap-2.5">
                      {project.uiDesignedByMe && (
                        <span className="inline-flex items-center rounded-full border border-[#e0b1cb]/28 bg-[#e0b1cb]/[0.09] px-2.5 py-0.5 font-mono text-[10px] tracking-[0.12em] text-[#e0b1cb] uppercase">
                          UI Designed by Me
                        </span>
                      )}
                      <span className="meta-mono text-[#A99FBE]">{project.categoryLabel}</span>
                    </div>

                    <span
                      aria-hidden="true"
                      className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                        isOpen
                          ? 'rotate-45 border-[#e0b1cb] bg-[#e0b1cb] text-[#110D1D]'
                          : 'border-[#e0b1cb]/24 bg-[#231942] text-[#F7F4FA] group-hover:border-[#e0b1cb]/60'
                      }`}
                    >
                      <Plus className="h-4 w-4" />
                    </span>
                  </div>
                </button>

                {/* Mobile Compact Preview Summary when collapsed */}
                {!isOpen && (
                  <p className="mt-3 line-clamp-2 pl-9 text-xs leading-relaxed text-[#A99FBE] md:hidden">
                    {project.problemSolution}
                  </p>
                )}

                {/* Sleek Inline Accordion Drawer */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`project-panel-${project.id}`}
                      role="region"
                      aria-labelledby={`project-row-${project.id}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.46, ease: EDITORIAL_EASE }}
                      className="overflow-hidden"
                    >
                      <div className="mt-4 grid grid-cols-1 gap-6 rounded-2xl border border-[#e0b1cb]/[0.16] bg-[#231942] p-5 sm:p-7 md:mt-0 md:mb-8 lg:grid-cols-12 lg:gap-8">
                        {/* System Architecture Blueprint Card */}
                        <div className="lg:col-span-5">
                          <div className="overflow-hidden rounded-xl border border-[#e0b1cb]/[0.18] bg-[#110D1D] p-4">
                            <div className="mb-3 flex items-center justify-between">
                              <span className="meta-mono text-[#e0b1cb]">
                                SYS.{project.index} // TELEMETRY
                              </span>
                              <span className="h-1.5 w-1.5 rounded-full bg-[#e0b1cb]" />
                            </div>
                            <ProjectBlueprintSchematic projectId={project.id} />
                            <div className="mt-3 border-t border-[#e0b1cb]/[0.14] pt-2.5 font-mono text-[11px] tracking-[0.06em] text-[#A99FBE]">
                              {project.architectureNote}
                            </div>
                          </div>
                        </div>

                        {/* Problem -> Solution, Stack Pills & Action Links */}
                        <div className="flex flex-col justify-between lg:col-span-7">
                          <div>
                            <div className="flex flex-wrap items-center gap-2.5">
                              <span className="meta-mono text-[#e0b1cb]">
                                Problem → Engineered Solution
                              </span>
                              {project.uiDesignedByMe && (
                                <span className="inline-flex items-center rounded-full border border-[#e0b1cb]/25 bg-[#110D1D]/75 px-2.5 py-0.5 font-mono text-[10px] tracking-[0.1em] text-[#e0b1cb] uppercase">
                                  End-to-End UI &amp; Systems
                                </span>
                              )}
                            </div>

                            <p className="mt-3 text-sm leading-[1.78] text-[#F7F4FA]/90 sm:text-[15px]">
                              {project.problemSolution}
                            </p>

                            <ul
                              aria-label="Technologies used"
                              className="mt-5 flex flex-wrap gap-1.5"
                            >
                              {project.techStack.map((tech) => (
                                <li
                                  key={tech}
                                  className="rounded-md border border-[#e0b1cb]/[0.16] bg-[#110D1D]/85 px-2.5 py-1 font-mono text-[11px] tracking-wide text-[#F7F4FA]/90"
                                >
                                  {tech}
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div className="mt-7 flex flex-wrap items-center gap-3.5 border-t border-[#e0b1cb]/[0.14] pt-5">
                            {project.liveUrl && (
                              <Magnetic strength={0.16}>
                                <a
                                  id={`project-live-${project.id}`}
                                  data-cursor="OPEN"
                                  href={project.liveUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="group/btn inline-flex items-center gap-2 rounded-full bg-[#e0b1cb] px-4 py-2 text-xs font-semibold text-[#110D1D] transition-colors duration-200 hover:bg-[#edd2e2]"
                                >
                                  <span>Live Demo</span>
                                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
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
                                  className="group/btn inline-flex items-center gap-2 rounded-full border border-[#e0b1cb]/26 bg-[#110D1D]/80 px-4 py-2 text-xs font-medium text-[#F7F4FA] transition-colors duration-200 hover:border-[#e0b1cb]/60"
                                >
                                  <GitBranch className="h-3.5 w-3.5 text-[#e0b1cb]" />
                                  <span>Source on GitHub</span>
                                  <ArrowUpRight className="h-3.5 w-3.5 text-[#e0b1cb] transition-transform duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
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

      {/* Desktop Floating Cursor-Following Preview Card */}
      {!prefersReducedMotion && (
        <motion.div
          aria-hidden="true"
          style={{ x: smoothPreviewX, y: smoothPreviewY }}
          className="pointer-events-none fixed top-0 left-0 z-40 hidden lg:block"
        >
          <AnimatePresence>
            {hoveredProject && expandedId !== hoveredProject.id && (
              <motion.div
                key={hoveredProject.id}
                initial={{ opacity: 0, scale: 0.92, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.92, y: 8 }}
                transition={{ duration: 0.24, ease: EDITORIAL_EASE }}
                className="w-[310px] overflow-hidden rounded-2xl border border-[#e0b1cb]/35 bg-[#231942]/96 p-4 shadow-[0_26px_65px_rgba(5,3,12,0.85)] backdrop-blur-md"
              >
                <div className="mb-2.5 flex items-center justify-between">
                  <span className="meta-mono text-[#e0b1cb]">
                    /{hoveredProject.index} · {hoveredProject.categoryLabel}
                  </span>
                  {hoveredProject.uiDesignedByMe && (
                    <span className="font-mono text-[9px] tracking-[0.12em] text-[#e0b1cb] uppercase">
                      ✦ UI CRAFT
                    </span>
                  )}
                </div>

                <div className="rounded-xl border border-[#e0b1cb]/18 bg-[#110D1D] p-3">
                  <ProjectBlueprintSchematic projectId={hoveredProject.id} />
                </div>

                <p className="mt-3 font-mono text-[10.5px] leading-snug tracking-[0.04em] text-[#F7F4FA]">
                  {hoveredProject.architectureNote}
                </p>

                <div className="mt-2.5 flex flex-wrap gap-1">
                  {hoveredProject.techStack.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="rounded border border-[#e0b1cb]/15 bg-[#110D1D]/80 px-2 py-0.5 font-mono text-[10px] text-[#A99FBE]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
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
    case 'kora-rag-platform':
      return (
        <svg viewBox="0 0 260 105" className="h-24 w-full" fill="none">
          <rect x="8" y="18" width="66" height="28" rx="6" stroke="#e0b1cb" strokeOpacity="0.45" fill="#231942" />
          <text x="16" y="35" fill="#F7F4FA" fontSize="8.5" fontFamily="JetBrains Mono, monospace">BM25 + VEC</text>
          <rect x="8" y="58" width="66" height="28" rx="6" stroke="#e0b1cb" strokeOpacity="0.28" fill="#171128" />
          <text x="16" y="75" fill="#A99FBE" fontSize="8.5" fontFamily="JetBrains Mono, monospace">CHROMADB</text>
          <path d="M74 32 H102 V52 H116 M74 72 H102 V52" stroke="#e0b1cb" strokeOpacity="0.6" strokeWidth="1.2" />
          <rect x="116" y="36" width="62" height="32" rx="6" stroke="#e0b1cb" fill="#231942" />
          <text x="125" y="55" fill="#e0b1cb" fontSize="8.5" fontWeight="600" fontFamily="JetBrains Mono, monospace">RERANKER</text>
          <path d="M178 52 H198" stroke="#e0b1cb" strokeWidth="1.2" />
          <rect x="198" y="28" width="54" height="48" rx="6" stroke="#e0b1cb" strokeOpacity="0.4" fill="#171128" />
          <text x="206" y="48" fill="#F7F4FA" fontSize="8" fontFamily="JetBrains Mono, monospace">CITED</text>
          <text x="206" y="62" fill="#e0b1cb" fontSize="8" fontFamily="JetBrains Mono, monospace">[0.96]</text>
        </svg>
      )
    case 'vigil-agent-triage':
      return (
        <svg viewBox="0 0 260 105" className="h-24 w-full" fill="none">
          <circle cx="34" cy="52" r="18" stroke="#e0b1cb" strokeOpacity="0.5" fill="#231942" />
          <text x="21" y="55" fill="#F7F4FA" fontSize="8" fontFamily="JetBrains Mono, monospace">LOGS</text>
          <path d="M52 46 L102 26 M52 58 L102 78" stroke="#e0b1cb" strokeOpacity="0.6" strokeWidth="1.2" />
          <rect x="102" y="14" width="64" height="24" rx="5" stroke="#e0b1cb" strokeOpacity="0.4" fill="#171128" />
          <text x="111" y="29" fill="#A99FBE" fontSize="8" fontFamily="JetBrains Mono, monospace">GIT DIFF</text>
          <rect x="102" y="66" width="64" height="24" rx="5" stroke="#e0b1cb" strokeOpacity="0.4" fill="#171128" />
          <text x="111" y="81" fill="#A99FBE" fontSize="8" fontFamily="JetBrains Mono, monospace">RUNBOOK</text>
          <path d="M166 26 L196 48 M166 78 L196 56" stroke="#e0b1cb" strokeWidth="1.2" />
          <rect x="196" y="36" width="56" height="32" rx="6" stroke="#e0b1cb" fill="#231942" />
          <text x="205" y="55" fill="#e0b1cb" fontSize="8.5" fontWeight="600" fontFamily="JetBrains Mono, monospace">RCA BRIEF</text>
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
          <rect x="200" y="30" width="50" height="44" rx="6" stroke="#e0b1cb" strokeOpacity="0.45" strokeDasharray="3 3" fill="#231942" />
          <text x="208" y="55" fill="#A99FBE" fontSize="7.8" fontFamily="JetBrains Mono, monospace">EUREKA</text>
        </svg>
      )
    case 'meridian-contract-studio':
      return (
        <svg viewBox="0 0 260 105" className="h-24 w-full" fill="none">
          <rect x="10" y="16" width="108" height="72" rx="6" stroke="#e0b1cb" strokeOpacity="0.35" fill="#171128" />
          <text x="20" y="34" fill="#A99FBE" fontSize="8" fontFamily="JetBrains Mono, monospace">OpenAPI v3.1</text>
          <line x1="20" y1="46" x2="96" y2="46" stroke="#e0b1cb" strokeOpacity="0.35" strokeWidth="2" />
          <line x1="20" y1="58" x2="82" y2="58" stroke="#e0b1cb" strokeWidth="2" />
          <line x1="20" y1="70" x2="102" y2="70" stroke="#e0b1cb" strokeOpacity="0.25" strokeWidth="2" />
          <path d="M118 52 H144" stroke="#e0b1cb" strokeWidth="1.4" />
          <rect x="144" y="24" width="106" height="56" rx="6" stroke="#e0b1cb" fill="#231942" />
          <text x="154" y="45" fill="#e0b1cb" fontSize="8.2" fontWeight="600" fontFamily="JetBrains Mono, monospace">AST DIFF: SAFE</text>
          <text x="154" y="63" fill="#F7F4FA" fontSize="7.8" fontFamily="JetBrains Mono, monospace">SDK → client.ts</text>
        </svg>
      )
    case 'opticqc-vision-pipeline':
      return (
        <svg viewBox="0 0 260 105" className="h-24 w-full" fill="none">
          <rect x="14" y="14" width="114" height="76" rx="6" stroke="#e0b1cb" strokeOpacity="0.35" fill="#171128" />
          <rect x="42" y="28" width="56" height="44" stroke="#e0b1cb" strokeWidth="1.3" strokeDasharray="4 2" />
          <circle cx="70" cy="50" r="10" fill="#e0b1cb" fillOpacity="0.28" stroke="#e0b1cb" />
          <text x="22" y="83" fill="#e0b1cb" fontSize="7.5" fontFamily="JetBrains Mono, monospace">45 FPS · INT8</text>
          <path d="M128 52 H154" stroke="#e0b1cb" strokeWidth="1.2" />
          <rect x="154" y="26" width="94" height="52" rx="6" stroke="#e0b1cb" strokeOpacity="0.5" fill="#231942" />
          <text x="164" y="47" fill="#F7F4FA" fontSize="8" fontFamily="JetBrains Mono, monospace">ONNX STREAM</text>
          <text x="164" y="63" fill="#e0b1cb" fontSize="8" fontFamily="JetBrains Mono, monospace">CONF: 99.2%</text>
        </svg>
      )
    default:
      return (
        <svg viewBox="0 0 260 105" className="h-24 w-full" fill="none">
          <rect x="10" y="34" width="66" height="36" rx="6" stroke="#e0b1cb" strokeOpacity="0.4" fill="#171128" />
          <text x="19" y="55" fill="#F7F4FA" fontSize="8" fontFamily="JetBrains Mono, monospace">WEBHOOK</text>
          <path d="M76 52 H100" stroke="#e0b1cb" strokeWidth="1.2" />
          <rect x="100" y="28" width="72" height="48" rx="6" stroke="#e0b1cb" fill="#231942" />
          <text x="110" y="49" fill="#e0b1cb" fontSize="8" fontWeight="600" fontFamily="JetBrains Mono, monospace">OUTBOX TX</text>
          <text x="110" y="63" fill="#A99FBE" fontSize="7.5" fontFamily="JetBrains Mono, monospace">IDEMPOTENT</text>
          <path d="M172 52 H196" stroke="#e0b1cb" strokeWidth="1.2" />
          <rect x="196" y="34" width="54" height="36" rx="6" stroke="#e0b1cb" strokeOpacity="0.45" fill="#171128" />
          <text x="204" y="55" fill="#F7F4FA" fontSize="8" fontFamily="JetBrains Mono, monospace">LEDGER</text>
        </svg>
      )
  }
}
