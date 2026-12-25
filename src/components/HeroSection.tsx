import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion'
import { ArrowDownRight, ArrowUpRight, Command } from 'lucide-react'
import { useRef, type MouseEvent } from 'react'
import { PROFILE, TRACK_LENSES, type TrackLensId } from '../data/projects'
import { EDITORIAL_EASE, maskedLineVariants } from '../lib/motion'
import { EditorialImage } from './EditorialImage'
import { Magnetic } from './Magnetic'

interface HeroSectionProps {
  activeTrack: TrackLensId
  onOpenKB: () => void
}

export function HeroSection({ activeTrack, onOpenKB }: HeroSectionProps) {
  const lens = TRACK_LENSES[activeTrack]
  const prefersReducedMotion = useReducedMotion()
  const sectionRef = useRef<HTMLElement>(null)
  const cardRef = useRef<HTMLDivElement>(null)

  // Scroll-linked horizontal parallax for kinetic Syne display lines
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })

  const lineOneX = useTransform(scrollYProgress, [0, 1], [0, prefersReducedMotion ? 0 : -36])
  const lineTwoX = useTransform(scrollYProgress, [0, 1], [0, prefersReducedMotion ? 0 : 40])

  // 3D mouse-tilt springs for the editorial portrait card
  const rawRotateX = useMotionValue(0)
  const rawRotateY = useMotionValue(0)
  const rotateX = useSpring(rawRotateX, { stiffness: 220, damping: 24, mass: 0.5 })
  const rotateY = useSpring(rawRotateY, { stiffness: 220, damping: 24, mass: 0.5 })

  const handleCardMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    const normX = (event.clientX - rect.left) / rect.width - 0.5
    const normY = (event.clientY - rect.top) / rect.height - 0.5
    rawRotateY.set(normX * 13)
    rawRotateX.set(-normY * 11)
  }

  const handleCardMouseLeave = () => {
    rawRotateX.set(0)
    rawRotateY.set(0)
  }

  return (
    <section
      ref={sectionRef}
      id="top"
      aria-label="Introduction"
      className="relative hairline-b px-4 pt-10 pb-14 sm:px-8 sm:pt-14 sm:pb-20 lg:px-12"
    >
      <div className="mx-auto max-w-5xl">
        {/* Top Telemetry Masthead */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: EDITORIAL_EASE }}
          className="mb-6 flex flex-wrap items-center justify-between gap-3 hairline-b pb-3.5 sm:mb-8"
        >
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="meta-mono" style={{ color: 'var(--accent-active)' }}>
              {lens.fullLabel}
            </span>
            <span
              className="h-3 w-px"
              style={{ backgroundColor: 'var(--border-strong)' }}
              aria-hidden="true"
            />
            <span className="meta-mono" style={{ color: 'var(--text-muted)' }}>
              {PROFILE.coordinates} · {PROFILE.location}
            </span>
          </div>

          <div className="inline-flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span
                className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-65"
                style={{ backgroundColor: 'var(--accent-active)' }}
              />
              <span
                className="relative inline-flex h-2 w-2 rounded-full"
                style={{ backgroundColor: 'var(--accent-active)' }}
              />
            </span>
            <span className="meta-mono" style={{ color: 'var(--text-primary)' }}>
              {lens.statusBadge}
            </span>
          </div>
        </motion.div>

        {/* Kinetic Display Masthead — Syne Extra-Bold */}
        <div className="relative z-20 mb-8 select-none sm:mb-10">
          <h1
            style={{ fontSize: 'clamp(2.85rem, 7.6vw, 6.9rem)' }}
            className="font-syne leading-[0.92] font-extrabold tracking-[-0.04em]"
          >
            <motion.span style={{ x: lineOneX }} className="block overflow-hidden pb-1">
              <motion.span
                custom={0}
                variants={maskedLineVariants}
                initial={prefersReducedMotion ? 'visible' : 'hidden'}
                animate="visible"
                className="block"
              >
                Code, <span style={{ color: 'var(--accent-active)' }}>AI</span>
              </motion.span>
            </motion.span>

            <motion.span
              style={{ x: lineTwoX }}
              className="block overflow-hidden pb-2 lg:pl-5"
            >
              <motion.span
                custom={1}
                variants={maskedLineVariants}
                initial={prefersReducedMotion ? 'visible' : 'hidden'}
                animate="visible"
                className="block"
              >
                &amp; Motion<span style={{ color: 'var(--accent-active)' }}>.</span>
              </motion.span>
            </motion.span>
          </h1>
        </div>

        {/* Lower Asymmetric Editorial Split: Two-Tone Statement & CTAs (Left) + 3D Pop-Out Portrait (Right) */}
        <div className="grid grid-cols-1 items-start gap-12 xl:grid-cols-12 xl:gap-10">
          {/* Left Column (7 cols) */}
          <div className="flex flex-col justify-between xl:col-span-7 xl:pr-4">
            <div>
              {/* Swiss Two-Tone Editorial Positioning Statement (brandon.wtf inspired) */}
              <motion.p
                key={activeTrack}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
                className="text-xl leading-[1.34] font-semibold tracking-[-0.025em] sm:text-2xl"
              >
                <span style={{ color: 'var(--text-muted)' }}>{lens.editorialMuted}</span>
                <span style={{ color: 'var(--text-primary)' }}>{lens.editorialHighlight}</span>
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.68, delay: 0.25, ease: EDITORIAL_EASE }}
                className="mt-5 max-w-xl text-sm leading-[1.78] sm:text-[15.5px]"
                style={{ color: 'var(--text-muted)' }}
              >
                I&apos;m <strong className="font-semibold" style={{ color: 'var(--text-primary)' }}>{PROFILE.name}</strong>
                —final-year CS &amp; AI student at Helwan University, former SWE Intern at{' '}
                <span style={{ color: 'var(--text-primary)' }}>INTRO Technology</span>, and VP at{' '}
                <span style={{ color: 'var(--text-primary)' }}>180Daraga</span>. {PROFILE.shortBio}
              </motion.p>

              {/* Magnetic Primary CTA Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.68, delay: 0.34, ease: EDITORIAL_EASE }}
                className="mt-7 flex flex-wrap items-center gap-3"
              >
                <Magnetic strength={0.2}>
                  <a
                    id="hero-view-work-cta"
                    data-cursor="SCRUB"
                    href="#timeline"
                    className="group inline-flex items-center gap-2 rounded-full px-5 py-3 text-xs font-semibold tracking-wide uppercase transition-opacity hover:opacity-90 sm:text-[13px]"
                    style={{ backgroundColor: 'var(--accent-active)', color: '#110D1D' }}
                  >
                    <span>Scrub Timeline</span>
                    <ArrowDownRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
                  </a>
                </Magnetic>

                <Magnetic strength={0.18}>
                  <button
                    id="hero-kb-cta"
                    type="button"
                    data-cursor="QUERY"
                    onClick={onOpenKB}
                    className="group inline-flex cursor-pointer items-center gap-2 rounded-full hairline-border px-5 py-3 font-mono text-xs font-medium tracking-wider uppercase transition-colors"
                    style={{ backgroundColor: 'var(--bg-surface)', color: 'var(--text-primary)' }}
                  >
                    <Command className="h-3.5 w-3.5" style={{ color: 'var(--accent-active)' }} />
                    <span>Ask My KB</span>
                    <span
                      className="rounded px-1.5 py-0.5 text-[10px]"
                      style={{ backgroundColor: 'var(--bg-canvas)', color: 'var(--text-muted)' }}
                    >
                      ⌘K
                    </span>
                  </button>
                </Magnetic>

                <Magnetic strength={0.18}>
                  <a
                    id="hero-contact-cta"
                    data-cursor="OPEN"
                    href="#contact"
                    className="group inline-flex items-center gap-2 rounded-full hairline-border px-5 py-3 text-xs font-medium tracking-wide transition-colors sm:text-[13px]"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    <span>Get in Touch</span>
                    <ArrowUpRight
                      className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      style={{ color: 'var(--accent-active)' }}
                    />
                  </a>
                </Magnetic>
              </motion.div>
            </div>

            {/* Swiss Technical Specification Rail */}
            <motion.dl
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.68, delay: 0.44, ease: EDITORIAL_EASE }}
              className="mt-10 grid grid-cols-3 gap-4 hairline-t pt-5"
            >
              <div>
                <dt className="meta-mono" style={{ color: 'var(--track-ai)' }}>
                  01 / AI &amp; RAG
                </dt>
                <dd className="mt-1 text-xs font-medium sm:text-sm">
                  LangChain · PyTorch
                </dd>
              </div>
              <div>
                <dt className="meta-mono" style={{ color: 'var(--track-swe)' }}>
                  02 / Backends
                </dt>
                <dd className="mt-1 text-xs font-medium sm:text-sm">
                  .NET 10 · Spring Cloud
                </dd>
              </div>
              <div>
                <dt className="meta-mono" style={{ color: 'var(--track-motion)' }}>
                  03 / Motion
                </dt>
                <dd className="mt-1 text-xs font-medium sm:text-sm">
                  Premiere · FL Studio
                </dd>
              </div>
            </motion.dl>
          </div>

          {/* Right Column — 3D Mouse-Tilt Pop-Out Editorial Portrait Card + Rotating Sticker (5 cols) */}
          <div className="xl:col-span-5 xl:-mt-20">
            <div
              className="relative mx-auto max-w-xs sm:max-w-[340px]"
              style={{ perspective: '1100px' }}
            >
              <motion.div
                ref={cardRef}
                onMouseMove={handleCardMouseMove}
                onMouseLeave={handleCardMouseLeave}
                initial={
                  prefersReducedMotion
                    ? { opacity: 1 }
                    : { clipPath: 'inset(100% 0% 0% 0%)', opacity: 0.35 }
                }
                animate={
                  prefersReducedMotion
                    ? { opacity: 1 }
                    : { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }
                }
                transition={{ duration: 0.96, delay: 0.14, ease: EDITORIAL_EASE }}
                style={{
                  rotateX: prefersReducedMotion ? 0 : rotateX,
                  rotateY: prefersReducedMotion ? 0 : rotateY,
                  transformStyle: 'preserve-3d',
                }}
                className="group relative aspect-[4/4.75] w-full pt-8 sm:pt-10"
              >
                <div className="portrait-studio-surface absolute inset-x-0 top-8 bottom-0 overflow-hidden rounded-2xl border border-[#e0b1cb]/25 shadow-[0_28px_70px_rgba(6,4,13,0.62)] transition-colors duration-500 group-hover:border-[#e0b1cb]/45 sm:top-10">
                  <div className="pointer-events-none absolute inset-x-4 top-3.5 z-10 flex items-center justify-between">
                    <span className="meta-mono text-[#F7F4FA]/70">FIG. 01</span>
                    <span className="meta-mono text-[#A99FBE]/80">DIRECTOR&apos;S CUT</span>
                  </div>

                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-3.5 left-3.5 z-20 h-3 w-3 border-b border-l border-[#e0b1cb]/40"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute right-3.5 bottom-3.5 z-20 h-3 w-3 border-r border-b border-[#e0b1cb]/40"
                  />
                </div>

                <div className="pointer-events-none relative z-20 -mt-8 h-[calc(100%+2rem)] w-full overflow-hidden rounded-b-2xl sm:-mt-10 sm:h-[calc(100%+2.5rem)]">
                  <EditorialImage
                    src={PROFILE.portraitSrc}
                    alt={`${PROFILE.name} — ${PROFILE.title}`}
                    loading="eager"
                    decoding="async"
                    className="h-full w-full origin-bottom object-cover object-top saturate-[0.84] contrast-[1.03] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.028] group-hover:saturate-100 group-hover:contrast-100"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-8 bottom-0 bg-[#231942]/15 mix-blend-color opacity-100 transition-opacity duration-500 group-hover:opacity-0 sm:top-10"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#110D1D]/85 via-[#231942]/30 to-transparent transition-opacity duration-500 group-hover:opacity-60"
                  />
                </div>
              </motion.div>

              {/* Rotating Circular Sticker Badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.75 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.7, delay: 0.5, ease: EDITORIAL_EASE }}
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-4 -left-3 z-30 flex h-24 w-24 items-center justify-center rounded-full border-2 border-[#110D1D] text-[#110D1D] shadow-[0_14px_36px_rgba(7,5,15,0.58)] sm:-left-5 sm:h-26 sm:w-26"
                style={{ backgroundColor: 'var(--accent-active)' }}
              >
                <svg viewBox="0 0 120 120" className="animate-sticker-spin h-full w-full p-1.5">
                  <defs>
                    <path
                      id="heroStickerCirclePath"
                      d="M 60, 60 m -42, 0 a 42,42 0 1,1 84,0 a 42,42 0 1,1 -84,0"
                    />
                  </defs>
                  <text
                    fill="#110D1D"
                    fontSize="10.2"
                    fontWeight="700"
                    fontFamily="JetBrains Mono, monospace"
                    textLength="256"
                    lengthAdjust="spacing"
                  >
                    <textPath href="#heroStickerCirclePath" startOffset="0%">
                      SOFTWARE • AI • MOTION •{'\u00A0'}
                    </textPath>
                  </text>
                </svg>
                <span className="font-syne absolute text-base font-extrabold text-[#110D1D]">
                  ✦
                </span>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
