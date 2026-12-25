import { motion } from 'framer-motion'
import { CAPABILITIES, type ProjectCategory, type TrackLensId } from '../data/projects'
import { EDITORIAL_EASE, SCROLL_VIEWPORT } from '../lib/motion'

interface CapabilitiesSectionProps {
  activeTrack?: TrackLensId
}

function disciplineColor(track: ProjectCategory): string {
  if (track === 'AI') return 'var(--track-ai)'
  if (track === 'Software') return 'var(--track-swe)'
  return 'var(--track-motion)'
}

export function CapabilitiesSection({ activeTrack = 'all' }: CapabilitiesSectionProps) {
  return (
    <section
      id="capabilities"
      aria-labelledby="capabilities-heading"
      className="hairline-b px-4 py-16 sm:px-8 lg:px-12 lg:py-24"
    >
      <div className="mx-auto max-w-5xl">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={SCROLL_VIEWPORT}
          transition={{ duration: 0.7, ease: EDITORIAL_EASE }}
          className="mb-10 flex flex-col justify-between gap-4 sm:mb-12 md:flex-row md:items-end"
        >
          <div>
            <span className="meta-mono" style={{ color: 'var(--accent-active)' }}>
              03 / Capabilities &amp; Stack
            </span>
            <h2
              id="capabilities-heading"
              className="font-syne mt-2.5 text-3xl font-extrabold tracking-[-0.035em] sm:text-4xl"
            >
              Three tracks, one cohesive toolkit.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
            The languages, frameworks, and post-production tools I actually ship with.
          </p>
        </motion.div>

        {/* 3-Discipline Architectural Cards */}
        <div className="grid grid-cols-1 gap-5 xl:grid-cols-3">
          {CAPABILITIES.map((group, groupIdx) => {
            const accent = disciplineColor(group.track)
            const isHighlighted = activeTrack === group.track
            const isDimmed = activeTrack !== 'all' && activeTrack !== group.track

            return (
              <motion.div
                key={group.index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={SCROLL_VIEWPORT}
                transition={{ duration: 0.68, delay: groupIdx * 0.08, ease: EDITORIAL_EASE }}
                className="flex flex-col justify-between rounded-2xl p-6 transition-all duration-300"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  border: `1px solid ${isHighlighted ? accent : 'var(--border-hairline)'}`,
                  opacity: isDimmed ? 0.58 : 1,
                }}
              >
                <div>
                  <div className="flex items-center justify-between hairline-b pb-4">
                    <h3 className="font-syne text-lg font-bold tracking-[-0.025em] sm:text-xl">
                      {group.discipline}
                    </h3>
                    <span className="font-mono text-xs tracking-[0.14em]" style={{ color: accent }}>
                      [{group.index}]
                    </span>
                  </div>

                  <p className="mt-4 text-xs leading-[1.72]" style={{ color: 'var(--text-muted)' }}>
                    {group.summary}
                  </p>
                </div>

                <dl className="mt-6 divide-y hairline-t" style={{ borderColor: 'var(--border-hairline)' }}>
                  {group.areas.map((area) => (
                    <div key={area.label} className="space-y-1.5 py-3.5">
                      <dt className="meta-mono" style={{ color: accent }}>
                        {area.label}
                      </dt>
                      <dd className="flex flex-wrap gap-x-1.5 gap-y-1 text-xs leading-relaxed">
                        {area.items.map((item, idx) => (
                          <span key={item} className="inline-flex items-center">
                            <span>{item}</span>
                            {idx < area.items.length - 1 && (
                              <span
                                className="ml-1.5 opacity-40"
                                style={{ color: accent }}
                                aria-hidden="true"
                              >
                                /
                              </span>
                            )}
                          </span>
                        ))}
                      </dd>
                    </div>
                  ))}
                </dl>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
