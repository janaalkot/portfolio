import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, Command, FileText, Menu, Volume2, VolumeX, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import {
  PROJECTS,
  PROFILE,
  TRACK_LENSES,
  type TrackLensId,
} from '../data/projects'
import { EDITORIAL_EASE } from '../lib/motion'

interface StudioSidebarProps {
  activeTrack: TrackLensId
  soundOn: boolean
  onToggleSound: () => void
  onOpenKB: () => void
  onOpenResumeModal: () => void
}

const NAV_SECTIONS = [
  { code: '00', label: 'Timeline', id: 'timeline' },
  { code: '01', label: 'Selected Work', id: 'work' },
  { code: '02', label: 'Right Now', id: 'right-now' },
  { code: '03', label: 'Capabilities', id: 'capabilities' },
  { code: '04', label: 'About & Exp', id: 'about' },
  { code: '05', label: 'Contact', id: 'contact' },
] as const

const SCRAMBLE_GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/·'

function formatCairoClock(): string {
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

function formatScrollTimecode(ratio: number): string {
  const totalFrames = Math.floor(Math.min(1, Math.max(0, ratio)) * 2160)
  const frames = totalFrames % 24
  const totalSeconds = Math.floor(totalFrames / 24)
  const seconds = totalSeconds % 60
  const minutes = Math.floor(totalSeconds / 60)
  return `00:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}:${String(frames).padStart(2, '0')}`
}

export function StudioSidebar({
  activeTrack,
  soundOn,
  onToggleSound,
  onOpenKB,
  onOpenResumeModal,
}: StudioSidebarProps) {
  const lens = TRACK_LENSES[activeTrack]
  const prefersReducedMotion = useReducedMotion()
  const [cairoClock, setCairoClock] = useState<string>(() => formatCairoClock())
  const [timecode, setTimecode] = useState<string>('00:00:00:00')
  const [activeSection, setActiveSection] = useState<string>('timeline')
  const [scrambledRole, setScrambledRole] = useState<string>(lens.roleReadout)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCairoClock(formatCairoClock())
    }, 1000)
    return () => window.clearInterval(timer)
  }, [])

  useEffect(() => {
    const onScroll = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
      setTimecode(formatScrollTimecode(window.scrollY / maxScroll))
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const elements = NAV_SECTIONS.map((s) => document.getElementById(s.id)).filter(
      Boolean,
    ) as HTMLElement[]
    if (elements.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id)
          }
        })
      },
      { rootMargin: '-28% 0px -55% 0px', threshold: 0.05 },
    )

    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (prefersReducedMotion) return
    const target = lens.roleReadout
    let frame = 0
    const totalFrames = 12
    const interval = window.setInterval(() => {
      frame += 1
      const next = target
        .split('')
        .map((ch, idx) => {
          if (ch === ' ') return ' '
          if (idx < (frame / totalFrames) * target.length) return ch
          return SCRAMBLE_GLYPHS[Math.floor(Math.random() * SCRAMBLE_GLYPHS.length)]
        })
        .join('')
      setScrambledRole(next)
      if (frame >= totalFrames) {
        setScrambledRole(target)
        window.clearInterval(interval)
      }
    }, 24)

    return () => window.clearInterval(interval)
  }, [lens.roleReadout, prefersReducedMotion])

  const displayedRole = prefersReducedMotion ? lens.roleReadout : scrambledRole

  const projectCount =
    activeTrack === 'all'
      ? PROJECTS.length
      : PROJECTS.filter((p) => p.tracks.includes(activeTrack)).length

  return (
    <>
      {/* MOBILE / TABLET STICKY STUDIO HEADER (< lg) — 40px+ touch targets */}
      <header className="sticky top-0 z-50 border-b border-[#e0b1cb]/16 bg-[#171128]/92 backdrop-blur-md lg:hidden">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-4 py-2.5">
          <a
            id="mobile-brand-link"
            href="#top"
            className="inline-flex min-w-0 items-center gap-2.5 py-1"
          >
            <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#e0b1cb]/28 bg-[#110D1D] font-mono text-[11px] font-semibold text-[#e0b1cb]">
              {PROFILE.monogram}
            </span>
            <div className="min-w-0">
              <div className="truncate text-sm font-semibold tracking-tight text-[#F7F4FA]">
                {PROFILE.name}
              </div>
              <div className="font-mono text-[10px] tracking-wider text-[#A99FBE] tabular-nums">
                TC {timecode}
              </div>
            </div>
          </a>

          <div className="flex items-center gap-2">
            <button
              id="mobile-kb-btn"
              type="button"
              onClick={onOpenKB}
              aria-label="Search Knowledge Base"
              className="inline-flex h-10 items-center gap-1.5 rounded-full border border-[#e0b1cb]/20 bg-[#231942] px-3 font-mono text-[11px] tracking-wider text-[#F7F4FA] uppercase"
            >
              <Command className="h-3.5 w-3.5 text-[#e0b1cb]" />
              <span>Ask</span>
            </button>

            <button
              id="mobile-sound-btn"
              type="button"
              onClick={onToggleSound}
              aria-label={soundOn ? 'Mute studio audio' : 'Enable studio audio'}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#e0b1cb]/20 bg-[#231942] text-[#F7F4FA]"
            >
              {soundOn ? (
                <Volume2 className="h-4 w-4 text-[#e0b1cb]" />
              ) : (
                <VolumeX className="h-4 w-4 text-[#A99FBE]" />
              )}
            </button>

            <button
              id="mobile-menu-btn"
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#e0b1cb]/20 bg-[#231942] text-[#F7F4FA]"
            >
              {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
              className="overflow-hidden border-t border-[#e0b1cb]/16 bg-[#231942] px-4 py-3.5"
            >
              <nav aria-label="Mobile sections" className="grid grid-cols-2 gap-2">
                {NAV_SECTIONS.map((sec) => (
                  <a
                    key={sec.id}
                    href={`#${sec.id}`}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex min-h-11 items-center justify-between rounded-xl border border-[#e0b1cb]/16 bg-[#110D1D] px-3 py-2.5 text-xs font-medium text-[#F7F4FA]"
                  >
                    <span>{sec.label}</span>
                    <span className="font-mono text-[10px] text-[#e0b1cb]">{sec.code}</span>
                  </a>
                ))}
              </nav>

              <div className="mt-3 flex items-center justify-between gap-2 border-t border-[#e0b1cb]/16 pt-3">
                <span className="font-mono text-[10.5px] text-[#A99FBE] uppercase">
                  CAIRO · {cairoClock}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false)
                    onOpenResumeModal()
                  }}
                  className="inline-flex min-h-10 items-center gap-1.5 rounded-full bg-[#e0b1cb] px-4 py-2 font-mono text-[10.5px] font-semibold tracking-wider text-[#110D1D] uppercase"
                >
                  <FileText className="h-3.5 w-3.5" />
                  <span>{lens.resumeLabel}</span>
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* DESKTOP LEFT STUDIO RAIL (lg+) — Matte Carbon #171128 / #231942 / #e0b1cb */}
      <aside
        aria-label="Portfolio navigation and live telemetry"
        className="hidden border-r border-[#e0b1cb]/16 bg-[#171128] select-none lg:sticky lg:top-0 lg:flex lg:h-screen lg:flex-col lg:justify-between lg:overflow-y-auto lg:px-6 lg:py-5"
      >
        <div className="space-y-4">
          {/* Identity & Live Cairo Clock */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="meta-mono text-[#A99FBE]">CAIRO · EET</span>
              <div className="flex items-center gap-2">
                <span
                  id="rail-cairo-clock"
                  className="font-mono text-[11px] text-[#F7F4FA] tabular-nums"
                >
                  {cairoClock}
                </span>
                <span
                  aria-hidden="true"
                  className="inline-flex h-3 items-end gap-[2px]"
                  title="Live clock"
                >
                  {[0, 220, 410, 140].map((delay, idx) => (
                    <span
                      key={idx}
                      className="soundwave-bar h-full w-[2px] rounded-full bg-[#e0b1cb]"
                      style={{ animationDelay: `${delay}ms` }}
                    />
                  ))}
                </span>
              </div>
            </div>

            <a id="nav-brand-link" href="#top" className="group flex items-center gap-3 pt-0.5">
              <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#e0b1cb]/28 bg-[#110D1D] font-mono text-xs font-semibold tracking-wider text-[#e0b1cb] transition-colors duration-200 group-hover:border-[#e0b1cb]/70">
                {PROFILE.monogram}
              </span>
              <div className="min-w-0">
                <div className="text-lg font-semibold tracking-[-0.025em] text-[#F7F4FA]">
                  {PROFILE.name}
                </div>
                <div
                  id="rail-scrambled-role"
                  className="truncate font-mono text-[10.5px] font-medium tracking-[0.12em] text-[#e0b1cb]"
                >
                  {displayedRole}
                </div>
              </div>
            </a>

            <p className="text-xs leading-[1.58] text-[#A99FBE]">{PROFILE.railBio}</p>
          </div>

          {/* Numbered Section Index (intentionally excludes unlisted /design) */}
          <nav aria-label="Primary portfolio sections" className="border-t border-[#e0b1cb]/16 pt-3.5">
            <ul className="space-y-0.5">
              {NAV_SECTIONS.map((sec) => {
                const isActive = activeSection === sec.id
                return (
                  <li key={sec.id}>
                    <a
                      id={`nav-link-${sec.id}`}
                      href={`#${sec.id}`}
                      className={`group flex items-center justify-between rounded-lg px-2.5 py-1.5 transition-colors duration-200 ${
                        isActive
                          ? 'bg-[#231942] text-[#F7F4FA]'
                          : 'text-[#A99FBE] hover:text-[#F7F4FA]'
                      }`}
                    >
                      <span className="inline-flex items-center gap-2.5 font-mono text-[11px] tracking-[0.12em] uppercase">
                        <span className={isActive ? 'text-[#e0b1cb]' : 'text-[#7C7096]'}>
                          {sec.code}
                        </span>
                        <span>/ {sec.label}</span>
                      </span>

                      {sec.id === 'work' ? (
                        <span className="font-mono text-[10px] text-[#e0b1cb] tabular-nums">
                          {String(projectCount).padStart(2, '0')}
                        </span>
                      ) : isActive ? (
                        <motion.span
                          layoutId="railActiveDot"
                          transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
                          className="h-1.5 w-1.5 rounded-full bg-[#e0b1cb]"
                        />
                      ) : null}
                    </a>
                  </li>
                )
              })}
            </ul>
          </nav>

          {/* Context-Aware Matched CV Card */}
          <div className="space-y-3 rounded-2xl border border-[#e0b1cb]/16 bg-[#231942] p-4">
            <div className="flex items-center justify-between">
              <span className="meta-mono text-[#A99FBE]">Matched CV</span>
              <span className="rounded-full bg-[#110D1D] px-2 py-0.5 font-mono text-[10px] font-medium tracking-wider text-[#e0b1cb] uppercase">
                {lens.shortLabel}
              </span>
            </div>

            <p className="text-xs leading-relaxed text-[#A99FBE]">
              Syncs with the active track, or browse all 4 editions.
            </p>

            <div className="flex items-center gap-2">
              <a
                id="nav-resume-btn"
                data-cursor="OPEN"
                href={lens.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex flex-1 items-center justify-between rounded-xl bg-[#e0b1cb] px-3.5 py-2 font-mono text-[11px] font-semibold tracking-wider whitespace-nowrap text-[#110D1D] uppercase transition-colors hover:bg-[#edd2e2]"
              >
                <span>{lens.resumeLabel}</span>
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <button
                id="rail-all-cvs-btn"
                type="button"
                onClick={onOpenResumeModal}
                title="View all 4 tailored CVs"
                className="inline-flex h-8.5 cursor-pointer items-center justify-center rounded-xl border border-[#e0b1cb]/22 bg-[#110D1D] px-2.5 font-mono text-[10px] tracking-wider whitespace-nowrap text-[#F7F4FA] uppercase transition-colors hover:border-[#e0b1cb]/60"
              >
                4 CVs
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Studio Controls: Scroll Timecode, KB Search & Studio Audio */}
        <div className="mt-6 space-y-2.5 border-t border-[#e0b1cb]/16 pt-5">
          <div className="flex items-center justify-between font-mono text-[11px]">
            <span className="tracking-[0.14em] text-[#A99FBE] uppercase">24FPS TIMECODE</span>
            <span id="rail-scroll-timecode" className="font-medium text-[#F7F4FA] tabular-nums">
              {timecode}
            </span>
          </div>

          <button
            id="rail-kb-trigger"
            type="button"
            data-cursor="SEARCH"
            onClick={onOpenKB}
            className="flex w-full cursor-pointer items-center justify-between rounded-xl border border-[#e0b1cb]/16 bg-[#231942] px-3 py-2 font-mono text-[11px] text-[#F7F4FA] transition-colors hover:border-[#e0b1cb]/45"
          >
            <span className="inline-flex items-center gap-2">
              <Command className="h-3.5 w-3.5 text-[#e0b1cb]" />
              <span>Search My Work</span>
            </span>
            <span className="rounded bg-[#110D1D] px-1.5 py-0.5 text-[10px] text-[#A99FBE]">
              ⌘K
            </span>
          </button>

          <button
            id="rail-sound-toggle"
            type="button"
            onClick={onToggleSound}
            className={`inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#e0b1cb]/16 bg-[#231942] py-2 font-mono text-[10.5px] tracking-wider uppercase transition-colors hover:border-[#e0b1cb]/45 ${
              soundOn ? 'text-[#e0b1cb]' : 'text-[#A99FBE]'
            }`}
          >
            {soundOn ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
            <span>{soundOn ? 'Studio Audio: On' : 'Studio Audio: Off'}</span>
          </button>

          <div className="flex items-center justify-between pt-0.5 font-mono text-[10px] text-[#7C7096]">
            <span>← → SWITCH TRACK</span>
            <span>M: AUDIO</span>
          </div>
        </div>
      </aside>
    </>
  )
}
