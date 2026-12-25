import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { PROFILE } from '../data/projects'
import { EDITORIAL_EASE, SCROLL_VIEWPORT } from '../lib/motion'
import { Magnetic } from './Magnetic'

interface ContactFooterProps {
  includeBehance?: boolean
}

const CURRENT_YEAR = new Date().getFullYear()

type ToastKind =
  | { id: number; type: 'email'; text: string }
  | { id: number; type: 'turtle'; text: string }

export function ContactFooter({ includeBehance = false }: ContactFooterProps) {
  const [copied, setCopied] = useState(false)
  const [turtleBounceKey, setTurtleBounceKey] = useState(0)
  const [activeToast, setActiveToast] = useState<ToastKind | null>(null)
  const copyTimerRef = useRef<number | null>(null)
  const toastTimerRef = useRef<number | null>(null)

  const showToast = useCallback((nextToast: ToastKind, durationMs = 3000) => {
    setActiveToast(nextToast)
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current)
    }
    toastTimerRef.current = window.setTimeout(() => {
      setActiveToast(null)
    }, durationMs)
  }, [])

  const handleCopyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email)
    } catch {
      const textarea = document.createElement('textarea')
      textarea.value = PROFILE.email
      textarea.style.position = 'fixed'
      textarea.style.opacity = '0'
      document.body.appendChild(textarea)
      textarea.select()
      document.execCommand('copy')
      document.body.removeChild(textarea)
    }

    setCopied(true)
    if (copyTimerRef.current) {
      window.clearTimeout(copyTimerRef.current)
    }
    copyTimerRef.current = window.setTimeout(() => {
      setCopied(false)
    }, 2800)

    showToast({
      id: Date.now(),
      type: 'email',
      text: `Copied ${PROFILE.email}`,
    })
  }, [showToast])

  const handleTurtleClick = useCallback(() => {
    setTurtleBounceKey((prev) => prev + 1)
    showToast(
      {
        id: Date.now(),
        type: 'turtle',
        text: 'Donatello approves this portfolio 🐢',
      },
      3400,
    )
  }, [showToast])

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current)
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current)
    }
  }, [])

  const socialLinks = [
    { label: 'GitHub', href: PROFILE.socials.github },
    { label: 'LinkedIn', href: PROFILE.socials.linkedin },
    ...(includeBehance ? [{ label: 'Behance', href: PROFILE.socials.behance }] : []),
    { label: 'Email', href: `mailto:${PROFILE.email}` },
  ]

  return (
    <footer
      id="contact"
      aria-labelledby="contact-heading"
      className="relative mx-auto max-w-6xl px-4 pt-20 pb-12 sm:px-6 sm:pt-28 sm:pb-16"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={SCROLL_VIEWPORT}
        transition={{ duration: 0.75, ease: EDITORIAL_EASE }}
        className="overflow-hidden rounded-3xl border border-[#e0b1cb]/[0.18] bg-[#231942] p-7 sm:p-11 lg:p-14"
      >
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#e0b1cb]/[0.16] pb-5">
          <span className="meta-mono text-[#e0b1cb]">04 / Contact</span>
          <span className="meta-mono text-[#A99FBE]">{PROFILE.availability}</span>
        </div>

        {/* Edge-to-Edge Oversized "LET'S TALK" Heading with Smooth #e0b1cb Hover Fill */}
        <div className="mt-8 sm:mt-10">
          <button
            id="footer-lets-talk-cta"
            type="button"
            data-cursor="COPY"
            onClick={handleCopyEmail}
            aria-label={`Let's talk — click to copy ${PROFILE.email}`}
            className="lets-talk-trigger group block w-full cursor-pointer text-left"
          >
            <h2
              id="contact-heading"
              style={{ fontSize: 'clamp(3.15rem, 11.2vw, 8.9rem)' }}
              className="lets-talk-heading font-syne leading-[0.9] font-extrabold tracking-[-0.045em] uppercase select-none"
            >
              LET&apos;S TALK.
            </h2>
          </button>

          <p className="mt-5 max-w-xl text-sm leading-[1.76] text-[#A99FBE] sm:text-base">
            Hiring a Software or AI Engineer? Building something that needs a sturdy backend and a
            good-looking front? Click the heading to copy my email. I reply fast.
          </p>
        </div>

        {/* Magnetic One-Click Copy-Email Button + Direct Mail CTA */}
        <div className="mt-8 flex flex-wrap items-center gap-3.5 sm:mt-10">
          <Magnetic strength={0.2}>
            <button
              id="contact-copy-email-btn"
              type="button"
              data-cursor="COPY"
              onClick={handleCopyEmail}
              className="group inline-flex cursor-pointer items-center gap-3 rounded-full bg-[#e0b1cb] px-6 py-3.5 text-sm font-semibold tracking-[-0.01em] text-[#110D1D] transition-colors duration-250 hover:bg-[#edd2e2]"
            >
              {copied ? (
                <Check className="h-4 w-4 shrink-0 text-[#110D1D]" />
              ) : (
                <Copy className="h-4 w-4 shrink-0 text-[#110D1D]" />
              )}
              <span className="font-mono text-xs tracking-wide sm:text-[13px]">
                {PROFILE.email}
              </span>
            </button>
          </Magnetic>

          <Magnetic strength={0.18}>
            <a
              id="contact-send-email-link"
              data-cursor="OPEN"
              href={`mailto:${PROFILE.email}`}
              className="group inline-flex items-center gap-2 rounded-full border border-[#e0b1cb]/26 bg-[#110D1D]/80 px-5 py-3.5 text-sm font-medium text-[#F7F4FA] transition-colors duration-250 hover:border-[#e0b1cb]/60 hover:bg-[#110D1D]"
            >
              <Mail className="h-4 w-4 text-[#e0b1cb]" />
              <span>Open Mail App</span>
              <ArrowUpRight className="h-4 w-4 text-[#e0b1cb] transition-transform duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </Magnetic>
        </div>

        {/* Magnetic Social Pills & Colophon with Hidden Turtle Easter Egg */}
        <div className="mt-12 flex flex-col justify-between gap-6 border-t border-[#e0b1cb]/[0.16] pt-7 sm:flex-row sm:items-center">
          <ul aria-label="Social profiles" className="flex flex-wrap items-center gap-3">
            {socialLinks.map((social) => (
              <li key={social.label}>
                <Magnetic strength={0.22}>
                  <a
                    id={`footer-social-${social.label.toLowerCase()}`}
                    data-cursor="OPEN"
                    href={social.href}
                    target={social.href.startsWith('mailto:') ? undefined : '_blank'}
                    rel={social.href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                    className="group inline-flex items-center gap-1.5 rounded-full border border-[#e0b1cb]/20 bg-[#110D1D]/70 px-4 py-2 font-mono text-[11px] tracking-[0.12em] text-[#F7F4FA] uppercase transition-colors duration-250 hover:border-[#e0b1cb]/60 hover:bg-[#e0b1cb] hover:text-[#110D1D]"
                  >
                    <span>{social.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#e0b1cb] transition-all duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#110D1D]" />
                  </a>
                </Magnetic>
              </li>
            ))}
          </ul>

          <div className="flex items-center justify-between gap-3 sm:justify-end">
            <p className="font-mono text-[11px] tracking-[0.1em] text-[#A99FBE] uppercase">
              © {CURRENT_YEAR} {PROFILE.name} · Cairo, EG
            </p>

            {/* Hidden Minimalist Turtle Easter Egg in Bottom-Right Corner */}
            <motion.button
              key={turtleBounceKey}
              id="footer-turtle-easter-egg"
              type="button"
              onClick={handleTurtleClick}
              aria-label="Hidden turtle easter egg"
              title="?"
              animate={
                turtleBounceKey > 0
                  ? { y: [0, -9, 0], rotate: [0, -10, 7, 0], scale: [1, 1.18, 1] }
                  : undefined
              }
              transition={{ duration: 0.48, ease: EDITORIAL_EASE }}
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-[#A99FBE]/40 transition-colors duration-250 hover:bg-[#110D1D]/70 hover:text-[#e0b1cb]"
            >
              <MinimalTurtleIcon />
            </motion.button>
          </div>
        </div>
      </motion.div>

      {/* Animated Monospace Toast (Clipboard Confirmation & Donatello Easter Egg) */}
      <AnimatePresence mode="wait">
        {activeToast && (
          <motion.div
            key={activeToast.id}
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.96 }}
            transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
            className="fixed right-5 bottom-5 z-[85] flex items-center gap-3 rounded-full border border-[#e0b1cb]/40 bg-[#231942] px-4 py-2.5 shadow-[0_16px_42px_rgba(6,4,14,0.78)]"
          >
            {activeToast.type === 'email' ? (
              <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#e0b1cb] text-[#110D1D]">
                <Check className="h-3 w-3 stroke-[2.5]" />
              </span>
            ) : (
              <span className="inline-flex h-5 w-5 items-center justify-center rounded-full border border-[#e0b1cb]/45 bg-[#110D1D] text-[11px]">
                💜
              </span>
            )}
            <span
              className={`font-mono text-[11px] tracking-[0.08em] text-[#F7F4FA] ${
                activeToast.type === 'email' ? 'uppercase' : ''
              }`}
            >
              {activeToast.text}
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </footer>
  )
}

function MinimalTurtleIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-4 w-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {/* Dome shell */}
      <path d="M5 15c0-4.2 3.1-7.5 7-7.5s7 3.3 7 7.5H5Z" />
      {/* Shell pattern */}
      <path d="M12 7.5V15M8.5 9.2 10 15M15.5 9.2 14 15" />
      {/* Head */}
      <path d="M19 13.5h2.2a1.3 1.3 0 0 1 0 2.6H19" />
      {/* Tail & legs */}
      <path d="M5 14.5 3.2 15M7.5 15v2.3M16.5 15v2.3" />
    </svg>
  )
}
