import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion'
import { Film, Layers, Sparkles } from 'lucide-react'
import {
  PROJECTS,
  TRACK_LENSES,
  TRACK_ORDER,
  type EngineeringProject,
  type ProjectCategory,
  type TrackLensId,
} from '../data/projects'
import { EDITORIAL_EASE, SCROLL_VIEWPORT } from '../lib/motion'

interface MultiTrackTimelineProps {
  activeTrack: TrackLensId
  selectedProjectId: string | null
  onSelectTrack: (track: TrackLensId) => void
  onSelectClip: (project: EngineeringProject) => void
}

const LANES: {
  id: ProjectCategory
  code: string
  label: string
  icon: typeof Sparkles
}[] = [
  { id: 'AI', code: 'V1', label: 'AI & ML', icon: Sparkles },
  { id: 'Software', code: 'V2', label: 'SOFTWARE', icon: Layers },
  { id: 'Motion', code: 'A1', label: 'MOTION & SFX', icon: Film },
]

const TIMECODE_MARKS = ['00:00', '00:15', '00:30', '00:45', '01:00', '01:15', '01:30'] as const

export function MultiTrackTimeline({
  activeTrack,
  selectedProjectId,
  onSelectTrack,
  onSelectClip,
}: MultiTrackTimelineProps) {
  const prefersReducedMotion = useReducedMotion()
  const { scrollYProgress } = useScroll()
  const smoothScroll = useSpring(scrollYProgress, { stiffness: 180, damping: 30 })
  const playheadX = useTransform(smoothScroll, [0, 1], ['0%', '98.5%'])

  return (
    <section
      id="timeline"
      aria-labelledby="timeline-heading"
      className="border-b border-[#e0b1cb]/16 bg-[#171128] px-4 py-12 sm:px-8 lg:px-12 lg:py-14"
    >
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={SCROLL_VIEWPORT}
        transition={{ duration: 0.65, ease: EDITORIAL_EASE }}
        className="mx-auto max-w-5xl space-y-6"
      >
        {/* Header + 4-Track Switcher */}
        <div className="flex flex-col justify-between gap-4">
          <div className="flex flex-col justify-between gap-3 md:flex-row md:items-end">
            <div>
              <span className="meta-mono text-[#e0b1cb]">00 / Multi-Track Timeline</span>
              <h2
                id="timeline-heading"
                className="font-syne mt-2 text-2xl font-extrabold tracking-[-0.03em] text-[#F7F4FA] sm:text-3xl"
              >
                Filter by track or jump straight to a project.
              </h2>
            </div>
            <p className="max-w-md text-xs leading-relaxed text-[#A99FBE]">
              Use <span className="font-mono text-[#F7F4FA]">← →</span> or the tabs to filter
              tracks. Click any clip to open its breakdown.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter portfolio by track"
            className="inline-flex max-w-full self-start overflow-x-auto rounded-full border border-[#e0b1cb]/16 bg-[#231942] p-1 whitespace-nowrap"
          >
            {TRACK_ORDER.map((trackId) => {
              const cfg = TRACK_LENSES[trackId]
              const isSelected = activeTrack === trackId
              return (
                <button
                  key={trackId}
                  id={`timeline-lens-${trackId.toLowerCase()}`}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => onSelectTrack(trackId)}
                  className={`relative inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono text-[11px] font-semibold tracking-wider uppercase transition-colors duration-200 sm:px-4 ${
                    isSelected ? 'text-[#110D1D]' : 'text-[#A99FBE] hover:text-[#F7F4FA]'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="multiTrackActiveLens"
                      transition={{ duration: 0.36, ease: EDITORIAL_EASE }}
                      className="absolute inset-0 rounded-full bg-[#e0b1cb]"
                    />
                  )}
                  <span className="relative z-10">{cfg.code}</span>
                  <span className="relative z-10 opacity-45">·</span>
                  <span className="relative z-10">{cfg.shortLabel}</span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Matte Carbon Timeline Deck */}
        <div className="relative overflow-hidden rounded-2xl border border-[#e0b1cb]/16 bg-[#110D1D]">
          {/* Timecode Ruler */}
          <div className="grid grid-cols-[96px_1fr] items-center border-b border-[#e0b1cb]/16 bg-[#231942] sm:grid-cols-[140px_1fr]">
            <div className="border-r border-[#e0b1cb]/16 px-3 py-2 font-mono text-[10px] tracking-[0.14em] text-[#A99FBE] uppercase">
              TRACKS // 24F
            </div>
            <div className="relative flex items-center justify-between px-3 py-2 font-mono text-[10px] text-[#7C7096] tabular-nums">
              {TIMECODE_MARKS.map((mark, i) => (
                <span key={mark} className={i > 4 ? 'hidden sm:inline' : ''}>
                  {mark}
                </span>
              ))}
            </div>
          </div>

          {/* Lanes + GPU-Composited Scroll-Linked Playhead */}
          <div className="relative">
            {!prefersReducedMotion && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-0 right-0 bottom-0 left-[96px] z-20 overflow-hidden sm:left-[140px]"
              >
                <motion.div
                  style={{ x: playheadX }}
                  className="relative h-full w-full will-change-transform"
                >
                  <div className="absolute top-0 bottom-0 left-0 w-[1.5px] bg-[#e0b1cb]/60" />
                  <div className="absolute top-0 -left-[4px] h-2 w-2.5 rounded-b-sm bg-[#e0b1cb]" />
                </motion.div>
              </div>
            )}

            {LANES.map((lane, laneIdx) => {
              const Icon = lane.icon
              const isDimmed = activeTrack !== 'all' && activeTrack !== lane.id
              const laneClips = PROJECTS.filter(
                (p) =>
                  p.category === lane.id ||
                  (lane.id === 'Software' && p.id === 'kbm-platform'),
              )

              return (
                <div
                  key={lane.id}
                  className={`grid grid-cols-[96px_1fr] items-stretch transition-opacity duration-250 sm:grid-cols-[140px_1fr] ${
                    laneIdx < LANES.length - 1 ? 'border-b border-[#e0b1cb]/16' : ''
                  } ${isDimmed ? 'opacity-35' : 'opacity-100'}`}
                >
                  <button
                    type="button"
                    onClick={() => onSelectTrack(activeTrack === lane.id ? 'all' : lane.id)}
                    className="group flex cursor-pointer flex-col justify-center gap-0.5 border-r border-[#e0b1cb]/16 bg-[#231942] px-3 py-3 text-left transition-colors hover:bg-[#2b1f50]"
                  >
                    <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] font-semibold tracking-wider text-[#e0b1cb]">
                      <Icon className="h-3 w-3 shrink-0" />
                      <span>{lane.code}</span>
                    </span>
                    <span className="truncate font-mono text-[10px] tracking-wider text-[#A99FBE] uppercase group-hover:text-[#F7F4FA]">
                      {lane.label}
                    </span>
                  </button>

                  <div className="flex items-center gap-2 overflow-x-auto px-3 py-2.5">
                    {laneClips.map((project) => {
                      const isClipActive = selectedProjectId === project.id
                      return (
                        <button
                          key={`${lane.id}-${project.id}`}
                          type="button"
                          data-cursor="OPEN"
                          onClick={() => onSelectClip(project)}
                          className={`group/clip relative flex min-h-12 min-w-[172px] shrink-0 cursor-pointer flex-col justify-between rounded-xl border px-3 py-2 text-left transition-all duration-200 hover:-translate-y-0.5 ${
                            isClipActive
                              ? 'border-[#e0b1cb]/55 bg-[#2b1f50]'
                              : 'border-[#e0b1cb]/16 bg-[#231942] hover:border-[#e0b1cb]/38'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-3 font-mono text-[10px]">
                            <span className="text-[#e0b1cb]">{project.clipCode}</span>
                            <span className="text-[#7C7096] tabular-nums">{project.duration}</span>
                          </div>
                          <div className="mt-1 truncate text-xs font-semibold tracking-tight text-[#F7F4FA]">
                            {project.title}
                          </div>
                        </button>
                      )
                    })}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </motion.div>
    </section>
  )
}
