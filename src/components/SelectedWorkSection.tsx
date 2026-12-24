import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, GitBranch } from 'lucide-react'
import { useState } from 'react'
import { PROJECTS, type EngineeringProject, type ProjectCategory } from '../data/projects'
import { EDITORIAL_EASE, SCROLL_VIEWPORT } from '../lib/motion'

type FilterOption = 'All' | ProjectCategory

const FILTERS: FilterOption[] = ['All', 'AI', 'Software']

function getAsymmetricColSpan(index: number, total: number): string {
  // When filtered down to an odd count (e.g., 3 items), make the final row span all 12 cols
  // so every filter state forms a locked Swiss 12-column rectangle without gaps.
  if (total % 2 === 1 && index === total - 1) {
    return 'lg:col-span-12'
  }
  // Alternate 7/5 and 5/7 rhythm across rows
  const row = Math.floor(index / 2)
  const isFirstInRow = index % 2 === 0
  if (row % 2 === 0) {
    return isFirstInRow ? 'lg:col-span-7' : 'lg:col-span-5'
  }
  return isFirstInRow ? 'lg:col-span-5' : 'lg:col-span-7'
}

export function SelectedWorkSection() {
  const [activeFilter, setActiveFilter] = useState<FilterOption>('All')

  const filteredProjects =
    activeFilter === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeFilter)

  return (
    <section
      id="work"
      aria-labelledby="selected-work-heading"
      className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28"
    >
      {/* Section Header + Animated Filter Tabs */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={SCROLL_VIEWPORT}
        transition={{ duration: 0.7, ease: EDITORIAL_EASE }}
        className="mb-12 flex flex-col justify-between gap-6 border-t border-[#e0b1cb]/[0.14] pt-8 sm:mb-14 md:flex-row md:items-end"
      >
        <div>
          <span className="meta-mono text-[#e0b1cb]">01 / Selected Work</span>
          <h2
            id="selected-work-heading"
            className="mt-3 text-3xl font-bold tracking-[-0.03em] text-[#F7F4FA] sm:text-4xl"
          >
            Engineered for scale &amp; clarity.
          </h2>
        </div>

        {/* Interactive Filter Tabs with Framer Motion layoutId */}
        <div
          role="tablist"
          aria-label="Filter projects by discipline"
          className="inline-flex self-start rounded-full border border-[#e0b1cb]/[0.16] bg-[#231942] p-1 md:self-auto"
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
                onClick={() => setActiveFilter(filter)}
                className={`relative inline-flex cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold tracking-wide transition-colors duration-200 sm:px-5 ${
                  isSelected
                    ? 'text-[#231942]'
                    : 'text-[#A99FBE] hover:text-[#F7F4FA]'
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
                    isSelected ? 'text-[#231942]/75' : 'text-[#A99FBE]/70'
                  }`}
                >
                  {String(count).padStart(2, '0')}
                </span>
              </button>
            )
          })}
        </div>
      </motion.div>

      {/* Asymmetric Bento / Editorial Grid */}
      <motion.div
        layout
        className="grid grid-cols-1 gap-5 lg:grid-cols-12"
      >
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project, idx) => {
            const colSpanClass = getAsymmetricColSpan(idx, filteredProjects.length)
            const isWideFullRow = colSpanClass === 'lg:col-span-12'

            return (
              <ProjectCard
                key={project.id}
                project={project}
                colSpanClass={colSpanClass}
                isWideFullRow={isWideFullRow}
              />
            )
          })}
        </AnimatePresence>
      </motion.div>
    </section>
  )
}

interface ProjectCardProps {
  project: EngineeringProject
  colSpanClass: string
  isWideFullRow: boolean
}

function ProjectCard({ project, colSpanClass, isWideFullRow }: ProjectCardProps) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.48, ease: EDITORIAL_EASE }}
      className={`group relative flex flex-col justify-between rounded-2xl border border-[#e0b1cb]/[0.14] bg-[#231942] p-6 transition-colors duration-300 hover:border-[#e0b1cb]/38 sm:p-8 ${colSpanClass}`}
    >
      <div>
        {/* Top Metadata Row: Index + Category + Optional UI Badge */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs font-medium tracking-[0.14em] text-[#e0b1cb]">
              {project.index}
            </span>
            <span className="h-3 w-px bg-[#e0b1cb]/20" aria-hidden="true" />
            <span className="meta-mono text-[#A99FBE]">{project.categoryLabel}</span>
          </div>

          {project.uiDesignedByMe && (
            <span className="inline-flex items-center rounded-full border border-[#e0b1cb]/25 bg-[#e0b1cb]/[0.08] px-2.5 py-0.5 font-mono text-[10px] tracking-[0.12em] text-[#e0b1cb] uppercase">
              UI Designed by Me
            </span>
          )}
        </div>

        {/* Title & 2-Line Impact Summary (Problem -> Solution) */}
        <div
          className={`mt-6 ${
            isWideFullRow ? 'lg:grid lg:grid-cols-12 lg:items-start lg:gap-8' : ''
          }`}
        >
          <div className={isWideFullRow ? 'lg:col-span-5' : ''}>
            <h3 className="text-xl leading-snug font-semibold tracking-[-0.025em] text-[#F7F4FA] transition-colors duration-250 group-hover:text-[#e0b1cb] sm:text-[1.4rem]">
              {project.title}
            </h3>
            <p className="mt-2 font-mono text-[11px] tracking-[0.08em] text-[#e0b1cb]/80 uppercase">
              {project.architectureNote}
            </p>
          </div>

          <p
            className={`mt-3.5 text-sm leading-[1.7] text-[#A99FBE] sm:text-[15px] ${
              isWideFullRow ? 'lg:col-span-7 lg:mt-0' : ''
            }`}
          >
            {project.problemSolution}
          </p>
        </div>
      </div>

      {/* Bottom Footer: Tech Stack Pills + Action Links */}
      <div className="mt-8 flex flex-col justify-between gap-5 border-t border-[#e0b1cb]/[0.12] pt-5 sm:flex-row sm:items-end">
        <ul aria-label="Technologies used" className="flex flex-wrap gap-1.5">
          {project.techStack.map((tech) => (
            <li
              key={tech}
              className="rounded-md border border-[#e0b1cb]/[0.12] bg-[#161029]/75 px-2.5 py-1 font-mono text-[11px] tracking-wide text-[#F7F4FA]/85"
            >
              {tech}
            </li>
          ))}
        </ul>

        <div className="flex shrink-0 items-center gap-4">
          {project.liveUrl && (
            <a
              id={`project-live-${project.id}`}
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group/link inline-flex items-center gap-1 font-mono text-[11px] font-medium tracking-[0.12em] text-[#F7F4FA] uppercase transition-colors duration-200 hover:text-[#e0b1cb]"
            >
              <span>Live Demo</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#e0b1cb] transition-transform duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
            </a>
          )}

          {project.githubUrl && (
            <a
              id={`project-github-${project.id}`}
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group/link inline-flex items-center gap-1.5 font-mono text-[11px] font-medium tracking-[0.12em] text-[#A99FBE] uppercase transition-colors duration-200 hover:text-[#F7F4FA]"
            >
              <GitBranch className="h-3.5 w-3.5" />
              <span>GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
            </a>
          )}
        </div>
      </div>
    </motion.article>
  )
}
