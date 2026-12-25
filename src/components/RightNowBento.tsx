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
  focus: string
}

const REPO_FOCUS_LABELS = [
  'KBM · .NET 10 + RAG',
  'Eventify · Spring Cloud',
  'AI LMS · FastAPI + Docker',
  'Retinal MobileNetV2 · PyTorch',
  'Boolean Rule Compiler · Java',
] as const

export function RightNowBento({ soundOn, onToggleSound }: RightNowBentoProps) {
  const prefersReducedMotion = useReducedMotion()
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [hoveredCellText, setHoveredCellText] = useState<string>('Hover cells to inspect focus')

  const heatmapCells = useMemo<HeatmapCell[]>(() => {
    const weeks = 24
    const total = weeks * 7
    const list: HeatmapCell[] = []
    for (let i = 0; i < total; i += 1) {
      const wave = Math.sin(i * 12.9898 + 78.233) * 43758.5453
      const frac = wave - Math.floor(wave)
      const level: 0 | 1 | 2 | 3 | 4 =
        frac > 0.83 ? 4 : frac > 0.64 ? 3 : frac > 0.44 ? 2 : frac > 0.25 ? 1 : 0
      const focus =
        level === 0 ? 'Quiet build window' : REPO_FOCUS_LABELS[i % REPO_FOCUS_LABELS.length]
      list.push({ index: i, level, focus })
    }
    return list
  }, [])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    let rafId = 0
    let phase = 0
    let isInView = true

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

      const barCount = 46
      const slot = canvas.width / barCount
      const midY = canvas.height / 2
      const maxAmp = soundOn ? canvas.height * 0.4 : canvas.height * 0.16

      for (let i = 0; i < barCount; i += 1) {
        const envelope = Math.sin((i / barCount) * Math.PI)
        const harmonic = Math.sin(phase + i * 0.34) * Math.cos(phase * 0.45 + i * 0.16)
        const halfH = Math.max(2.2 * dpr, Math.abs(harmonic) * maxAmp * envelope)
        const barW = Math.max(2 * dpr, slot * 0.42)
        const x = i * slot + (slot - barW) / 2

        ctx.fillStyle = soundOn ? '#e0b1cb' : '#7C7096'
        ctx.globalAlpha = soundOn ? 0.92 : 0.45
        ctx.beginPath()
        ctx.roundRect(x, midY - halfH, barW, halfH * 2, 2 * dpr)
        ctx.fill()
      }
      ctx.globalAlpha = 1

      if (!prefersReducedMotion && isInView) {
        phase += soundOn ? 0.07 : 0.014
        rafId = window.requestAnimationFrame(draw)
      }
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.some((entry) => entry.isIntersecting)
        isInView = visible
        if (visible && !prefersReducedMotion && !rafId) {
          rafId = window.requestAnimationFrame(draw)
        } else if (!visible && rafId) {
          window.cancelAnimationFrame(rafId)
          rafId = 0
        }
      },
      { threshold: 0.05 },
    )

    observer.observe(canvas)
    draw()
    return () => {
      observer.disconnect()
      if (rafId) window.cancelAnimationFrame(rafId)
    }
  }, [prefersReducedMotion, soundOn])

  return (
    <section
      id="right-now"
      aria-labelledby="right-now-heading"
      className="border-b border-[#e0b1cb]/16 px-4 py-16 sm:px-8 lg:px-12 lg:py-22"
    >
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={SCROLL_VIEWPORT}
          transition={{ duration: 0.68, ease: EDITORIAL_EASE }}
          className="mb-10 flex flex-col justify-between gap-3 sm:flex-row sm:items-end"
        >
          <div>
            <span className="meta-mono text-[#e0b1cb]">02 / Right Now</span>
            <h2
              id="right-now-heading"
              className="font-syne mt-2.5 text-3xl font-extrabold tracking-[-0.035em] text-[#F7F4FA] sm:text-4xl"
            >
              What I&apos;m building this semester.
            </h2>
          </div>
          <span className="meta-mono text-[#A99FBE]">Cairo · 2026 / 2027</span>
        </motion.div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
          {/* 1. GitHub Activity & Repo Focus Grid (7 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={SCROLL_VIEWPORT}
            transition={{ duration: 0.68, ease: EDITORIAL_EASE }}
            className="flex flex-col justify-between gap-4 rounded-2xl border border-[#e0b1cb]/16 bg-[#231942] p-5 sm:p-6 md:col-span-7"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.14em] text-[#A99FBE] uppercase">
                <GitCommitHorizontal className="h-3.5 w-3.5 text-[#e0b1cb]" />
                <span>GitHub Activity</span>
              </span>
              <a
                href={PROFILE.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="OPEN"
                className="inline-flex items-center gap-1 font-mono text-[11px] text-[#e0b1cb] transition-opacity hover:opacity-80"
              >
                <span>@janaalkot</span>
                <ArrowUpRight className="h-3 w-3" />
              </a>
            </div>

            <div className="overflow-x-auto py-1">
              <div
                className="grid w-max grid-flow-col gap-[4px]"
                style={{ gridTemplateRows: 'repeat(7, 11px)' }}
                onMouseLeave={() => setHoveredCellText('Hover cells to inspect focus')}
              >
                {heatmapCells.map((cell) => (
                  <span
                    key={cell.index}
                    onMouseEnter={() => setHoveredCellText(cell.focus)}
                    className="h-[11px] w-[11px] rounded-[2.5px] transition-transform duration-150 hover:scale-125"
                    style={{ backgroundColor: `var(--heat-${cell.level})` }}
                  />
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#A99FBE]">
              <span>Active across KBM, Eventify, and PyTorch notebooks</span>
              <span className="font-mono text-[10.5px] text-[#e0b1cb]">{hoveredCellText}</span>
            </div>
          </motion.div>

          {/* 2. Graduation Project (5 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={SCROLL_VIEWPORT}
            transition={{ duration: 0.68, delay: 0.06, ease: EDITORIAL_EASE }}
            className="flex flex-col justify-between gap-4 rounded-2xl border border-[#e0b1cb]/16 bg-[#231942] p-5 sm:p-6 md:col-span-5"
          >
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.14em] text-[#A99FBE] uppercase">
                <Cpu className="h-3.5 w-3.5 text-[#e0b1cb]" />
                <span>In Progress</span>
              </span>
              <span className="rounded-full bg-[#110D1D] px-2.5 py-0.5 font-mono text-[10px] tracking-wider text-[#e0b1cb] uppercase">
                Graduation
              </span>
            </div>

            <div>
              <h3 className="text-base font-semibold tracking-[-0.02em] text-[#F7F4FA]">
                Track-Based AI LMS × YAT
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#A99FBE]">
                Leading the backend, Docker setup, and RAG study assistant for a 5-person student
                team with YAT Learning Solutions.
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5 font-mono text-[10.5px]">
              {['FastAPI', 'RAG', 'Docker', 'PostgreSQL'].map((tag) => (
                <span
                  key={tag}
                  className="rounded-md border border-[#e0b1cb]/16 bg-[#110D1D] px-2 py-0.5 text-[#A99FBE]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>

          {/* 3. Competitive Programming (5 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={SCROLL_VIEWPORT}
            transition={{ duration: 0.68, delay: 0.1, ease: EDITORIAL_EASE }}
            className="flex flex-col justify-between gap-4 rounded-2xl border border-[#e0b1cb]/16 bg-[#231942] p-5 sm:p-6 md:col-span-5"
          >
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.14em] text-[#A99FBE] uppercase">
                <Code2 className="h-3.5 w-3.5 text-[#e0b1cb]" />
                <span>Problem Solving</span>
              </span>
              <a
                href={PROFILE.socials.codeforces}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="OPEN"
                className="inline-flex items-center gap-1 font-mono text-[11px] text-[#e0b1cb] transition-opacity hover:opacity-80"
              >
                <span>Codeforces</span>
                <ArrowUpRight className="h-3 w-3" />
              </a>
            </div>

            <div>
              <h3 className="text-base font-semibold tracking-[-0.02em] text-[#F7F4FA]">
                ICPC Helwan Representative
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#A99FBE]">
                Practicing graph algorithms, dynamic programming, and data structures on Codeforces
                (<span className="font-mono text-[#F7F4FA]">JanaAlkot</span>) in C++ and Python.
              </p>
            </div>
          </motion.div>

          {/* 4. Studio Audio & Editing Rig (7 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={SCROLL_VIEWPORT}
            transition={{ duration: 0.68, delay: 0.14, ease: EDITORIAL_EASE }}
            className="flex flex-col justify-between gap-3.5 rounded-2xl border border-[#e0b1cb]/16 bg-[#231942] p-5 sm:p-6 md:col-span-7"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-[11px] tracking-[0.14em] text-[#A99FBE] uppercase">
                Audio &amp; Editing Desk
              </span>
              <button
                id="bento-sound-btn"
                type="button"
                onClick={onToggleSound}
                className={`inline-flex min-h-8 cursor-pointer items-center gap-1.5 rounded-full border border-[#e0b1cb]/22 px-3 py-1 font-mono text-[10px] font-semibold tracking-wider uppercase transition-colors ${
                  soundOn
                    ? 'bg-[#e0b1cb] text-[#110D1D]'
                    : 'bg-[#110D1D] text-[#e0b1cb] hover:border-[#e0b1cb]/60'
                }`}
              >
                {soundOn ? <Volume2 className="h-3 w-3" /> : <VolumeX className="h-3 w-3" />}
                <span>{soundOn ? 'Mute Synth Pad' : 'Preview Synth Pad'}</span>
              </button>
            </div>

            <div className="overflow-hidden rounded-xl border border-[#e0b1cb]/16 bg-[#110D1D] px-2 py-1.5">
              <canvas
                ref={canvasRef}
                aria-label="Live audio waveform visualization"
                className="block h-12 w-full"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#A99FBE]">
              <span>Premiere Pro · After Effects · DaVinci Resolve · FL Studio</span>
              <span className="font-mono text-[10.5px]">24 FPS · 48kHz</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
