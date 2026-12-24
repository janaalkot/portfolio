import { motion, useReducedMotion } from 'framer-motion'
import { ArrowDownRight, ArrowUpRight } from 'lucide-react'
import { PROFILE } from '../data/projects'
import { EDITORIAL_EASE, maskedLineVariants } from '../lib/motion'
import { EditorialImage } from './EditorialImage'
import { Magnetic } from './Magnetic'

const HEADLINE_LINES = [
  'Software & AI',
  'systems built with',
  'editorial precision.',
] as const

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion()

  return (
    <section
      id="top"
      aria-label="Introduction"
      className="relative mx-auto max-w-6xl px-4 pt-28 pb-20 sm:px-6 sm:pt-36 sm:pb-28"
    >
      {/* Top Swiss Editorial Index Bar */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: EDITORIAL_EASE }}
        className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-[#e0b1cb]/[0.14] pb-4 sm:mb-14"
      >
        <div className="flex items-center gap-3">
          <span className="meta-mono text-[#e0b1cb]">00 / Index</span>
          <span className="h-3 w-px bg-[#e0b1cb]/20" aria-hidden="true" />
          <span className="meta-mono text-[#A99FBE]">{PROFILE.title}</span>
        </div>
        <span className="meta-mono text-[#A99FBE]">{PROFILE.location} · 30.0444° N</span>
      </motion.div>

      {/* Asymmetric Split Grid */}
      <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-10">
        {/* Left Column — Positioning & Primary CTAs (7 cols) */}
        <div className="flex flex-col justify-between lg:col-span-7 lg:pr-4">
          <div>
            {/* Staggered Masked Line-by-Line Headline Reveal */}
            <h1 className="text-[2.5rem] leading-[1.04] font-bold tracking-[-0.035em] text-[#F7F4FA] sm:text-[3.65rem] lg:text-[4.15rem]">
              {HEADLINE_LINES.map((line, index) => (
                <span key={line} className="block overflow-hidden pb-1.5">
                  <motion.span
                    custom={index}
                    variants={maskedLineVariants}
                    initial={prefersReducedMotion ? 'visible' : 'hidden'}
                    animate="visible"
                    className="block"
                  >
                    {index === 2 ? (
                      <>
                        editorial <span className="text-[#e0b1cb]">precision.</span>
                      </>
                    ) : (
                      line
                    )}
                  </motion.span>
                </span>
              ))}
            </h1>

            {/* Concise Positioning Copy */}
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.72, delay: 0.34, ease: EDITORIAL_EASE }}
              className="mt-6 max-w-xl text-base leading-[1.72] text-[#A99FBE] sm:mt-8 sm:text-[1.08rem]"
            >
              I&apos;m <strong className="font-medium text-[#F7F4FA]">{PROFILE.name}</strong> — a{' '}
              <span className="text-[#F7F4FA]">{PROFILE.title}</span>. {PROFILE.shortBio}
            </motion.p>

            {/* Primary CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.72, delay: 0.44, ease: EDITORIAL_EASE }}
              className="mt-9 flex flex-wrap items-center gap-3.5"
            >
              <Magnetic strength={0.16}>
                <a
                  id="hero-view-work-cta"
                  href="#work"
                  className="group inline-flex items-center gap-2.5 rounded-full bg-[#e0b1cb] px-6 py-3.5 text-sm font-semibold tracking-[-0.01em] text-[#161029] transition-colors duration-250 hover:bg-[#ead0df]"
                >
                  <span>View Work</span>
                  <ArrowDownRight className="h-4 w-4 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
                </a>
              </Magnetic>

              <Magnetic strength={0.14}>
                <a
                  id="hero-contact-cta"
                  href="#contact"
                  className="group inline-flex items-center gap-2.5 rounded-full border border-[#e0b1cb]/22 bg-[#231942] px-6 py-3.5 text-sm font-medium tracking-[-0.01em] text-[#F7F4FA] transition-colors duration-250 hover:border-[#e0b1cb]/55 hover:bg-[#2b1f50]"
                >
                  <span>Get in Touch</span>
                  <ArrowUpRight className="h-4 w-4 text-[#e0b1cb] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </Magnetic>
            </motion.div>
          </div>

          {/* Swiss Technical Specification Rail */}
          <motion.dl
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.72, delay: 0.56, ease: EDITORIAL_EASE }}
            className="mt-14 grid grid-cols-2 gap-6 border-t border-[#e0b1cb]/[0.14] pt-6 sm:grid-cols-3"
          >
            <div>
              <dt className="meta-mono text-[#A99FBE]">Architecture</dt>
              <dd className="mt-1.5 text-sm font-medium text-[#F7F4FA]">
                Clean APIs &amp; Microservices
              </dd>
            </div>
            <div>
              <dt className="meta-mono text-[#A99FBE]">Applied AI</dt>
              <dd className="mt-1.5 text-sm font-medium text-[#F7F4FA]">
                RAG, Agents &amp; Vision
              </dd>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <dt className="meta-mono text-[#A99FBE]">Sensibility</dt>
              <dd className="mt-1.5 text-sm font-medium text-[#F7F4FA]">
                Product-Minded UI Craft
              </dd>
            </div>
          </motion.dl>
        </div>

        {/* Right Column — Editorial Portrait Frame + Availability Status Pill (5 cols) */}
        <div className="lg:col-span-5">
          <div className="mx-auto max-w-md lg:max-w-none">
            {/* Clip-Path Reveal Portrait Container */}
            <motion.figure
              initial={
                prefersReducedMotion
                  ? { opacity: 1 }
                  : { clipPath: 'inset(100% 0% 0% 0%)', opacity: 0.4 }
              }
              animate={
                prefersReducedMotion
                  ? { opacity: 1 }
                  : { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }
              }
              transition={{ duration: 1.02, delay: 0.18, ease: EDITORIAL_EASE }}
              className="group portrait-studio-surface relative aspect-[4/4.7] w-full overflow-hidden rounded-2xl border border-[#e0b1cb]/20"
            >
              {/* Subtle Architectural Frame Metadata */}
              <div className="pointer-events-none absolute inset-x-4 top-4 z-20 flex items-center justify-between">
                <span className="meta-mono text-[#F7F4FA]/70">FIG. 01</span>
                <span className="meta-mono text-[#A99FBE]/80">PORTRAIT / STUDIO</span>
              </div>

              {/* Subtle Architectural Hairline Corner Ticks */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-3.5 left-3.5 z-20 h-3 w-3 border-b border-l border-[#e0b1cb]/35"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute right-3.5 bottom-3.5 z-20 h-3 w-3 border-r border-b border-[#e0b1cb]/35"
              />

              {/* Personal Portrait with restrained editorial scale on hover */}
              <EditorialImage
                src={PROFILE.portraitSrc}
                alt={`${PROFILE.name} — ${PROFILE.title}`}
                loading="eager"
                decoding="async"
                className="h-full w-full object-cover object-top pt-6 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.028]"
              />

              {/* Delicate Color-Harmony Overlay that clears on hover */}
              <div
                aria-hidden="true"
                className="portrait-harmony-veil pointer-events-none absolute inset-0 z-10 opacity-100 transition-opacity duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:opacity-0"
              />

              {/* Subtle bottom vignette for seamless grounding */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-24 bg-gradient-to-t from-[#161029]/75 via-[#161029]/20 to-transparent transition-opacity duration-500 group-hover:opacity-60"
              />
            </motion.figure>

            {/* Availability Status Pill */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.68, delay: 0.52, ease: EDITORIAL_EASE }}
              className="mt-3.5 flex items-center justify-between rounded-xl border border-[#e0b1cb]/[0.16] bg-[#231942] px-4 py-3"
            >
              <div className="flex items-center gap-2.5">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#e0b1cb] opacity-65" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[#e0b1cb]" />
                </span>
                <span className="text-[13px] font-medium text-[#F7F4FA]">
                  {PROFILE.availability}
                </span>
              </div>
              <span className="meta-mono text-[#A99FBE]">SWE · AI</span>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
