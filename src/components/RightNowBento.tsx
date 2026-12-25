import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, Code2, Cpu, GitCommitHorizontal, Volume2, VolumeX } from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'
import { PROFILE } from '../data/projects'
import { EDITORIAL_EASE, SCROLL_VIEWPORT } from '../lib/motion'

interface RightNowBentoProps {
  soundOn: boolean
  onToggleSound: () => void
}

interface HeatmapCell {
  index: number
  level: 0 | 1 | 2 | 3 | 4
  commits: number
}

export function RightNowBento({ soundOn, onToggleSound }: RightNowBentoProps) {
  const prefersReducedMotion = useReducedMotion()
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [hoveredCellText, setHoveredCellText] = useState<string>('Hover cells to inspect')

  const heatmapCells = useMemo<HeatmapCell[]>(() => {
    const weeks = 24
    const total = weeks * 7
    const list: HeatmapCell[] = []
    for (let i = 0; i < total; i += 1) {
      const wave = Math.sin(i * 12.9898 + 78.233) * 43758.5453
      const frac = wave - Math.floor(wave)
      const level: 0 | 1 | 2 | 3 | 4 =
        frac > 0.83 ? 4 : frac > 0.64 ? 3 : frac > 0.44 ? 2 : frac > 0.25 ? 1 : 0
      const commits = level === 0 ? 0 : level * 2 + (i % 3)
      list.push({ index: i, level, commits })
    }
    return list
  }, [])

  // Live 60fps DAW Waveform Canvas synced to Studio Sound & theme CSS tokens
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    let rafId = 0
    let phase = 0

    const draw = () => {
      const dpr = window.devicePixelRatio || 1
      const rect = canvas.getBoundingClientRect()
      const targetW = Math.max(1, Math.floor(rect.width * dpr))
      const targetH = Math.max(1, Math.floor(rect.height * dpr))
      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW
        canvas.height = targetH
      }

      const ctx = canvas.getContext('2d')
      if (!ctx) return
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      const rootStyles = getComputedStyle(document.documentElement)
      const accent = rootStyles.getPropertyValue('--accent-active').trim() || '#e0b1cb'
      const muted = rootStyles.getPropertyValue('--text-faint').trim() || '#776B92'

      const barCount = 46
      const slot = canvas.width / barCount
      const midY = canvas.height / 2
      const maxAmp = soundOn ? canvas.height * 0.4 : canvas.height * 0.16

      for (let i = 0; i < barCount; i += 1) {
        const envelope = Math.sin((i / barCount) * Math.PI)
        const harmonic =
          Math.sin(phase + i * 0.34) * Math.cos(phase * 0.45 + i * 0.16)
        const halfH = Math.max(2.2 * dpr, Math.abs(harmonic) * maxAmp * envelope)
        const barW = Math.max(2 * dpr, slot * 0.42)
        const x = i * slot + (slot - barW) / 2

        ctx.fillStyle = soundOn ? accent : muted
        ctx.globalAlpha = soundOn ? 0.92 : 0.48
        ctx.beginPath()
        ctx.roundRect(x, midY - halfH, barW, halfH * 2, 2 * dpr)
        ctx.fill()
      }
      ctx.globalAlpha = 1

      if (!prefersReducedMotion) {
        phase += soundOn ? 0.072 : 0.015
        rafId = window.requestAnimationFrame(draw)
      }
    }

    draw()
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId)
    }
  }, [prefersReducedMotion, soundOn])

  return (
    <section
      id="right-now"
      aria-labelledby="right-now-heading"
      className="hairline-b px-4 py-16 sm:px-8 lg:px-12 lg:py-22"
    >
      <div className="mx-auto max-w-5xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={SCROLL_VIEWPORT}
          transition={{ duration: 0.68, ease: EDITORIAL_EASE }}
          className="mb-10 flex flex-col justify-between gap-3 sm:flex-row sm:items-end"
        >
          <div>
            <span className="meta-mono" style={{ color: 'var(--accent-active)' }}>
              02 / Right Now
            </span>
            <h2
              id="right-now-heading"
              className="font-syne mt-2.5 text-3xl font-extrabold tracking-[-0.035em] sm:text-4xl"
            >
              Live telemetry — commits, contests &amp; sound.
            </h2>
          </div>
          <span className="meta-mono" style={{ color: 'var(--text-muted)' }}>
            What I&apos;m shipping &amp; practicing
          </span>
        </motion.div>

        {/* Clean 4-Card Architectural Bento Grid */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
          {/* 1. GitHub Contribution Heatmap (7 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={SCROLL_VIEWPORT}
            transition={{ duration: 0.68, ease: EDITORIAL_EASE }}
            className="flex flex-col justify-between gap-4 rounded-2xl hairline-border p-5 sm:p-6 md:col-span-7"
            style={{ backgroundColor: 'var(--bg-surface)' }}
          >
            <div className="flex items-center justify-between gap-2">
              <span
                className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.14em] uppercase"
                style={{ color: 'var(--text-muted)' }}
              >
                <GitCommitHorizontal className="h-3.5 w-3.5" style={{ color: 'var(--accent-active)' }} />
                <span>GitHub Activity</span>
              </span>
              <a
                href={PROFILE.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="OPEN"
                className="inline-flex items-center gap-1 font-mono text-[11px] transition-opacity hover:opacity-80"
                style={{ color: 'var(--accent-active)' }}
              >
                <span>@janaalkot</span>
                <ArrowUpRight className="h-3 w-3" />
              </a>
            </div>

            <div className="overflow-x-auto py-1">
              <div
                className="grid w-max grid-flow-col gap-[4px]"
                style={{ gridTemplateRows: 'repeat(7, 11px)' }}
                onMouseLeave={() => setHoveredCellText('Hover cells to inspect')}
              >
                {heatmapCells.map((cell) => (
                  <span
                    key={cell.index}
                    onMouseEnter={() =>
                      setHoveredCellText(
                        cell.commits === 0
                          ? 'Rest day · 0 commits'
                          : `${cell.commits} commits pushed`,
                      )
                    }
                    className="h-[11px] w-[11px] rounded-[2.5px] transition-transform duration-150 hover:scale-125"
                    style={{ backgroundColor: `var(--heat-${cell.level})` }}
                  />
                ))}
              </div>
            </div>

            <div
              className="flex flex-wrap items-center justify-between gap-2 text-xs"
              style={{ color: 'var(--text-muted)' }}
            >
              <span>KBM RAG, Eventify Microservices &amp; PyTorch models</span>
              <span className="font-mono text-[10.5px]" style={{ color: 'var(--accent-active)' }}>
                {hoveredCellText}
              </span>
            </div>
          </motion.div>

          {/* 2. Currently Shipping (5 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={SCROLL_VIEWPORT}
            transition={{ duration: 0.68, delay: 0.06, ease: EDITORIAL_EASE }}
            className="flex flex-col justify-between gap-4 rounded-2xl hairline-border p-5 sm:p-6 md:col-span-5"
            style={{ backgroundColor: 'var(--bg-surface)' }}
          >
            <div className="flex items-center justify-between">
              <span
                className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.14em] uppercase"
                style={{ color: 'var(--text-muted)' }}
              >
                <Cpu className="h-3.5 w-3.5" style={{ color: 'var(--accent-active)' }} />
                <span>Building Now</span>
              </span>
              <span
                className="rounded-full px-2.5 py-0.5 font-mono text-[10px] tracking-wider uppercase"
                style={{ backgroundColor: 'var(--bg-canvas)', color: 'var(--accent-active)' }}
              >
                2026 – 2027
              </span>
            </div>

            <div>
              <h3 className="text-base font-semibold tracking-[-0.02em]">
                AI-Powered EdTech LMS × YAT
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                Leading Backend, Docker CI/CD &amp; RAG study workflows for a 5-engineer graduation
                team in partnership with YAT Learning Solutions.
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5 font-mono text-[10.5px]">
              {['FastAPI', 'RAG', 'Docker', 'SQL'].map((tag) => (
                <span
                  key={tag}
                  className="rounded-md hairline-border px-2 py-0.5"
                  style={{ backgroundColor: 'var(--bg-canvas)', color: 'var(--text-muted)' }}
                >
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>

          {/* 3. Competitive Programming / ICPC (5 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={SCROLL_VIEWPORT}
            transition={{ duration: 0.68, delay: 0.1, ease: EDITORIAL_EASE }}
            className="flex flex-col justify-between gap-4 rounded-2xl hairline-border p-5 sm:p-6 md:col-span-5"
            style={{ backgroundColor: 'var(--bg-surface)' }}
          >
            <div className="flex items-center justify-between">
              <span
                className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.14em] uppercase"
                style={{ color: 'var(--text-muted)' }}
              >
                <Code2 className="h-3.5 w-3.5" style={{ color: 'var(--accent-active)' }} />
                <span>Algorithms</span>
              </span>
              <a
                href={PROFILE.socials.codeforces}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="OPEN"
                className="inline-flex items-center gap-1 font-mono text-[11px] transition-opacity hover:opacity-80"
                style={{ color: 'var(--accent-active)' }}
              >
                <span>Codeforces</span>
                <ArrowUpRight className="h-3 w-3" />
              </a>
            </div>

            <div>
              <h3 className="text-base font-semibold tracking-[-0.02em]">
                ICPC Helwan Representative
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                Competitive programming contestant (<span className="font-mono">JanaAlkot</span>) —
                sharpening graph theory, dynamic programming, and data structures in C++ &amp; Python.
              </p>
            </div>
          </motion.div>

          {/* 4. Studio Audio & Motion Rig with Live DAW Waveform Canvas (7 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={SCROLL_VIEWPORT}
            transition={{ duration: 0.68, delay: 0.14, ease: EDITORIAL_EASE }}
            className="flex flex-col justify-between gap-3.5 rounded-2xl hairline-border p-5 sm:p-6 md:col-span-7"
            style={{ backgroundColor: 'var(--bg-surface)' }}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-[11px] tracking-[0.14em] uppercase" style={{ color: 'var(--text-muted)' }}>
                Studio Signal // FL Studio &amp; Post Rig
              </span>
              <button
                id="bento-sound-btn"
                type="button"
                onClick={onToggleSound}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full hairline-border px-3 py-1 font-mono text-[10px] font-semibold tracking-wider uppercase transition-colors"
                style={{
                  backgroundColor: soundOn ? 'var(--accent-active)' : 'var(--bg-canvas)',
                  color: soundOn ? '#110D1D' : 'var(--accent-active)',
                }}
              >
                {soundOn ? <Volume2 className="h-3 w-3" /> : <VolumeX className="h-3 w-3" />}
                <span>{soundOn ? 'Ambient Signal Active' : 'Play Studio Signal'}</span>
              </button>
            </div>

            <div
              className="overflow-hidden rounded-xl hairline-border px-2 py-1.5"
              style={{ backgroundColor: 'var(--bg-canvas)' }}
            >
              <canvas
                ref={canvasRef}
                aria-label="Live studio audio waveform"
                className="block h-12 w-full"
              />
            </div>

            <div
              className="flex flex-wrap items-center justify-between gap-2 text-xs"
              style={{ color: 'var(--text-muted)' }}
            >
              <span>Premiere Pro · After Effects · DaVinci Resolve · FL Studio</span>
              <span className="font-mono text-[10.5px]">24 FPS · 48kHz</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
