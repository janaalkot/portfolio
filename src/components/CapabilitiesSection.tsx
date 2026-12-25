import { motion } from 'framer-motion'
import { CAPABILITIES } from '../data/projects'
import { EDITORIAL_EASE, SCROLL_VIEWPORT } from '../lib/motion'

export function CapabilitiesSection() {
  return (
    <section
      id="capabilities"
      aria-labelledby="capabilities-heading"
      className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28"
    >
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={SCROLL_VIEWPORT}
        transition={{ duration: 0.7, ease: EDITORIAL_EASE }}
        className="mb-12 flex flex-col justify-between gap-4 border-t border-[#e0b1cb]/[0.16] pt-8 sm:mb-14 md:flex-row md:items-end"
      >
        <div>
          <span className="meta-mono text-[#e0b1cb]">02 / Capabilities &amp; Stack</span>
          <h2
            id="capabilities-heading"
            className="font-syne mt-3 text-3xl font-extrabold tracking-[-0.035em] text-[#F7F4FA] sm:text-5xl"
          >
            Two disciplines, one stack.
          </h2>
        </div>
        <p className="max-w-md text-sm leading-relaxed text-[#A99FBE]">
          Production-minded AI pipelines paired with strictly typed, cleanly layered backend and
          frontend engineering—zero progress-bar theatre.
        </p>
      </motion.div>

      {/* Minimalist 2-Column Matrix */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {CAPABILITIES.map((group, groupIdx) => (
          <motion.div
            key={group.index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={SCROLL_VIEWPORT}
            transition={{ duration: 0.72, delay: groupIdx * 0.1, ease: EDITORIAL_EASE }}
            className="flex flex-col justify-between rounded-2xl border border-[#e0b1cb]/[0.16] bg-[#231942] p-6 transition-colors duration-300 hover:border-[#e0b1cb]/34 sm:p-8"
          >
            <div>
              <div className="flex items-center justify-between border-b border-[#e0b1cb]/[0.16] pb-5">
                <h3 className="font-syne text-xl font-bold tracking-[-0.025em] text-[#F7F4FA] sm:text-2xl">
                  {group.discipline}
                </h3>
                <span className="font-mono text-xs tracking-[0.16em] text-[#e0b1cb]">
                  [{group.index}]
                </span>
              </div>

              <p className="mt-5 text-sm leading-[1.72] text-[#A99FBE]">{group.summary}</p>
            </div>

            <dl className="mt-8 divide-y divide-[#e0b1cb]/[0.14] border-t border-[#e0b1cb]/[0.14]">
              {group.areas.map((area) => (
                <div
                  key={area.label}
                  className="grid grid-cols-1 gap-2.5 py-4 sm:grid-cols-12 sm:gap-4"
                >
                  <dt className="meta-mono pt-1 text-[#e0b1cb] sm:col-span-5">{area.label}</dt>
                  <dd className="flex flex-wrap gap-x-2 gap-y-1.5 text-sm text-[#F7F4FA] sm:col-span-7">
                    {area.items.map((item, idx) => (
                      <span key={item} className="inline-flex items-center">
                        <span>{item}</span>
                        {idx < area.items.length - 1 && (
                          <span className="ml-2 text-[#e0b1cb]/35" aria-hidden="true">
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
        ))}
      </div>
    </section>
  )
}
