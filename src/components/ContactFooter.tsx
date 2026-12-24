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

export function ContactFooter({ includeBehance = false }: ContactFooterProps) {
  const [copied, setCopied] = useState(false)
  const timeoutRef = useRef<number | null>(null)

  const handleCopyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email)
    } catch {
      // Fallback for restricted clipboard contexts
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
    if (timeoutRef.current) {
      window.clearTimeout(timeoutRef.current)
    }
    timeoutRef.current = window.setTimeout(() => {
      setCopied(false)
    }, 2800)
  }, [])

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        window.clearTimeout(timeoutRef.current)
      }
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
      className="relative mx-auto max-w-6xl px-4 pt-20 pb-14 sm:px-6 sm:pt-28 sm:pb-16"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={SCROLL_VIEWPORT}
        transition={{ duration: 0.75, ease: EDITORIAL_EASE }}
        className="rounded-2xl border border-[#e0b1cb]/[0.16] bg-[#231942] p-8 sm:p-12 lg:p-14"
      >
        <div className="flex flex-wrap items-center justify-between gap-4">
          <span className="meta-mono text-[#e0b1cb]">04 / Contact</span>
          <span className="meta-mono text-[#A99FBE]">{PROFILE.availability}</span>
        </div>

        {/* Oversized Editorial CTA */}
        <h2
          id="contact-heading"
          className="mt-6 max-w-3xl text-3xl leading-[1.06] font-bold tracking-[-0.035em] text-[#F7F4FA] sm:text-5xl lg:text-[3.65rem]"
        >
          Let&apos;s build something <span className="text-[#e0b1cb]">meaningful.</span>
        </h2>

        <p className="mt-5 max-w-xl text-sm leading-[1.72] text-[#A99FBE] sm:text-base">
          Open to Software &amp; AI Engineering roles, internships, and high-impact product
          collaborations. Copy my address directly or start a conversation.
        </p>

        {/* Copy-to-Clipboard Email CTA + Direct Mail Link */}
        <div className="mt-9 flex flex-wrap items-center gap-3.5">
          <Magnetic strength={0.14}>
            <button
              id="contact-copy-email-btn"
              type="button"
              onClick={handleCopyEmail}
              className="group inline-flex cursor-pointer items-center gap-3 rounded-full bg-[#e0b1cb] px-6 py-3.5 text-sm font-semibold tracking-[-0.01em] text-[#161029] transition-colors duration-250 hover:bg-[#ead0df]"
            >
              {copied ? (
                <Check className="h-4 w-4 shrink-0 text-[#161029]" />
              ) : (
                <Copy className="h-4 w-4 shrink-0 text-[#161029] transition-transform duration-250 group-hover:scale-105" />
              )}
              <span className="font-mono text-xs tracking-wide sm:text-[13px]">
                {PROFILE.email}
              </span>
            </button>
          </Magnetic>

          <a
            id="contact-send-email-link"
            href={`mailto:${PROFILE.email}`}
            className="group inline-flex items-center gap-2 rounded-full border border-[#e0b1cb]/24 bg-[#161029]/70 px-5 py-3.5 text-sm font-medium text-[#F7F4FA] transition-colors duration-250 hover:border-[#e0b1cb]/55 hover:bg-[#161029]"
          >
            <Mail className="h-4 w-4 text-[#e0b1cb]" />
            <span>Write an Email</span>
            <ArrowUpRight className="h-4 w-4 text-[#e0b1cb] transition-transform duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>

        {/* Minimal Social Links & Colophon */}
        <div className="mt-12 flex flex-col justify-between gap-6 border-t border-[#e0b1cb]/[0.14] pt-7 sm:flex-row sm:items-center">
          <ul aria-label="Social profiles" className="flex flex-wrap items-center gap-6">
            {socialLinks.map((social) => (
              <li key={social.label}>
                <a
                  id={`footer-social-${social.label.toLowerCase()}`}
                  href={social.href}
                  target={social.href.startsWith('mailto:') ? undefined : '_blank'}
                  rel={social.href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                  className="group inline-flex items-center gap-1 font-mono text-xs tracking-[0.12em] text-[#F7F4FA] uppercase transition-colors duration-200 hover:text-[#e0b1cb]"
                >
                  <span>{social.label}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#e0b1cb] transition-transform duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </li>
            ))}
          </ul>

          <p className="font-mono text-[11px] tracking-[0.1em] text-[#A99FBE] uppercase">
            © {CURRENT_YEAR} {PROFILE.name} · Cairo, EG
          </p>
        </div>
      </motion.div>

      {/* Animated Confirmation Toast */}
      <AnimatePresence>
        {copied && (
          <motion.div
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 14 }}
            transition={{ duration: 0.32, ease: EDITORIAL_EASE }}
            className="fixed right-5 bottom-5 z-[80] flex items-center gap-3 rounded-full border border-[#e0b1cb]/35 bg-[#231942] px-4 py-2.5 shadow-[0_14px_38px_rgba(8,5,18,0.65)]"
          >
            <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#e0b1cb] text-[#161029]">
              <Check className="h-3 w-3 stroke-[2.5]" />
            </span>
            <span className="font-mono text-[11px] tracking-[0.1em] text-[#F7F4FA] uppercase">
              Copied {PROFILE.email}
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </footer>
  )
}
