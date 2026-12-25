import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { PROFILE } from '../data/projects'
import { playStudioClick, playTurtleChirp } from '../lib/audio'
import { EDITORIAL_EASE, SCROLL_VIEWPORT } from '../lib/motion'
import { DonatelloWalker } from './DonatelloWalker'
import { Magnetic } from './Magnetic'

interface ContactFooterProps {
  includeBehance?: boolean
}

const CURRENT_YEAR = new Date().getFullYear()

type ToastKind =
  | { id: number; type: 'email'; text: string }
  | { id: number; type: 'turtle'; text: string }

export function ContactFooter({ includeBehance = true }: ContactFooterProps) {
  const [copied, setCopied] = useState(false)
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

    playStudioClick(680)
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

  const handleDonatelloPet = useCallback(
    (quote: string) => {
      playTurtleChirp()
      showToast(
        {
          id: Date.now(),
          type: 'turtle',
          text: quote,
        },
        3600,
      )
    },
    [showToast],
  )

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
    { label: 'Codeforces', href: PROFILE.socials.codeforces },
    { label: 'Email', href: `mailto:${PROFILE.email}` },
  ]

  return (
    <footer
      id="contact"
      aria-labelledby="contact-heading"
      className="relative px-4 pt-16 pb-12 sm:px-8 sm:pt-22 sm:pb-16 lg:px-12"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={SCROLL_VIEWPORT}
        transition={{ duration: 0.75, ease: EDITORIAL_EASE }}
        className="mx-auto max-w-5xl overflow-hidden rounded-3xl border border-[#e0b1cb]/18 bg-[#231942] p-6 sm:p-11 lg:p-13"
      >
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#e0b1cb]/16 pb-5">
          <span className="meta-mono text-[#e0b1cb]">05 / Contact</span>
          <span className="meta-mono text-[#A99FBE]">{PROFILE.availability}</span>
        </div>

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
              style={{ fontSize: 'clamp(2.65rem, 9.2vw, 7.4rem)' }}
              className="lets-talk-heading font-syne leading-[0.92] font-extrabold tracking-[-0.045em] uppercase select-none"
            >
              LET&apos;S TALK.
            </h2>
          </button>

          <p className="mt-5 max-w-xl text-sm leading-[1.76] text-[#A99FBE] sm:text-base">
            Hiring for a Software or AI Engineering role, or have a project in mind? Click the
            heading to copy my email, or open your mail app below. I reply fast.
          </p>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-3.5 sm:mt-10">
          <Magnetic strength={0.2}>
            <button
              id="contact-copy-email-btn"
              type="button"
              data-cursor="COPY"
              onClick={handleCopyEmail}
              className="group inline-flex min-h-11 cursor-pointer items-center gap-3 rounded-full bg-[#e0b1cb] px-5 py-3 text-sm font-semibold tracking-[-0.01em] text-[#110D1D] transition-colors hover:bg-[#edd2e2] sm:px-6"
            >
              {copied ? (
                <Check className="h-4 w-4 shrink-0 text-[#110D1D]" />
              ) : (
                <Copy className="h-4 w-4 shrink-0 text-[#110D1D]" />
              )}
              <span className="font-mono text-xs tracking-wide break-all sm:text-[13px]">
                {PROFILE.email}
              </span>
            </button>
          </Magnetic>

          <Magnetic strength={0.18}>
            <a
              id="contact-send-email-link"
              data-cursor="OPEN"
              href={`mailto:${PROFILE.email}`}
              className="group inline-flex min-h-11 items-center gap-2 rounded-full border border-[#e0b1cb]/24 bg-[#110D1D] px-5 py-3 text-sm font-medium text-[#F7F4FA] transition-colors hover:border-[#e0b1cb]/60"
            >
              <Mail className="h-4 w-4 text-[#e0b1cb]" />
              <span>Open Mail App</span>
              <ArrowUpRight className="h-4 w-4 text-[#e0b1cb] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </Magnetic>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-5 border-t border-[#e0b1cb]/16 pt-7 sm:flex-row sm:items-center">
          <ul aria-label="Social profiles" className="flex flex-wrap items-center gap-2.5">
            {socialLinks.map((social) => (
              <li key={social.label}>
                <Magnetic strength={0.2}>
                  <a
                    id={`footer-social-${social.label.toLowerCase()}`}
                    data-cursor="OPEN"
                    href={social.href}
                    target={social.href.startsWith('mailto:') ? undefined : '_blank'}
                    rel={social.href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                    className="group inline-flex min-h-10 items-center gap-1.5 rounded-full border border-[#e0b1cb]/18 bg-[#110D1D] px-3.5 py-2 font-mono text-[11px] tracking-[0.11em] text-[#F7F4FA] uppercase transition-colors hover:border-[#e0b1cb]/60 hover:bg-[#e0b1cb] hover:text-[#110D1D]"
                  >
                    <span>{social.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#e0b1cb] transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#110D1D]" />
                  </a>
                </Magnetic>
              </li>
            ))}
          </ul>

          <p className="font-mono text-[11px] tracking-[0.1em] text-[#A99FBE] uppercase">
            © {CURRENT_YEAR} {PROFILE.name} · Cairo, EG
          </p>
        </div>

        <DonatelloWalker onPet={handleDonatelloPet} />
      </motion.div>

      <AnimatePresence mode="wait">
        {activeToast && (
          <motion.div
            key={activeToast.id}
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.96 }}
            transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
            className="fixed right-4 bottom-4 z-[85] flex max-w-[calc(100vw-2rem)] items-center gap-3 rounded-full border border-[#e0b1cb]/40 bg-[#231942] px-4 py-2.5 text-[#F7F4FA] shadow-[0_16px_42px_rgba(6,4,14,0.82)] sm:right-5 sm:bottom-5"
          >
            {activeToast.type === 'email' ? (
              <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#e0b1cb] text-[#110D1D]">
                <Check className="h-3 w-3 stroke-[2.5]" />
              </span>
            ) : (
              <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[#e0b1cb]/45 bg-[#110D1D] text-xs">
                🐢
              </span>
            )}
            <span
              className={`truncate font-mono text-[11px] tracking-[0.06em] text-[#F7F4FA] ${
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
