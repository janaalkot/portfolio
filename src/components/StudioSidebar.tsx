import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Command, FileText, Menu, Moon, Sun, Volume2, VolumeX, X } from 'lucide-react'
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
  theme: 'dark' | 'light'
  onToggleSound: () => void
  onToggleTheme: () => void
  onOpenKB: () => void
  onOpenResumeModal: () => void
}

const NAV_SECTIONS = [
  { code: '00', label: 'Timeline', id: 'timeline' },
  { code: '01', label: 'Selected Work', id: 'work' },
  { code: '02', label: 'Right Now', id: 'right-now' },
  { code: '03', label: 'Capabilities', id: 'capabilities' },
  { code: '04', label: 'Experience', id: 'about' },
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
  // 00:00:00:00 -> 00:01:30:00 at 24fps (2160 frames)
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
  theme,
  onToggleSound,
  onToggleTheme,
  onOpenKB,
  onOpenResumeModal,
}: StudioSidebarProps) {
  const lens = TRACK_LENSES[activeTrack]
  const [cairoClock, setCairoClock] = useState<string>(() => formatCairoClock())
  const [timecode, setTimecode] = useState<string>('00:00:00:00')
  const [activeSection, setActiveSection] = useState<string>('timeline')
  const [scrambledRole, setScrambledRole] = useState<string>(lens.roleReadout)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  // Live Cairo clock
  useEffect(() => {
    const timer = window.setInterval(() => {
      setCairoClock(formatCairoClock())
    }, 1000)
    return () => window.clearInterval(timer)
  }, [])

  // Live 24fps scroll timecode
  useEffect(() => {
    const onScroll = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
      setTimecode(formatScrollTimecode(window.scrollY / maxScroll))
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Scroll-spy for left Swiss index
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

  // Character-scramble readout whenever activeTrack switches (uixmat.dev touch)
  useEffect(() => {
    const target = lens.roleReadout
    let frame = 0
    const totalFrames = 14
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
  }, [lens.roleReadout])

  const projectCount =
    activeTrack === 'all'
      ? PROJECTS.length
      : PROJECTS.filter((p) => p.tracks.includes(activeTrack)).length

  return (
    <>
      {/* MOBILE / TABLET STICKY STUDIO DECK (< lg) */}
      <header
        className="sticky top-0 z-50 hairline-b backdrop-blur-md lg:hidden"
        style={{ backgroundColor: 'var(--bg-rail)' }}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-4 py-3">
          <a
            id="mobile-brand-link"
            href="#top"
            className="inline-flex min-w-0 items-center gap-2.5"
          >
            <span
              className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full hairline-border font-mono text-[11px] font-semibold"
              style={{ backgroundColor: 'var(--bg-canvas)', color: 'var(--accent-active)' }}
            >
              {PROFILE.monogram}
            </span>
            <div className="min-w-0">
              <div className="truncate text-sm font-semibold tracking-tight">{PROFILE.name}</div>
              <div
                className="font-mono text-[10px] tracking-wider tabular-nums"
                style={{ color: 'var(--text-muted)' }}
              >
                TC {timecode}
              </div>
            </div>
          </a>

          <div className="flex items-center gap-1.5">
            <button
              id="mobile-kb-btn"
              type="button"
              onClick={onOpenKB}
              aria-label="Query Knowledge Base"
              className="inline-flex h-9 items-center gap-1 rounded-full hairline-border px-2.5 font-mono text-[10px] tracking-wider uppercase"
              style={{ backgroundColor: 'var(--bg-surface)', color: 'var(--text-primary)' }}
            >
              <Command className="h-3 w-3" style={{ color: 'var(--accent-active)' }} />
              <span>KB</span>
            </button>

            <button
              id="mobile-sound-btn"
              type="button"
              onClick={onToggleSound}
              aria-label={soundOn ? 'Mute studio audio' : 'Enable studio audio'}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full hairline-border"
              style={{ backgroundColor: 'var(--bg-surface)', color: 'var(--text-primary)' }}
            >
              {soundOn ? (
                <Volume2 className="h-3.5 w-3.5" style={{ color: 'var(--accent-active)' }} />
              ) : (
                <VolumeX className="h-3.5 w-3.5" style={{ color: 'var(--text-muted)' }} />
              )}
            </button>

            <button
              id="mobile-theme-btn"
              type="button"
              onClick={onToggleTheme}
              aria-label="Toggle color theme"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full hairline-border"
              style={{ backgroundColor: 'var(--bg-surface)', color: 'var(--text-primary)' }}
            >
              {theme === 'dark' ? (
                <Sun className="h-3.5 w-3.5" style={{ color: 'var(--accent-active)' }} />
              ) : (
                <Moon className="h-3.5 w-3.5" style={{ color: 'var(--accent-active)' }} />
              )}
            </button>

            <button
              id="mobile-menu-btn"
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label={mobileMenuOpen ? 'Close studio menu' : 'Open studio menu'}
              aria-expanded={mobileMenuOpen}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full hairline-border"
              style={{ backgroundColor: 'var(--bg-surface)', color: 'var(--text-primary)' }}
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
              className="overflow-hidden hairline-t px-4 py-3"
              style={{ backgroundColor: 'var(--bg-surface)' }}
            >
              <nav aria-label="Mobile sections" className="grid grid-cols-2 gap-1.5">
                {NAV_SECTIONS.map((sec) => (
                  <a
                    key={sec.id}
                    href={`#${sec.id}`}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center justify-between rounded-lg hairline-border px-3 py-2 text-xs font-medium"
                    style={{ backgroundColor: 'var(--bg-canvas)', color: 'var(--text-primary)' }}
                  >
                    <span>{sec.label}</span>
                    <span className="font-mono text-[10px]" style={{ color: 'var(--accent-active)' }}>
                      {sec.code}
                    </span>
                  </a>
                ))}
              </nav>

              <div className="mt-3 flex items-center justify-between gap-2 pt-2 hairline-t">
                <span className="font-mono text-[10px] uppercase" style={{ color: 'var(--text-muted)' }}>
                  CAIRO · {cairoClock}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false)
                    onOpenResumeModal()
                  }}
                  className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono text-[10px] font-semibold tracking-wider uppercase"
                  style={{ backgroundColor: 'var(--accent-active)', color: '#110D1D' }}
                >
                  <FileText className="h-3 w-3" />
                  <span>{lens.resumeLabel}</span>
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* DESKTOP ARCHITECTURAL LEFT STUDIO RAIL (lg+) */}
      <aside
        aria-label="Studio navigation and live telemetry"
        className="hidden lg:sticky lg:top-0 lg:flex lg:h-screen lg:flex-col lg:justify-between lg:overflow-y-auto lg:px-7 lg:py-8 hairline-r select-none"
        style={{ backgroundColor: 'var(--bg-recessed)' }}
      >
        <div className="space-y-7">
          {/* Top Studio Header + Live Cairo Clock */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="meta-mono" style={{ color: 'var(--text-muted)' }}>
                CAIRO · STUDIO
              </span>
              <div className="flex items-center gap-2">
                <span
                  id="rail-cairo-clock"
                  className="font-mono text-[11px] tabular-nums"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {cairoClock}
                </span>
                <span
                  aria-hidden="true"
                  className="inline-flex h-3 items-end gap-[2px]"
                  title="Cairo live signal"
                >
                  {[0, 220, 410, 140].map((delay, idx) => (
                    <span
                      key={idx}
                      className="soundwave-bar h-full w-[2px] rounded-full"
                      style={{
                        animationDelay: `${delay}ms`,
                        backgroundColor: 'var(--accent-active)',
                      }}
                    />
                  ))}
                </span>
              </div>
            </div>

            <a
              id="nav-brand-link"
              href="#top"
              className="group flex items-center gap-3 pt-1"
            >
              <span
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full hairline-border font-mono text-xs font-semibold tracking-wider transition-transform duration-300 group-hover:scale-105"
                style={{ backgroundColor: 'var(--bg-canvas)', color: 'var(--accent-active)' }}
              >
                {PROFILE.monogram}
              </span>
              <div className="min-w-0">
                <div className="text-lg font-semibold tracking-[-0.025em]">
                  {PROFILE.name}
                </div>
                <div
                  id="rail-scrambled-role"
                  className="truncate font-mono text-[10.5px] font-medium tracking-[0.12em]"
                  style={{ color: 'var(--accent-active)' }}
                >
                  {scrambledRole}
                </div>
              </div>
            </a>

            <p className="text-xs leading-[1.65]" style={{ color: 'var(--text-muted)' }}>
              CS &amp; AI Senior at Helwan University. Shipping RAG systems, resilient backends, and
              rhythm-driven films.
            </p>
          </div>

          {/* Swiss Numbered Index */}
          <nav aria-label="Primary portfolio index" className="hairline-t pt-5">
            <ul className="space-y-0.5">
              {NAV_SECTIONS.map((sec) => {
                const isActive = activeSection === sec.id
                return (
                  <li key={sec.id}>
                    <a
                      id={`nav-link-${sec.id}`}
                      href={`#${sec.id}`}
                      className="group flex items-center justify-between rounded-lg px-2.5 py-2 transition-colors duration-200"
                      style={{
                        backgroundColor: isActive ? 'var(--bg-surface)' : 'transparent',
                        color: isActive ? 'var(--text-primary)' : 'var(--text-muted)',
                      }}
                    >
                      <span className="inline-flex items-center gap-2.5 font-mono text-[11px] tracking-[0.12em] uppercase">
                        <span
                          style={{
                            color: isActive ? 'var(--accent-active)' : 'var(--text-faint)',
                          }}
                        >
                          {sec.code}
                        </span>
                        <span>/ {sec.label}</span>
                      </span>

                      {sec.id === 'work' ? (
                        <span
                          className="font-mono text-[10px] tabular-nums"
                          style={{ color: 'var(--accent-active)' }}
                        >
                          {String(projectCount).padStart(2, '0')}
                        </span>
                      ) : isActive ? (
                        <motion.span
                          layoutId="railActiveDot"
                          transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
                          className="h-1.5 w-1.5 rounded-full"
                          style={{ backgroundColor: 'var(--accent-active)' }}
                        />
                      ) : null}
                    </a>
                  </li>
                )
              })}
            </ul>
          </nav>

          {/* Context-Aware Active Resume Card (Auto-syncs with Timeline Track!) */}
          <div
            className="rounded-2xl hairline-border p-4 space-y-3 transition-colors duration-300"
            style={{ backgroundColor: 'var(--bg-surface)' }}
          >
            <div className="flex items-center justify-between">
              <span className="meta-mono" style={{ color: 'var(--text-muted)' }}>
                Matched CV
              </span>
              <span
                className="rounded-full px-2 py-0.5 font-mono text-[10px] font-medium tracking-wider uppercase"
                style={{
                  backgroundColor: 'var(--bg-canvas)',
                  color: 'var(--accent-active)',
                }}
              >
                {lens.shortLabel}
              </span>
            </div>

            <p className="text-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>
              Auto-tailored to your selected timeline track, or browse all 4 resume editions.
            </p>

            <div className="flex items-center gap-2">
              <a
                id="nav-resume-btn"
                data-cursor="OPEN"
                href={lens.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex flex-1 items-center justify-between rounded-xl px-3.5 py-2 font-mono text-[11px] font-semibold tracking-wider uppercase transition-opacity hover:opacity-90"
                style={{ backgroundColor: 'var(--accent-active)', color: '#110D1D' }}
              >
                <span>{lens.resumeLabel}</span>
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <button
                id="rail-all-cvs-btn"
                type="button"
                onClick={onOpenResumeModal}
                title="Switch between all 4 tailored CVs"
                className="inline-flex h-8.5 items-center justify-center rounded-xl hairline-border px-2.5 font-mono text-[10px] tracking-wider uppercase transition-colors hover:opacity-90"
                style={{ backgroundColor: 'var(--bg-canvas)', color: 'var(--text-primary)' }}
              >
                4 CVs
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Studio Controls: Scroll Timecode, KB Command, SFX & Theme */}
        <div className="mt-6 space-y-3 hairline-t pt-5">
          <div className="flex items-center justify-between font-mono text-[11px]">
            <span className="tracking-[0.14em] uppercase" style={{ color: 'var(--text-muted)' }}>
              24FPS TIMECODE
            </span>
            <span
              id="rail-scroll-timecode"
              className="font-medium tabular-nums"
              style={{ color: 'var(--text-primary)' }}
            >
              {timecode}
            </span>
          </div>

          <button
            id="rail-kb-trigger"
            type="button"
            data-cursor="QUERY"
            onClick={onOpenKB}
            className="flex w-full cursor-pointer items-center justify-between rounded-xl hairline-border px-3 py-2 font-mono text-[11px] transition-colors hover:opacity-95"
            style={{ backgroundColor: 'var(--bg-surface)', color: 'var(--text-primary)' }}
          >
            <span className="inline-flex items-center gap-2">
              <Command className="h-3.5 w-3.5" style={{ color: 'var(--accent-active)' }} />
              <span>Query Knowledge Base</span>
            </span>
            <span
              className="rounded px-1.5 py-0.5 text-[10px]"
              style={{ backgroundColor: 'var(--bg-canvas)', color: 'var(--text-muted)' }}
            >
              ⌘K
            </span>
          </button>

          <div className="grid grid-cols-2 gap-2">
            <button
              id="rail-sound-toggle"
              type="button"
              onClick={onToggleSound}
              className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-xl hairline-border py-2 font-mono text-[10.5px] tracking-wider uppercase transition-colors"
              style={{
                backgroundColor: 'var(--bg-surface)',
                color: soundOn ? 'var(--accent-active)' : 'var(--text-muted)',
              }}
            >
              {soundOn ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
              <span>{soundOn ? 'SFX ON' : 'SFX OFF'}</span>
            </button>

            <button
              id="rail-theme-toggle"
              type="button"
              onClick={onToggleTheme}
              className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-xl hairline-border py-2 font-mono text-[10.5px] tracking-wider uppercase transition-colors"
              style={{ backgroundColor: 'var(--bg-surface)', color: 'var(--text-muted)' }}
            >
              {theme === 'dark' ? (
                <>
                  <Sun className="h-3.5 w-3.5" style={{ color: 'var(--accent-active)' }} />
                  <span>Paper</span>
                </>
              ) : (
                <>
                  <Moon className="h-3.5 w-3.5" style={{ color: 'var(--accent-active)' }} />
                  <span>Studio</span>
                </>
              )}
            </button>
          </div>

          <div
            className="flex items-center justify-between pt-0.5 font-mono text-[10px]"
            style={{ color: 'var(--text-faint)' }}
          >
            <span>← → SWITCH TRACK</span>
            <span>M: SFX · T: THEME</span>
          </div>
        </div>
      </aside>
    </>
  )
}
