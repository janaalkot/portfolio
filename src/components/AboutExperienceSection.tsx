import { motion } from 'framer-motion'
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
        className="mb-12 border-t border-[#e0b1cb]/[0.14] pt-8 sm:mb-16"
      >
        <span className="meta-mono text-[#e0b1cb]">03 / About &amp; Experience</span>
        <h2
          id="about-heading"
          className="mt-3 max-w-3xl text-3xl font-bold tracking-[-0.03em] text-[#F7F4FA] sm:text-4xl"
        >
          {PROFILE.aboutLead}
        </h2>
      </motion.div>

      {/* Asymmetric Split: Left Editorial Bio + Subtle Crop / Right Chronological Timeline */}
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
              className="text-sm leading-[1.78] text-[#A99FBE] sm:text-[15px]"
            >
              {paragraph}
            </p>
          ))}

          {/* Subtle Editorial Detail Card with Cropped Portrait */}
          <div className="mt-8 flex items-center gap-4 rounded-2xl border border-[#e0b1cb]/[0.16] bg-[#231942] p-4">
            <div className="group portrait-studio-surface relative h-20 w-16 shrink-0 overflow-hidden rounded-xl border border-[#e0b1cb]/20">
              <EditorialImage
                src={PROFILE.portraitSrc}
                alt={`${PROFILE.name} editorial portrait crop`}
                loading="lazy"
                className="h-full w-full scale-110 object-cover object-top pt-1 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.15]"
              />
              <div
                aria-hidden="true"
                className="portrait-harmony-veil pointer-events-none absolute inset-0 transition-opacity duration-500 group-hover:opacity-0"
              />
            </div>

            <div className="min-w-0">
              <div className="meta-mono text-[#e0b1cb]">Engineering Ethos</div>
              <p className="mt-1 text-sm font-medium text-[#F7F4FA]">
                Clean domain boundaries underneath; quiet, unmistakable clarity on the surface.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Right Column — Chronological Timeline with Hairline Dividers (7 cols) */}
        <div className="lg:col-span-7">
          <div className="divide-y divide-[#e0b1cb]/[0.14] border-y border-[#e0b1cb]/[0.14]">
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
    </section>
  )
}
