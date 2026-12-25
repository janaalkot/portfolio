import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion'
import { ArrowDownRight, ArrowUpRight } from 'lucide-react'
import { useEffect, useRef, useState, type MouseEvent } from 'react'
import { PROFILE } from '../data/projects'
import { EDITORIAL_EASE, maskedLineVariants } from '../lib/motion'
import { EditorialImage } from './EditorialImage'
import { Magnetic } from './Magnetic'

function formatCairoTime(): string {
  try {
    return new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Africa/Cairo',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    }).format(new Date())
  } catch {
    return '12:00:00'
  }
}

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion()
  const sectionRef = useRef<HTMLElement>(null)
  const cardRef = useRef<HTMLDivElement>(null)
  const [cairoTime, setCairoTime] = useState<string>(() => formatCairoTime())

  useEffect(() => {
    const interval = window.setInterval(() => {
      setCairoTime(formatCairoTime())
    }, 1000)
    return () => window.clearInterval(interval)
  }, [])

  // Scroll-linked horizontal parallax for kinetic Syne display lines
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })

  const lineOneX = useTransform(scrollYProgress, [0, 1], [0, prefersReducedMotion ? 0 : -44])
  const lineTwoX = useTransform(scrollYProgress, [0, 1], [0, prefersReducedMotion ? 0 : 48])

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
      className="relative mx-auto max-w-6xl px-4 pt-24 pb-16 sm:px-6 sm:pt-28 sm:pb-24"
    >
      {/* Top Masthead Rail with Live Cairo Clock & 4-Bar Animated Soundwave */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: EDITORIAL_EASE }}
        className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-[#e0b1cb]/[0.16] pb-3.5 sm:mb-8"
      >
        <div className="flex items-center gap-3">
          <span className="meta-mono text-[#e0b1cb]">00 / Carbon Edition</span>
          <span className="h-3 w-px bg-[#e0b1cb]/25" aria-hidden="true" />
          <span className="meta-mono text-[#A99FBE]">{PROFILE.title}</span>
        </div>

        <div className="flex items-center gap-3">
          <span id="hero-live-clock" className="meta-mono tabular-nums text-[#F7F4FA]">
            CAIRO, EG — {cairoTime}
          </span>
          {/* Subtle Animated 4-Bar CSS Soundwave Indicator */}
          <span
            aria-hidden="true"
            title="Signal active"
            className="inline-flex h-3.5 items-end gap-[2.5px] rounded-sm px-1"
          >
            <span
              className="soundwave-bar h-full w-[2px] rounded-full bg-[#e0b1cb]"
              style={{ animationDelay: '0ms' }}
            />
            <span
              className="soundwave-bar h-full w-[2px] rounded-full bg-[#e0b1cb]"
              style={{ animationDelay: '220ms' }}
            />
            <span
              className="soundwave-bar h-full w-[2px] rounded-full bg-[#e0b1cb]"
              style={{ animationDelay: '430ms' }}
            />
            <span
              className="soundwave-bar h-full w-[2px] rounded-full bg-[#e0b1cb]"
              style={{ animationDelay: '140ms' }}
            />
          </span>
        </div>
      </motion.div>

      {/* Kinetic Display Masthead — Syne Extra-Bold clamp(3.2rem, 9vw, 8.5rem) */}
      <div className="relative z-20 mb-8 select-none sm:mb-10">
        <h1
          style={{ fontSize: 'clamp(3.2rem, 9vw, 8.5rem)' }}
          className="font-syne leading-[0.91] font-extrabold tracking-[-0.04em] text-[#F7F4FA]"
        >
          <motion.span style={{ x: lineOneX }} className="block overflow-hidden pb-1.5">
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
            className="block overflow-hidden pb-2 lg:pl-6"
          >
            <motion.span
              custom={1}
              variants={maskedLineVariants}
              initial={prefersReducedMotion ? 'visible' : 'hidden'}
              animate="visible"
              className="block"
            >
              &amp; Craft<span className="text-[#e0b1cb]">.</span>
            </motion.span>
          </motion.span>
        </h1>
      </div>

      {/* Lower Asymmetric Editorial Split: Positioning & Magnetic CTAs (Left) + 3D Pop-Out Portrait (Right) */}
      <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-10">
        {/* Left Column — Authentic Voice, CTAs & Technical Specs (7 cols) */}
        <div className="flex flex-col justify-between lg:col-span-7 lg:pr-6">
          <div>
            {/* Availability Pill */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.28, ease: EDITORIAL_EASE }}
              className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-[#e0b1cb]/22 bg-[#231942]/90 px-3.5 py-1.5"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#e0b1cb] opacity-65" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#e0b1cb]" />
              </span>
              <span className="font-mono text-[11px] tracking-[0.1em] text-[#F7F4FA] uppercase">
                {PROFILE.availability}
              </span>
            </motion.div>

            {/* Authentic, Confident Positioning Copy */}
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.72, delay: 0.36, ease: EDITORIAL_EASE }}
              className="max-w-xl text-base leading-[1.76] text-[#A99FBE] sm:text-[1.1rem]"
            >
              I&apos;m <strong className="font-semibold text-[#F7F4FA]">{PROFILE.name}</strong>, a{' '}
              <span className="text-[#F7F4FA]">{PROFILE.title}</span> in Cairo. {PROFILE.shortBio}
            </motion.p>

            {/* Magnetic Primary CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.72, delay: 0.46, ease: EDITORIAL_EASE }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <Magnetic strength={0.22}>
                <a
                  id="hero-view-work-cta"
                  data-cursor="VIEW"
                  href="#work"
                  className="group inline-flex items-center gap-2.5 rounded-full bg-[#e0b1cb] px-6 py-3.5 text-sm font-semibold tracking-[-0.01em] text-[#110D1D] transition-colors duration-250 hover:bg-[#edd2e2]"
                >
                  <span>View Work</span>
                  <ArrowDownRight className="h-4 w-4 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
                </a>
              </Magnetic>

              <Magnetic strength={0.2}>
                <a
                  id="hero-contact-cta"
                  data-cursor="OPEN"
                  href="#contact"
                  className="group inline-flex items-center gap-2.5 rounded-full border border-[#e0b1cb]/25 bg-[#231942] px-6 py-3.5 text-sm font-medium tracking-[-0.01em] text-[#F7F4FA] transition-colors duration-250 hover:border-[#e0b1cb]/60 hover:bg-[#2b1f50]"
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
            className="mt-12 grid grid-cols-2 gap-6 border-t border-[#e0b1cb]/[0.16] pt-6 sm:grid-cols-3"
          >
            <div>
              <dt className="meta-mono text-[#e0b1cb]">01 / Backends</dt>
              <dd className="mt-1.5 text-sm font-medium text-[#F7F4FA]">
                .NET · Spring Cloud
              </dd>
            </div>
            <div>
              <dt className="meta-mono text-[#e0b1cb]">02 / Applied AI</dt>
              <dd className="mt-1.5 text-sm font-medium text-[#F7F4FA]">
                Grounded RAG &amp; Agents
              </dd>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <dt className="meta-mono text-[#e0b1cb]">03 / Craft</dt>
              <dd className="mt-1.5 text-sm font-medium text-[#F7F4FA]">
                Motion &amp; Product Eye
              </dd>
            </div>
          </motion.dl>
        </div>

        {/* Right Column — 3D Mouse-Tilt Pop-Out Editorial Portrait Card + Rotating Sticker (5 cols) */}
        <div className="lg:col-span-5 lg:-mt-28">
          <div
            className="relative mx-auto max-w-sm lg:max-w-[390px]"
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
              transition={{ duration: 1.02, delay: 0.16, ease: EDITORIAL_EASE }}
              style={{
                rotateX: prefersReducedMotion ? 0 : rotateX,
                rotateY: prefersReducedMotion ? 0 : rotateY,
                transformStyle: 'preserve-3d',
              }}
              className="group relative aspect-[4/4.75] w-full pt-8 sm:pt-10"
            >
              {/* Sleek #231942 Editorial Card Frame (starts at top-8/top-10 so transparent PNG subject pops out above top border) */}
              <div className="portrait-studio-surface absolute inset-x-0 top-8 bottom-0 overflow-hidden rounded-2xl border border-[#e0b1cb]/25 shadow-[0_28px_70px_rgba(6,4,13,0.72)] transition-colors duration-500 group-hover:border-[#e0b1cb]/45 sm:top-10">
                {/* Architectural Frame Metadata inside card */}
                <div className="pointer-events-none absolute inset-x-4 top-3.5 z-10 flex items-center justify-between">
                  <span className="meta-mono text-[#F7F4FA]/70">FIG. 01</span>
                  <span className="meta-mono text-[#A99FBE]/80">CAIRO · STUDIO</span>
                </div>

                {/* Hairline Corner Registration Ticks */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-3.5 left-3.5 z-20 h-3 w-3 border-b border-l border-[#e0b1cb]/40"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-3.5 bottom-3.5 z-20 h-3 w-3 border-r border-b border-[#e0b1cb]/40"
                />
              </div>

              {/* Pop-Out Transparent Portrait Subject Layer */}
              <div className="pointer-events-none relative z-20 -mt-8 h-[calc(100%+2rem)] w-full overflow-hidden rounded-b-2xl sm:-mt-10 sm:h-[calc(100%+2.5rem)]">
                <EditorialImage
                  src={PROFILE.portraitSrc}
                  alt={`${PROFILE.name} — ${PROFILE.title}`}
                  loading="eager"
                  decoding="async"
                  className="h-full w-full origin-bottom object-cover object-top saturate-[0.82] contrast-[1.03] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.028] group-hover:saturate-100 group-hover:contrast-100"
                />

                {/* Subtle #231942/15 color-blend harmony veil within card zone that clears on hover */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-8 bottom-0 bg-[#231942]/15 mix-blend-color opacity-100 transition-opacity duration-500 group-hover:opacity-0 sm:top-10"
                />

                {/* Soft bottom linear fade so portrait grounds seamlessly into the #231942/#110D1D surface */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#110D1D]/85 via-[#231942]/30 to-transparent transition-opacity duration-500 group-hover:opacity-60"
                />
              </div>
            </motion.div>

            {/* Rotating Circular #e0b1cb Sticker Badge ("SOFTWARE • AI • PRODUCT •") */}
            <motion.div
              initial={{ opacity: 0, scale: 0.75 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.55, ease: EDITORIAL_EASE }}
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-5 -left-3 z-30 flex h-24 w-24 items-center justify-center rounded-full border-2 border-[#110D1D] bg-[#e0b1cb] text-[#110D1D] shadow-[0_14px_36px_rgba(7,5,15,0.68)] sm:-left-6 sm:h-28 sm:w-28"
            >
              <svg
                viewBox="0 0 120 120"
                className="animate-sticker-spin h-full w-full p-1.5"
              >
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
                    SOFTWARE • AI • PRODUCT •{'\u00A0'}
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
    </section>
  )
}
