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
        className="mx-auto max-w-5xl overflow-hidden rounded-3xl hairline-border p-7 sm:p-11 lg:p-13"
        style={{ backgroundColor: 'var(--bg-surface)' }}
      >
        <div className="flex flex-wrap items-center justify-between gap-4 hairline-b pb-5">
          <span className="meta-mono" style={{ color: 'var(--accent-active)' }}>
            05 / Contact
          </span>
          <span className="meta-mono" style={{ color: 'var(--text-muted)' }}>
            {PROFILE.availability}
          </span>
        </div>

        {/* Edge-to-Edge Oversized "LET'S TALK" Heading with Smooth Accent Hover Fill */}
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
              style={{ fontSize: 'clamp(2.85rem, 9.5vw, 7.6rem)' }}
              className="lets-talk-heading font-syne leading-[0.9] font-extrabold tracking-[-0.045em] uppercase select-none"
            >
              LET&apos;S TALK.
            </h2>
          </button>

          <p
            className="mt-5 max-w-xl text-sm leading-[1.76] sm:text-base"
            style={{ color: 'var(--text-muted)' }}
          >
            Hiring a Software or AI Engineer—or looking for someone who can architect the backend
            and direct the launch reel? Click the heading to copy my email.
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
              className="group inline-flex cursor-pointer items-center gap-3 rounded-full px-6 py-3.5 text-sm font-semibold tracking-[-0.01em] transition-opacity hover:opacity-90"
              style={{ backgroundColor: 'var(--accent-active)', color: '#110D1D' }}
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
              className="group inline-flex items-center gap-2 rounded-full hairline-border px-5 py-3.5 text-sm font-medium transition-colors"
              style={{ backgroundColor: 'var(--bg-canvas)', color: 'var(--text-primary)' }}
            >
              <Mail className="h-4 w-4" style={{ color: 'var(--accent-active)' }} />
              <span>Open Mail App</span>
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                style={{ color: 'var(--accent-active)' }}
              />
            </a>
          </Magnetic>
        </div>

        {/* Social Pills & Colophon */}
        <div className="mt-10 flex flex-col justify-between gap-5 hairline-t pt-7 sm:flex-row sm:items-center">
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
                    className="group inline-flex items-center gap-1.5 rounded-full hairline-border px-3.5 py-2 font-mono text-[11px] tracking-[0.11em] uppercase transition-colors"
                    style={{ backgroundColor: 'var(--bg-canvas)', color: 'var(--text-primary)' }}
                  >
                    <span>{social.label}</span>
                    <ArrowUpRight
                      className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      style={{ color: 'var(--accent-active)' }}
                    />
                  </a>
                </Magnetic>
              </li>
            ))}
          </ul>

          <p
            className="font-mono text-[11px] tracking-[0.1em] uppercase"
            style={{ color: 'var(--text-muted)' }}
          >
            © {CURRENT_YEAR} {PROFILE.name} · Cairo, EG
          </p>
        </div>

        {/* Donatello the Walking Turtle 🐢 Interactive Promenade */}
        <DonatelloWalker onPet={handleDonatelloPet} />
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
            className="fixed right-5 bottom-5 z-[85] flex items-center gap-3 rounded-full border border-[#e0b1cb]/40 bg-[#231942] px-4 py-2.5 text-[#F7F4FA] shadow-[0_16px_42px_rgba(6,4,14,0.78)]"
          >
            {activeToast.type === 'email' ? (
              <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#e0b1cb] text-[#110D1D]">
                <Check className="h-3 w-3 stroke-[2.5]" />
              </span>
            ) : (
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-[#e0b1cb]/45 bg-[#110D1D] text-xs">
                🐢
              </span>
            )}
            <span
              className={`font-mono text-[11px] tracking-[0.06em] text-[#F7F4FA] ${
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
