import { motion } from 'framer-motion'
import { CAPABILITIES, type TrackLensId } from '../data/projects'
import { EDITORIAL_EASE, SCROLL_VIEWPORT } from '../lib/motion'

interface CapabilitiesSectionProps {
  activeTrack?: TrackLensId
}

export function CapabilitiesSection({ activeTrack = 'all' }: CapabilitiesSectionProps) {
  return (
    <section
      id="capabilities"
      aria-labelledby="capabilities-heading"
      className="border-b border-[#e0b1cb]/16 px-4 py-16 sm:px-8 lg:px-12 lg:py-24"
    >
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={SCROLL_VIEWPORT}
          transition={{ duration: 0.7, ease: EDITORIAL_EASE }}
          className="mb-10 flex flex-col justify-between gap-4 sm:mb-12 md:flex-row md:items-end"
        >
          <div>
            <span className="meta-mono text-[#e0b1cb]">03 / Capabilities &amp; Stack</span>
            <h2
              id="capabilities-heading"
              className="font-syne mt-2.5 text-3xl font-extrabold tracking-[-0.035em] text-[#F7F4FA] sm:text-4xl"
            >
              Tools I actually build and edit with.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#A99FBE]">
            No percentage bars—just the languages, frameworks, and editing suites I use regularly.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-5 xl:grid-cols-3">
          {CAPABILITIES.map((group, groupIdx) => {
            const isHighlighted = activeTrack === group.track
            const isDimmed = activeTrack !== 'all' && activeTrack !== group.track

            return (
              <motion.div
                key={group.index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={SCROLL_VIEWPORT}
                transition={{ duration: 0.68, delay: groupIdx * 0.08, ease: EDITORIAL_EASE }}
                className={`flex flex-col justify-between rounded-2xl border bg-[#231942] p-6 transition-all duration-300 ${
                  isHighlighted
                    ? 'border-[#e0b1cb]/55'
                    : 'border-[#e0b1cb]/16 hover:border-[#e0b1cb]/34'
                } ${isDimmed ? 'opacity-55' : 'opacity-100'}`}
              >
                <div>
                  <div className="flex items-center justify-between border-b border-[#e0b1cb]/16 pb-4">
                    <h3 className="font-syne text-lg font-bold tracking-[-0.025em] text-[#F7F4FA] sm:text-xl">
                      {group.discipline}
                    </h3>
                    <span className="font-mono text-xs tracking-[0.14em] text-[#e0b1cb]">
                      [{group.index}]
                    </span>
                  </div>

                  <p className="mt-4 text-xs leading-[1.72] text-[#A99FBE]">{group.summary}</p>
                </div>

                <dl className="mt-6 divide-y divide-[#e0b1cb]/14 border-t border-[#e0b1cb]/14">
                  {group.areas.map((area) => (
                    <div key={area.label} className="space-y-1.5 py-3.5">
                      <dt className="meta-mono text-[#e0b1cb]">{area.label}</dt>
                      <dd className="flex flex-wrap gap-x-1.5 gap-y-1 text-xs leading-relaxed text-[#F7F4FA]">
                        {area.items.map((item, idx) => (
                          <span key={item} className="inline-flex items-center">
                            <span>{item}</span>
                            {idx < area.items.length - 1 && (
                              <span className="ml-1.5 text-[#e0b1cb]/40" aria-hidden="true">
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
