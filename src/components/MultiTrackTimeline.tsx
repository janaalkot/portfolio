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
  accentVar: string
  icon: typeof Sparkles
}[] = [
  { id: 'AI', code: 'V1', label: 'AI & RAG', accentVar: 'var(--track-ai)', icon: Sparkles },
  { id: 'Software', code: 'V2', label: 'SOFTWARE', accentVar: 'var(--track-swe)', icon: Layers },
  { id: 'Motion', code: 'A1', label: 'MOTION & SFX', accentVar: 'var(--track-motion)', icon: Film },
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
  const playheadLeft = useTransform(smoothScroll, [0, 1], ['0%', '98.5%'])

  return (
    <section
      id="timeline"
      aria-labelledby="timeline-heading"
      className="hairline-b px-4 py-12 sm:px-8 lg:px-12 lg:py-14"
      style={{ backgroundColor: 'var(--bg-recessed)' }}
    >
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={SCROLL_VIEWPORT}
        transition={{ duration: 0.65, ease: EDITORIAL_EASE }}
        className="mx-auto max-w-5xl space-y-6"
      >
        {/* Top Row: Section Title + 4-Track Lens Switcher */}
        <div className="flex flex-col justify-between gap-4">
          <div className="flex flex-col justify-between gap-3 md:flex-row md:items-end">
            <div>
              <span className="meta-mono" style={{ color: 'var(--accent-active)' }}>
                00 / Multi-Track Director&apos;s Cut
              </span>
              <h2
                id="timeline-heading"
                className="font-syne mt-2 text-2xl font-extrabold tracking-[-0.03em] sm:text-3xl"
              >
                One timeline, three creative disciplines.
              </h2>
            </div>
            <p className="max-w-md text-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>
              Switch tracks (<span className="font-mono">← →</span>) to re-focus the portfolio and
              auto-match the right CV—or click any clip to inspect its blueprint.
            </p>
          </div>

          {/* Track Lens Switcher Pills — full visibility across all 4 tabs */}
          <div
            role="tablist"
            aria-label="Portfolio track lens switcher"
            className="inline-flex max-w-full self-start overflow-x-auto rounded-full hairline-border p-1 whitespace-nowrap"
            style={{ backgroundColor: 'var(--bg-surface)' }}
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
                  className="relative inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono text-[11px] font-semibold tracking-wider uppercase transition-colors duration-200 sm:px-4"
                  style={{
                    color: isSelected ? '#110D1D' : 'var(--text-muted)',
                  }}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="multiTrackActiveLens"
                      transition={{ duration: 0.38, ease: EDITORIAL_EASE }}
                      className="absolute inset-0 rounded-full"
                      style={{ backgroundColor: 'var(--accent-active)' }}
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

        {/* Architectural NLE Multi-Track Deck */}
        <div
          className="relative overflow-hidden rounded-2xl hairline-border shadow-[0_20px_50px_rgba(6,4,13,0.28)]"
          style={{ backgroundColor: 'var(--bg-canvas)' }}
        >
          {/* Timecode Ruler */}
          <div
            className="grid grid-cols-[96px_1fr] items-center hairline-b sm:grid-cols-[140px_1fr]"
            style={{ backgroundColor: 'var(--bg-surface)' }}
          >
            <div
              className="hairline-r px-3 py-2 font-mono text-[10px] tracking-[0.14em] uppercase"
              style={{ color: 'var(--text-muted)' }}
            >
              TRACKS // 24F
            </div>
            <div className="relative flex items-center justify-between px-3 py-2 font-mono text-[10px] tabular-nums">
              {TIMECODE_MARKS.map((mark, i) => (
                <span
                  key={mark}
                  className={i > 4 ? 'hidden sm:inline' : ''}
                  style={{ color: 'var(--text-faint)' }}
                >
                  {mark}
                </span>
              ))}
            </div>
          </div>

          {/* Lanes + Live Scroll Playhead */}
          <div className="relative">
            {/* Scroll-linked Playhead Needle over clip area */}
            {!prefersReducedMotion && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-0 right-0 bottom-0 left-[96px] z-20 overflow-hidden sm:left-[140px]"
              >
                <motion.div
                  style={{ left: playheadLeft }}
                  className="absolute top-0 bottom-0 w-px"
                >
                  <div
                    className="h-full w-[1.5px] opacity-65"
                    style={{ backgroundColor: 'var(--accent-active)' }}
                  />
                  <div
                    className="-mt-0.5 -ml-[4px] h-2 w-2.5 rounded-b-sm"
                    style={{ backgroundColor: 'var(--accent-active)' }}
                  />
                </motion.div>
              </div>
            )}

            {LANES.map((lane, laneIdx) => {
              const Icon = lane.icon
              const isDimmed = activeTrack !== 'all' && activeTrack !== lane.id
              const laneClips = PROJECTS.filter((p) => p.category === lane.id || (lane.id === 'Software' && p.id === 'kbm-platform'))

              return (
                <div
                  key={lane.id}
                  className={`grid grid-cols-[96px_1fr] items-stretch transition-opacity duration-300 sm:grid-cols-[140px_1fr] ${
                    laneIdx < LANES.length - 1 ? 'hairline-b' : ''
                  }`}
                  style={{ opacity: isDimmed ? 0.34 : 1 }}
                >
                  {/* Left Track Header Button */}
                  <button
                    type="button"
                    onClick={() => onSelectTrack(activeTrack === lane.id ? 'all' : lane.id)}
                    className="group flex cursor-pointer flex-col justify-center gap-0.5 hairline-r px-3 py-3 text-left transition-colors"
                    style={{ backgroundColor: 'var(--bg-surface)' }}
                  >
                    <span
                      className="inline-flex items-center gap-1.5 font-mono text-[10.5px] font-semibold tracking-wider"
                      style={{ color: lane.accentVar }}
                    >
                      <Icon className="h-3 w-3 shrink-0" />
                      <span>{lane.code}</span>
                    </span>
                    <span
                      className="truncate font-mono text-[10px] tracking-wider uppercase group-hover:underline"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      {lane.label}
                    </span>
                  </button>

                  {/* Right Horizontal Clip Strip */}
                  <div className="flex items-center gap-2 overflow-x-auto px-3 py-2.5">
                    {laneClips.map((project) => {
                      const [shortTitle] = project.title.split(' — ')
                      const isClipActive = selectedProjectId === project.id
                      return (
                        <button
                          key={`${lane.id}-${project.id}`}
                          type="button"
                          data-cursor="INSPECT"
                          onClick={() => onSelectClip(project)}
                          className="group/clip relative flex shrink-0 cursor-pointer flex-col justify-between rounded-xl px-3 py-2 text-left transition-all duration-200 hover:-translate-y-0.5"
                          style={{
                            minWidth: '176px',
                            backgroundColor: isClipActive
                              ? 'var(--bg-elevated)'
                              : 'var(--bg-surface)',
                            border: `1px solid ${
                              isClipActive ? lane.accentVar : 'var(--border-hairline)'
                            }`,
                          }}
                        >
                          <div className="flex items-center justify-between gap-3 font-mono text-[10px]">
                            <span style={{ color: lane.accentVar }}>{project.clipCode}</span>
                            <span className="tabular-nums" style={{ color: 'var(--text-faint)' }}>
                              {project.duration}
                            </span>
                          </div>
                          <div
                            className="mt-1 truncate text-xs font-semibold tracking-tight group-hover/clip:underline"
                            style={{ color: 'var(--text-primary)' }}
                          >
                            {shortTitle}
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
