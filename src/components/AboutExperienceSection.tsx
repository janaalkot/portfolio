import { AnimatePresence, motion } from 'framer-motion'
import { Croissant, Film, Minus, Music2, Play, Plus } from 'lucide-react'
import { useState } from 'react'
import { EXPERIENCE, PROFILE } from '../data/projects'
import { playStudioClick } from '../lib/audio'
import { EDITORIAL_EASE, SCROLL_VIEWPORT } from '../lib/motion'
import { EditorialImage } from './EditorialImage'

export function AboutExperienceSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-b border-[#e0b1cb]/16 px-4 py-16 sm:px-8 lg:px-12 lg:py-24"
    >
      <div className="mx-auto max-w-5xl">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={SCROLL_VIEWPORT}
          transition={{ duration: 0.7, ease: EDITORIAL_EASE }}
          className="mb-12"
        >
          <span className="meta-mono text-[#e0b1cb]">04 / About &amp; Experience</span>
          <h2
            id="about-heading"
            className="font-syne mt-2.5 max-w-4xl text-3xl font-extrabold tracking-[-0.035em] text-[#F7F4FA] sm:text-4xl"
          >
            {PROFILE.aboutLead}
          </h2>
        </motion.div>

        {/* Left Bio + Portrait Detail / Right Expandable Experience Timeline */}
        <div className="grid grid-cols-1 gap-10 xl:grid-cols-12 xl:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={SCROLL_VIEWPORT}
            transition={{ duration: 0.72, ease: EDITORIAL_EASE }}
            className="space-y-5 xl:col-span-5"
          >
            {PROFILE.aboutParagraphs.map((paragraph) => (
              <p
                key={paragraph.slice(0, 24)}
                className="text-sm leading-[1.8] text-[#A99FBE] sm:text-[15px]"
              >
                {paragraph}
              </p>
            ))}

            <div className="mt-6 flex items-center gap-4 rounded-2xl border border-[#e0b1cb]/16 bg-[#231942] p-4">
              <div className="group portrait-studio-surface relative h-20 w-16 shrink-0 overflow-hidden rounded-xl border border-[#e0b1cb]/25">
                <EditorialImage
                  src={PROFILE.portraitSrc}
                  alt={`${PROFILE.name} portrait crop`}
                  loading="lazy"
                  className="h-full w-full scale-110 object-cover object-top pt-1 saturate-[0.84] contrast-[1.03] transition-all duration-500 group-hover:scale-[1.15] group-hover:saturate-100"
                />
              </div>

              <div className="min-w-0">
                <div className="meta-mono text-[#e0b1cb]">How I Work</div>
                <p className="mt-1 text-sm font-medium text-[#F7F4FA]">{PROFILE.ethosLine}</p>
              </div>
            </div>
          </motion.div>

          <div className="xl:col-span-7">
            <div className="border-t border-[#e0b1cb]/16">
              {EXPERIENCE.map((item, idx) => {
                const isOpen = openIndex === idx
                return (
                  <div
                    key={`${item.period}-${item.role}`}
                    className="border-b border-[#e0b1cb]/16 py-5"
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`exp-panel-${idx}`}
                      onClick={() => {
                        playStudioClick(isOpen ? 390 : 510)
                        setOpenIndex(isOpen ? null : idx)
                      }}
                      className="group flex w-full cursor-pointer flex-col justify-between gap-2 text-left sm:flex-row sm:items-center"
                    >
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="meta-mono text-[#e0b1cb]">{item.period}</span>
                          <span className="rounded bg-[#231942] px-1.5 py-0.5 font-mono text-[9.5px] text-[#A99FBE] uppercase">
                            {item.trackTag}
                          </span>
                        </div>
                        <h3 className="mt-1.5 text-base font-semibold tracking-[-0.02em] text-[#F7F4FA] group-hover:text-[#e0b1cb] sm:text-lg">
                          {item.role}
                        </h3>
                        <div className="text-xs font-medium text-[#A99FBE]">
                          {item.organization} · {item.location}
                        </div>
                      </div>

                      <span
                        aria-hidden="true"
                        className={`inline-flex h-8 w-8 shrink-0 items-center justify-center self-end rounded-full border transition-colors sm:self-center ${
                          isOpen
                            ? 'border-[#e0b1cb] bg-[#e0b1cb] text-[#110D1D]'
                            : 'border-[#e0b1cb]/20 bg-[#231942] text-[#A99FBE]'
                        }`}
                      >
                        {isOpen ? (
                          <Minus className="h-3.5 w-3.5" />
                        ) : (
                          <Plus className="h-3.5 w-3.5" />
                        )}
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={`exp-panel-${idx}`}
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
                          className="overflow-hidden"
                        >
                          <div className="pt-3.5">
                            <p className="text-xs leading-[1.7] text-[#A99FBE] sm:text-sm">
                              {item.description}
                            </p>
                            <ul className="mt-3 space-y-1.5">
                              {item.highlights.map((highlight) => (
                                <li
                                  key={highlight}
                                  className="flex items-start gap-2.5 text-xs leading-relaxed text-[#F7F4FA]/90 sm:text-[13px]"
                                >
                                  <span
                                    aria-hidden="true"
                                    className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#e0b1cb]"
                                  />
                                  <span>{highlight}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                )
              })}
            </div>
          </div>
        </div>

        {/* Off the Clock 3-Card Strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={SCROLL_VIEWPORT}
          transition={{ duration: 0.72, delay: 0.1, ease: EDITORIAL_EASE }}
          className="mt-14 border-t border-[#e0b1cb]/16 pt-8"
        >
          <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
            <span className="meta-mono text-[#e0b1cb]">Off the Clock</span>
            <span className="meta-mono text-[#A99FBE]">What I do after closing the IDE</span>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <div
              id="offclock-fl-studio"
              className="group relative flex flex-col justify-between rounded-2xl border border-[#e0b1cb]/16 bg-[#231942] p-5 transition-colors duration-300 hover:border-[#e0b1cb]/42"
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.12em] text-[#A99FBE] uppercase">
                  <Music2 className="h-3.5 w-3.5 text-[#e0b1cb]" />
                  <span>01 / Audio</span>
                </span>

                <div aria-hidden="true" className="flex h-4 items-end gap-[3px]">
                  {[40, 85, 55, 100, 65, 45].map((restHeight, barIdx) => (
                    <span
                      key={barIdx}
                      style={{
                        height: `${restHeight}%`,
                        transitionDelay: `${barIdx * 35}ms`,
                      }}
                      className="w-[2.5px] origin-bottom rounded-full bg-[#e0b1cb]/45 transition-all duration-300 group-hover:animate-pulse group-hover:scale-y-110 group-hover:bg-[#e0b1cb]"
                    />
                  ))}
                </div>
              </div>

              <div className="mt-4">
                <h3 className="text-base font-semibold tracking-[-0.02em] text-[#F7F4FA]">
                  FL Studio &amp; Music Production
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#A99FBE]">
                  Making beats, layering synths, and spending way too long tweaking the mix.
                </p>
              </div>
            </div>

            <div
              id="offclock-video-3d"
              className="group relative flex flex-col justify-between rounded-2xl border border-[#e0b1cb]/16 bg-[#231942] p-5 transition-colors duration-300 hover:border-[#e0b1cb]/42"
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.12em] text-[#A99FBE] uppercase">
                  <Film className="h-3.5 w-3.5 text-[#e0b1cb]" />
                  <span>02 / Motion</span>
                </span>

                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#e0b1cb]/16 bg-[#110D1D] px-2.5 py-0.5 font-mono text-[10px] tracking-[0.1em] text-[#A99FBE] transition-transform duration-300 group-hover:translate-x-1 group-hover:text-[#e0b1cb]">
                  <Play className="h-2.5 w-2.5 fill-current" />
                  <span>24 FPS</span>
                </span>
              </div>

              <div className="mt-4">
                <h3 className="text-base font-semibold tracking-[-0.02em] text-[#F7F4FA]">
                  Video Editing &amp; 3D Shorts
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#A99FBE]">
                  Cutting short films and 3D scenes. Good pacing works the same way in video and UI.
                </p>
              </div>
            </div>

            <div
              id="offclock-baking"
              className="group relative flex flex-col justify-between rounded-2xl border border-[#e0b1cb]/16 bg-[#231942] p-5 transition-colors duration-300 hover:border-[#e0b1cb]/42"
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.12em] text-[#A99FBE] uppercase">
                  <Croissant className="h-3.5 w-3.5 text-[#e0b1cb]" />
                  <span>03 / Kitchen</span>
                </span>

                <span className="rounded-full border border-[#e0b1cb]/16 bg-[#110D1D] px-2.5 py-0.5 font-mono text-[10px] tracking-[0.1em] text-[#A99FBE]">
                  190°C · BATCH
                </span>
              </div>

              <div className="mt-4">
                <h3 className="text-base font-semibold tracking-[-0.02em] text-[#F7F4FA]">
                  Baking from Scratch
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#A99FBE]">
                  Weighing flour to the gram and testing dough hydration. At least you can eat the
                  mistakes.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
