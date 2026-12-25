import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion'
import { ArrowDownRight, ArrowUpRight, Command, FileText } from 'lucide-react'
import { useEffect, useRef, useState, type MouseEvent } from 'react'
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
  const [isFinePointer, setIsFinePointer] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)
  const cardRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)')
    const sync = () => setIsFinePointer(mq.matches)
    sync()
    mq.addEventListener('change', sync)
    return () => mq.removeEventListener('change', sync)
  }, [])

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })

  const lineOneX = useTransform(scrollYProgress, [0, 1], [0, prefersReducedMotion ? 0 : -28])
  const lineTwoX = useTransform(scrollYProgress, [0, 1], [0, prefersReducedMotion ? 0 : 32])

  // 3D mouse-tilt springs for the portrait card (desktop fine pointers only)
  const rawRotateX = useMotionValue(0)
  const rawRotateY = useMotionValue(0)
  const rotateX = useSpring(rawRotateX, { stiffness: 220, damping: 24, mass: 0.5 })
  const rotateY = useSpring(rawRotateY, { stiffness: 220, damping: 24, mass: 0.5 })

  const handleCardMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !isFinePointer || !cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    const normX = (event.clientX - rect.left) / rect.width - 0.5
    const normY = (event.clientY - rect.top) / rect.height - 0.5
    rawRotateY.set(normX * 12)
    rawRotateX.set(-normY * 10)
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
      className="relative border-b border-[#e0b1cb]/16 px-4 pt-8 pb-14 sm:px-8 sm:pt-12 sm:pb-20 lg:px-12"
    >
      <div className="mx-auto max-w-5xl">
        {/* Top Telemetry Strip */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: EDITORIAL_EASE }}
          className="mb-7 flex flex-wrap items-center justify-between gap-3 border-b border-[#e0b1cb]/16 pb-3.5 sm:mb-9"
        >
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="meta-mono text-[#e0b1cb]">{lens.fullLabel}</span>
            <span className="h-3 w-px bg-[#e0b1cb]/25" aria-hidden="true" />
            <span className="meta-mono text-[#A99FBE]">
              {PROFILE.coordinates} · {PROFILE.location}
            </span>
          </div>

          <div className="inline-flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              {!prefersReducedMotion && (
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#e0b1cb] opacity-65 motion-reduce:animate-none" />
              )}
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#e0b1cb]" />
            </span>
            <span className="meta-mono text-[#F7F4FA]">{lens.statusBadge}</span>
          </div>
        </motion.div>

        {/* Balanced Split Grid: Zero negative-margin collisions at 1280px & 1440px */}
        <div className="grid grid-cols-1 items-center gap-12 xl:grid-cols-12 xl:gap-10">
          {/* Left Column: Kinetic Masthead + Direct Positioning Copy + Recruiter CTAs (7 cols) */}
          <div className="flex flex-col justify-between xl:col-span-7">
            <div>
              <div className="mb-7 select-none">
                <h1
                  style={{ fontSize: 'clamp(2.35rem, 4.75vw, 4.9rem)' }}
                  className="font-syne leading-[0.95] font-extrabold tracking-[-0.04em] text-[#F7F4FA]"
                >
                  <motion.span
                    style={{ x: lineOneX }}
                    className="block overflow-hidden pb-1 whitespace-nowrap"
                  >
                    <motion.span
                      custom={0}
                      variants={maskedLineVariants}
                      initial={prefersReducedMotion ? 'visible' : 'hidden'}
                      animate="visible"
                      className="block"
                    >
                      Code, <span className="text-[#e0b1cb]">AI</span>
                    </motion.span>
                  </motion.span>

                  <motion.span
                    style={{ x: lineTwoX }}
                    className="block overflow-hidden pb-1.5 whitespace-nowrap sm:pl-3"
                  >
                    <motion.span
                      custom={1}
                      variants={maskedLineVariants}
                      initial={prefersReducedMotion ? 'visible' : 'hidden'}
                      animate="visible"
                      className="block"
                    >
                      &amp; Motion<span className="text-[#e0b1cb]">.</span>
                    </motion.span>
                  </motion.span>
                </h1>
              </div>

              {/* Two-Tone Direct Positioning Statement */}
              <motion.p
                key={activeTrack}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.42, ease: EDITORIAL_EASE }}
                className="max-w-xl text-lg leading-[1.42] font-semibold tracking-[-0.02em] sm:text-xl"
              >
                <span className="text-[#A99FBE]">{lens.editorialMuted}</span>
                <span className="text-[#F7F4FA]">{lens.editorialHighlight}</span>
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.22, ease: EDITORIAL_EASE }}
                className="mt-4 max-w-xl text-sm leading-[1.72] text-[#A99FBE] sm:text-[15px]"
              >
                I&apos;m <strong className="font-semibold text-[#F7F4FA]">{PROFILE.name}</strong>, a{' '}
                <span className="text-[#F7F4FA]">{PROFILE.title}</span> in Cairo.{' '}
                {PROFILE.shortBio}
              </motion.p>

              {/* Magnetic Primary CTA Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.3, ease: EDITORIAL_EASE }}
                className="mt-6 flex flex-wrap items-center gap-2.5"
              >
                <Magnetic strength={0.2}>
                  <a
                    id="hero-view-work-cta"
                    data-cursor="VIEW"
                    href="#timeline"
                    className="group inline-flex min-h-11 items-center gap-1.5 rounded-full bg-[#e0b1cb] px-4 py-2.5 text-xs font-semibold tracking-wide whitespace-nowrap text-[#110D1D] uppercase transition-colors hover:bg-[#edd2e2]"
                  >
                    <span>Explore Work</span>
                    <ArrowDownRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
                  </a>
                </Magnetic>

                <Magnetic strength={0.18}>
                  <a
                    id="hero-resume-cta"
                    data-cursor="OPEN"
                    href={lens.resumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex min-h-11 items-center gap-1.5 rounded-full border border-[#e0b1cb]/24 bg-[#231942] px-4 py-2.5 font-mono text-[11px] font-medium tracking-wider whitespace-nowrap text-[#F7F4FA] uppercase transition-colors hover:border-[#e0b1cb]/60"
                  >
                    <FileText className="h-3.5 w-3.5 text-[#e0b1cb]" />
                    <span>{lens.resumeLabel}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#e0b1cb] transition-transform duration-250 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </Magnetic>

                <Magnetic strength={0.18}>
                  <button
                    id="hero-kb-cta"
                    type="button"
                    data-cursor="SEARCH"
                    onClick={onOpenKB}
                    className="group inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded-full border border-[#e0b1cb]/18 px-3.5 py-2.5 font-mono text-[11px] font-medium tracking-wider whitespace-nowrap text-[#A99FBE] uppercase transition-colors hover:border-[#e0b1cb]/45 hover:text-[#F7F4FA]"
                  >
                    <Command className="h-3.5 w-3.5 text-[#e0b1cb]" />
                    <span>Q&amp;A</span>
                    <span className="rounded bg-[#231942] px-1.5 py-0.5 text-[10px] text-[#A99FBE]">
                      ⌘K
                    </span>
                  </button>
                </Magnetic>
              </motion.div>

              {/* Compact Direct Recruiter Links (GitHub, LinkedIn, Contact) */}
              <motion.nav
                aria-label="Quick profile links"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.34, ease: EDITORIAL_EASE }}
                className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-1"
              >
                <a
                  id="hero-github-link"
                  data-cursor="OPEN"
                  href={PROFILE.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex min-h-9 items-center gap-1 font-mono text-[11px] tracking-[0.12em] text-[#A99FBE] uppercase transition-colors hover:text-[#F7F4FA]"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#e0b1cb] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
                <a
                  id="hero-linkedin-link"
                  data-cursor="OPEN"
                  href={PROFILE.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex min-h-9 items-center gap-1 font-mono text-[11px] tracking-[0.12em] text-[#A99FBE] uppercase transition-colors hover:text-[#F7F4FA]"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#e0b1cb] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
                <a
                  id="hero-contact-cta"
                  data-cursor="OPEN"
                  href="#contact"
                  className="group inline-flex min-h-9 items-center gap-1 font-mono text-[11px] tracking-[0.12em] text-[#A99FBE] uppercase transition-colors hover:text-[#F7F4FA]"
                >
                  <span>Contact</span>
                  <ArrowDownRight className="h-3.5 w-3.5 text-[#e0b1cb] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
                </a>
              </motion.nav>
            </div>

            {/* 3-Column Discipline Summary Rail */}
            <motion.dl
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.38, ease: EDITORIAL_EASE }}
              className="mt-7 grid grid-cols-3 gap-4 border-t border-[#e0b1cb]/16 pt-5"
            >
              <div>
                <dt className="meta-mono text-[#e0b1cb]">01 / AI &amp; ML</dt>
                <dd className="mt-1 text-xs font-medium text-[#F7F4FA] sm:text-sm">
                  RAG · PyTorch
                </dd>
              </div>
              <div>
                <dt className="meta-mono text-[#e0b1cb]">02 / Backends</dt>
                <dd className="mt-1 text-xs font-medium text-[#F7F4FA] sm:text-sm">
                  .NET 10 · Spring
                </dd>
              </div>
              <div>
                <dt className="meta-mono text-[#e0b1cb]">03 / Motion</dt>
                <dd className="mt-1 text-xs font-medium text-[#F7F4FA] sm:text-sm">
                  Premiere · FL Studio
                </dd>
              </div>
            </motion.dl>
          </div>

          {/* Right Column: 3D Pop-Out Portrait Card + Non-Overlapping Bottom-Right Rotating Badge (5 cols) */}
          <div className="xl:col-span-5">
            <div
              className="relative mx-auto max-w-[300px] sm:max-w-[336px] pb-3 pr-2"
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
                transition={{ duration: 0.92, delay: 0.14, ease: EDITORIAL_EASE }}
                style={{
                  rotateX: prefersReducedMotion || !isFinePointer ? 0 : rotateX,
                  rotateY: prefersReducedMotion || !isFinePointer ? 0 : rotateY,
                  transformStyle: 'preserve-3d',
                }}
                className="group relative aspect-[4/4.75] w-full pt-8 sm:pt-9"
              >
                <div className="portrait-studio-surface absolute inset-x-0 top-8 bottom-0 overflow-hidden rounded-2xl border border-[#e0b1cb]/24 shadow-[0_26px_64px_rgba(6,4,13,0.65)] transition-colors duration-500 group-hover:border-[#e0b1cb]/48 sm:top-9">
                  <div className="pointer-events-none absolute inset-x-4 top-3.5 z-10 flex items-center justify-between">
                    <span className="meta-mono text-[#F7F4FA]/70">FIG. 01</span>
                    <span className="meta-mono text-[#A99FBE]/80">CAIRO · EET</span>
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

                <div className="pointer-events-none relative z-20 -mt-8 h-[calc(100%+2rem)] w-full overflow-hidden rounded-b-2xl sm:-mt-9 sm:h-[calc(100%+2.25rem)]">
                  <EditorialImage
                    src={PROFILE.portraitSrc}
                    alt={`${PROFILE.name}, ${PROFILE.title}`}
                    loading="eager"
                    decoding="async"
                    className="h-full w-full origin-bottom object-cover object-top saturate-[0.84] contrast-[1.03] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.026] group-hover:saturate-100 group-hover:contrast-100"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-8 bottom-0 bg-[#231942]/15 mix-blend-color opacity-100 transition-opacity duration-500 group-hover:opacity-0 sm:top-9"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#110D1D]/85 via-[#231942]/30 to-transparent transition-opacity duration-500 group-hover:opacity-60"
                  />
                </div>
              </motion.div>

              {/* Rotating Circular #e0b1cb Badge anchored bottom-right so it never collides with left copy */}
              <motion.div
                initial={{ opacity: 0, scale: 0.75 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.7, delay: 0.45, ease: EDITORIAL_EASE }}
                aria-hidden="true"
                className="pointer-events-none absolute -right-1 -bottom-3 z-30 flex h-22 w-22 items-center justify-center rounded-full border-2 border-[#110D1D] bg-[#e0b1cb] text-[#110D1D] shadow-[0_14px_34px_rgba(7,5,15,0.62)] sm:-right-3 sm:h-24 sm:w-24"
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
                <span className="font-syne absolute text-sm font-extrabold text-[#110D1D]">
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
