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
      className="hairline-b px-4 py-16 sm:px-8 lg:px-12 lg:py-24"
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
          <span className="meta-mono" style={{ color: 'var(--accent-active)' }}>
            04 / About &amp; Experience
          </span>
          <h2
            id="about-heading"
            className="font-syne mt-2.5 max-w-4xl text-3xl font-extrabold tracking-[-0.035em] sm:text-4xl"
          >
            {PROFILE.aboutLead}
          </h2>
        </motion.div>

        {/* Asymmetric Split: Left Editorial Bio / Right Expandable Swiss Experience Accordion */}
        <div className="grid grid-cols-1 gap-10 xl:grid-cols-12 xl:gap-12">
          {/* Left Column (5 cols) */}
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
                className="text-sm leading-[1.8]"
                style={{ color: 'var(--text-muted)' }}
              >
                {paragraph}
              </p>
            ))}

            {/* Portrait Detail Ethos Card */}
            <div
              className="mt-6 flex items-center gap-4 rounded-2xl hairline-border p-4"
              style={{ backgroundColor: 'var(--bg-surface)' }}
            >
              <div className="group portrait-studio-surface relative h-20 w-16 shrink-0 overflow-hidden rounded-xl border border-[#e0b1cb]/25">
                <EditorialImage
                  src={PROFILE.portraitSrc}
                  alt={`${PROFILE.name} editorial portrait crop`}
                  loading="lazy"
                  className="h-full w-full scale-110 object-cover object-top pt-1 saturate-[0.82] contrast-[1.03] transition-all duration-500 group-hover:scale-[1.15] group-hover:saturate-100"
                />
              </div>

              <div className="min-w-0">
                <div className="meta-mono" style={{ color: 'var(--accent-active)' }}>
                  Engineering Ethos
                </div>
                <p className="mt-1 text-sm font-medium">
                  Make it correct first. Then make it feel unforgettable.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Column — Expandable Experience Accordion (brandon.wtf inspired) */}
          <div className="xl:col-span-7">
            <div className="hairline-t">
              {EXPERIENCE.map((item, idx) => {
                const isOpen = openIndex === idx
                return (
                  <div
                    key={`${item.period}-${item.role}`}
                    className="hairline-b py-5"
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => {
                        playStudioClick(isOpen ? 390 : 510)
                        setOpenIndex(isOpen ? null : idx)
                      }}
                      className="group flex w-full cursor-pointer flex-col justify-between gap-2 text-left sm:flex-row sm:items-center"
                    >
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="meta-mono" style={{ color: 'var(--accent-active)' }}>
                            {item.period}
                          </span>
                          <span
                            className="rounded px-1.5 py-0.5 font-mono text-[9.5px] uppercase"
                            style={{
                              backgroundColor: 'var(--bg-surface)',
                              color: 'var(--text-muted)',
                            }}
                          >
                            {item.trackTag}
                          </span>
                        </div>
                        <h3 className="mt-1.5 text-base font-semibold tracking-[-0.02em] group-hover:underline sm:text-lg">
                          {item.role}
                        </h3>
                        <div className="text-xs font-medium" style={{ color: 'var(--text-muted)' }}>
                          {item.organization} · {item.location}
                        </div>
                      </div>

                      <span
                        aria-hidden="true"
                        className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full hairline-border self-end sm:self-center"
                        style={{
                          backgroundColor: isOpen ? 'var(--accent-active)' : 'var(--bg-surface)',
                          color: isOpen ? '#110D1D' : 'var(--text-muted)',
                        }}
                      >
                        {isOpen ? <Minus className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.32, ease: EDITORIAL_EASE }}
                          className="overflow-hidden"
                        >
                          <div className="pt-3.5">
                            <p
                              className="text-xs leading-[1.7] sm:text-sm"
                              style={{ color: 'var(--text-muted)' }}
                            >
                              {item.description}
                            </p>
                            <ul className="mt-3 space-y-1.5">
                              {item.highlights.map((highlight) => (
                                <li
                                  key={highlight}
                                  className="flex items-start gap-2.5 text-xs leading-relaxed sm:text-[13px]"
                                >
                                  <span
                                    aria-hidden="true"
                                    className="mt-2 h-1 w-1 shrink-0 rounded-full"
                                    style={{ backgroundColor: 'var(--accent-active)' }}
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

        {/* "Off the Clock" Interactive 3-Card Creative Strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={SCROLL_VIEWPORT}
          transition={{ duration: 0.72, delay: 0.1, ease: EDITORIAL_EASE }}
          className="mt-14 hairline-t pt-8"
        >
          <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
            <span className="meta-mono" style={{ color: 'var(--accent-active)' }}>
              Off the Clock // Creative Outlets
            </span>
            <span className="meta-mono" style={{ color: 'var(--text-muted)' }}>
              What I do after the last commit
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {/* 1. FL Studio & Music Production */}
            <div
              id="offclock-fl-studio"
              className="group relative flex flex-col justify-between rounded-2xl hairline-border p-5 transition-all duration-300"
              style={{ backgroundColor: 'var(--bg-surface)' }}
            >
              <div className="flex items-center justify-between">
                <span
                  className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.12em] uppercase"
                  style={{ color: 'var(--text-muted)' }}
                >
                  <Music2 className="h-3.5 w-3.5" style={{ color: 'var(--accent-active)' }} />
                  <span>01 / Audio</span>
                </span>

                <div aria-hidden="true" className="flex h-4 items-end gap-[3px]">
                  {[40, 85, 55, 100, 65, 45].map((restHeight, barIdx) => (
                    <span
                      key={barIdx}
                      style={{
                        height: `${restHeight}%`,
                        transitionDelay: `${barIdx * 35}ms`,
                        backgroundColor: 'var(--accent-active)',
                      }}
                      className="w-[2.5px] origin-bottom rounded-full opacity-55 transition-all duration-300 group-hover:animate-pulse group-hover:scale-y-110 group-hover:opacity-100"
                    />
                  ))}
                </div>
              </div>

              <div className="mt-4">
                <h3 className="text-base font-semibold tracking-[-0.02em]">
                  FL Studio &amp; Music Production
                </h3>
                <p className="mt-1 text-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                  Making beats, layering synths, and fussing over the mix way longer than I should.
                </p>
              </div>
            </div>

            {/* 2. Video Editing & 3D Storytelling */}
            <div
              id="offclock-video-3d"
              className="group relative flex flex-col justify-between rounded-2xl hairline-border p-5 transition-all duration-300"
              style={{ backgroundColor: 'var(--bg-surface)' }}
            >
              <div className="flex items-center justify-between">
                <span
                  className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.12em] uppercase"
                  style={{ color: 'var(--text-muted)' }}
                >
                  <Film className="h-3.5 w-3.5" style={{ color: 'var(--track-motion)' }} />
                  <span>02 / Motion</span>
                </span>

                <span
                  className="inline-flex items-center gap-1.5 rounded-full hairline-border px-2.5 py-0.5 font-mono text-[10px] tracking-[0.1em] transition-transform duration-300 group-hover:translate-x-1"
                  style={{ backgroundColor: 'var(--bg-canvas)', color: 'var(--text-muted)' }}
                >
                  <Play className="h-2.5 w-2.5 fill-current" />
                  <span>24 FPS</span>
                </span>
              </div>

              <div className="mt-4">
                <h3 className="text-base font-semibold tracking-[-0.02em]">
                  Video Editing &amp; 3D Storytelling
                </h3>
                <p className="mt-1 text-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                  Cutting videos and animating 3D AI scenes. Timing is everything, same as in UI.
                </p>
              </div>
            </div>

            {/* 3. Baking from Scratch */}
            <div
              id="offclock-baking"
              className="group relative flex flex-col justify-between rounded-2xl hairline-border p-5 transition-all duration-300"
              style={{ backgroundColor: 'var(--bg-surface)' }}
            >
              <div className="flex items-center justify-between">
                <span
                  className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.12em] uppercase"
                  style={{ color: 'var(--text-muted)' }}
                >
                  <Croissant className="h-3.5 w-3.5" style={{ color: 'var(--track-motion)' }} />
                  <span>03 / Craft</span>
                </span>

                <span
                  className="rounded-full hairline-border px-2.5 py-0.5 font-mono text-[10px] tracking-[0.1em]"
                  style={{ backgroundColor: 'var(--bg-canvas)', color: 'var(--text-muted)' }}
                >
                  190°C · BATCH
                </span>
              </div>

              <div className="mt-4">
                <h3 className="text-base font-semibold tracking-[-0.02em]">
                  Baking from Scratch
                </h3>
                <p className="mt-1 text-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                  Weighing flour to the gram and debugging recipes. The only bugs you get to eat.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
