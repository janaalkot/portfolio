import { motion } from 'framer-motion'
import { Croissant, Film, Music2, Play } from 'lucide-react'
import { EXPERIENCE, PROFILE } from '../data/projects'
import { EDITORIAL_EASE, SCROLL_VIEWPORT } from '../lib/motion'
import { EditorialImage } from './EditorialImage'

export function AboutExperienceSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28"
    >
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={SCROLL_VIEWPORT}
        transition={{ duration: 0.7, ease: EDITORIAL_EASE }}
        className="mb-12 border-t border-[#e0b1cb]/[0.16] pt-8 sm:mb-16"
      >
        <span className="meta-mono text-[#e0b1cb]">03 / About &amp; Experience</span>
        <h2
          id="about-heading"
          className="font-syne mt-3 max-w-4xl text-3xl font-extrabold tracking-[-0.035em] text-[#F7F4FA] sm:text-5xl"
        >
          {PROFILE.aboutLead.trim()}
        </h2>
      </motion.div>

      {/* Asymmetric Split: Left Editorial Bio + Portrait Detail / Right Chronological Timeline */}
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-12">
        {/* Left Column — Editorial Bio & Subtle Portrait Detail Card (5 cols) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={SCROLL_VIEWPORT}
          transition={{ duration: 0.72, ease: EDITORIAL_EASE }}
          className="space-y-6 lg:col-span-5"
        >
          {PROFILE.aboutParagraphs.map((paragraph) => (
            <p
              key={paragraph.slice(0, 24)}
              className="text-sm leading-[1.8] text-[#A99FBE] sm:text-[15px]"
            >
              {paragraph}
            </p>
          ))}

          {/* Subtle Editorial Detail Card with Color-Harmonized Cropped Portrait */}
          <div className="mt-8 flex items-center gap-4 rounded-2xl border border-[#e0b1cb]/[0.18] bg-[#231942] p-4">
            <div className="group portrait-studio-surface relative h-20 w-16 shrink-0 overflow-hidden rounded-xl border border-[#e0b1cb]/25">
              <EditorialImage
                src={PROFILE.portraitSrc}
                alt={`${PROFILE.name} editorial portrait crop`}
                loading="lazy"
                className="h-full w-full scale-110 object-cover object-top pt-1 saturate-[0.82] contrast-[1.03] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.15] group-hover:saturate-100 group-hover:contrast-100"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[#231942]/15 mix-blend-color transition-opacity duration-500 group-hover:opacity-0"
              />
            </div>

            <div className="min-w-0">
              <div className="meta-mono text-[#e0b1cb]">Engineering Ethos</div>
              <p className="mt-1 text-sm font-medium text-[#F7F4FA]">
                Deterministic domain logic underneath; calm, tactile clarity on top.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Right Column — Chronological Timeline with Hairline Dividers (7 cols) */}
        <div className="lg:col-span-7">
          <div className="divide-y divide-[#e0b1cb]/[0.16] border-y border-[#e0b1cb]/[0.16]">
            {EXPERIENCE.map((item, idx) => (
              <motion.article
                key={`${item.period}-${item.role}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={SCROLL_VIEWPORT}
                transition={{ duration: 0.68, delay: idx * 0.08, ease: EDITORIAL_EASE }}
                className="py-7 first:pt-6 last:pb-6 sm:grid sm:grid-cols-12 sm:gap-6"
              >
                <div className="sm:col-span-4">
                  <div className="meta-mono text-[#e0b1cb]">{item.period}</div>
                  <div className="mt-1 font-mono text-[11px] text-[#A99FBE]">{item.location}</div>
                </div>

                <div className="mt-3 sm:col-span-8 sm:mt-0">
                  <h3 className="text-lg font-semibold tracking-[-0.02em] text-[#F7F4FA]">
                    {item.role}
                  </h3>
                  <div className="mt-0.5 text-sm font-medium text-[#A99FBE]">
                    {item.organization}
                  </div>
                  <p className="mt-3 text-sm leading-[1.7] text-[#A99FBE]">{item.description}</p>

                  <ul className="mt-3.5 space-y-1.5">
                    {item.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex items-start gap-2.5 text-[13px] leading-relaxed text-[#F7F4FA]/85"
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
              </motion.article>
            ))}
          </div>
        </div>
      </div>

      {/* "Off the Clock" Interactive 3-Card Creative Strip */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={SCROLL_VIEWPORT}
        transition={{ duration: 0.72, delay: 0.12, ease: EDITORIAL_EASE }}
        className="mt-14 border-t border-[#e0b1cb]/[0.16] pt-8"
      >
        <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
          <span className="meta-mono text-[#e0b1cb]">Off the Clock // Creative Outlets</span>
          <span className="meta-mono text-[#A99FBE]">What keeps the craft sharp after commits</span>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {/* 1. FL Studio & Music Production — Subtle Animated Waveform on Hover */}
          <div
            id="offclock-fl-studio"
            className="group relative flex flex-col justify-between rounded-2xl border border-[#e0b1cb]/[0.16] bg-[#231942]/85 p-5 transition-all duration-350 hover:border-[#e0b1cb]/45 hover:bg-[#231942]"
          >
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.12em] text-[#A99FBE] uppercase">
                <Music2 className="h-3.5 w-3.5 text-[#e0b1cb]" />
                <span>01 / Audio</span>
              </span>

              {/* Interactive Mini DAW Waveform Equalizer */}
              <div
                aria-hidden="true"
                className="flex h-4 items-end gap-[3px]"
              >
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
              <h3 className="text-base font-semibold tracking-[-0.02em] text-[#F7F4FA] transition-colors duration-250 group-hover:text-[#e0b1cb]">
                FL Studio &amp; Music Production
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[#A99FBE]">
                Arranging synths, percussive grooves, and clean mixdowns inside the piano roll.
              </p>
            </div>
          </div>

          {/* 2. Video Editing & 3D Storytelling — Subtle Play-Frame Shift on Hover */}
          <div
            id="offclock-video-3d"
            className="group relative flex flex-col justify-between rounded-2xl border border-[#e0b1cb]/[0.16] bg-[#231942]/85 p-5 transition-all duration-350 hover:border-[#e0b1cb]/45 hover:bg-[#231942]"
          >
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.12em] text-[#A99FBE] uppercase">
                <Film className="h-3.5 w-3.5 text-[#e0b1cb]" />
                <span>02 / Motion</span>
              </span>

              {/* Subtle Play-Frame Shift Badge */}
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#e0b1cb]/20 bg-[#110D1D]/70 px-2.5 py-0.5 font-mono text-[10px] tracking-[0.1em] text-[#A99FBE] transition-all duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1 group-hover:border-[#e0b1cb]/55 group-hover:text-[#e0b1cb]">
                <Play className="h-2.5 w-2.5 fill-current transition-transform duration-350 group-hover:translate-x-0.5" />
                <span>24 FPS</span>
              </span>
            </div>

            <div className="mt-4">
              <h3 className="text-base font-semibold tracking-[-0.02em] text-[#F7F4FA] transition-colors duration-250 group-hover:text-[#e0b1cb]">
                Video Editing &amp; 3D Storytelling
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[#A99FBE]">
                Pacing cuts, camera arcs, and spatial keyframes where timing does the talking.
              </p>
            </div>
          </div>

          {/* 3. Baking from Scratch — Warm Subtle Highlight on Hover */}
          <div
            id="offclock-baking"
            className="group relative flex flex-col justify-between rounded-2xl border border-[#e0b1cb]/[0.16] bg-[#231942]/85 p-5 transition-all duration-350 hover:border-[#f2c6b8]/55 hover:bg-[#2a1d49]"
          >
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.12em] text-[#A99FBE] uppercase">
                <Croissant className="h-3.5 w-3.5 text-[#e0b1cb] transition-colors duration-300 group-hover:text-[#f5cbbd]" />
                <span>03 / Craft</span>
              </span>

              <span className="rounded-full border border-[#e0b1cb]/18 bg-[#110D1D]/65 px-2.5 py-0.5 font-mono text-[10px] tracking-[0.1em] text-[#A99FBE] transition-colors duration-350 group-hover:border-[#f2c6b8]/45 group-hover:bg-[#f2c6b8]/12 group-hover:text-[#f7d8ce]">
                190°C · BATCH
              </span>
            </div>

            <div className="mt-4">
              <h3 className="text-base font-semibold tracking-[-0.02em] text-[#F7F4FA] transition-colors duration-300 group-hover:text-[#f7d8ce]">
                Baking from Scratch
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[#A99FBE]">
                Exact gram ratios, fermentation patience, and offline debugging you can actually share.
              </p>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
