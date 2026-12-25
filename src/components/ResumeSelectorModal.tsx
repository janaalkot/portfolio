import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, FileText, X } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { TRACK_LENSES, TRACK_ORDER, type TrackLensId } from '../data/projects'
import { EDITORIAL_EASE } from '../lib/motion'

interface ResumeSelectorModalProps {
  open: boolean
  activeTrack: TrackLensId
  onClose: () => void
}

const RESUME_SUBTITLES: Record<TrackLensId, string> = {
  all: 'Full overview across backend, AI, and creative leadership',
  AI: 'RAG pipelines · PyTorch vision · DEPI ensemble ML · FastAPI',
  Software: 'ASP.NET Core (.NET 10) · Spring Boot microservices · Compilers · SQL',
  Motion: 'Premiere Pro · After Effects · DaVinci Resolve · FL Studio · 3D AI Film',
}

export function ResumeSelectorModal({
  open,
  activeTrack,
  onClose,
}: ResumeSelectorModalProps) {
  const closeBtnRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return
    const timer = window.setTimeout(() => closeBtnRef.current?.focus(), 60)
    return () => window.clearTimeout(timer)
  }, [open])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose()
          }}
          className="fixed inset-0 z-[90] flex items-center justify-center bg-black/75 p-4 backdrop-blur-md sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.97 }}
            transition={{ duration: 0.24, ease: EDITORIAL_EASE }}
            className="w-full max-w-lg overflow-hidden rounded-2xl border border-[#e0b1cb]/22 bg-[#231942] p-6 text-[#F7F4FA] shadow-[0_28px_80px_rgba(5,3,14,0.88)]"
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#e0b1cb]/16 pb-4">
              <div>
                <span className="meta-mono text-[#e0b1cb]">Tailored Resumes</span>
                <h2
                  id="resume-modal-title"
                  className="mt-1 text-lg font-semibold tracking-tight text-[#F7F4FA]"
                >
                  Pick the CV version that fits your team
                </h2>
              </div>
              <button
                ref={closeBtnRef}
                type="button"
                onClick={onClose}
                aria-label="Close resume selector"
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#e0b1cb]/18 bg-[#110D1D] text-[#A99FBE] hover:text-[#F7F4FA]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="mt-3 text-xs leading-relaxed text-[#A99FBE]">
              Each version highlights the projects and stack most relevant to that role, formatted
              for quick reading or saving as PDF.
            </p>

            <div className="mt-4 space-y-2.5">
              {TRACK_ORDER.map((trackId) => {
                const cfg = TRACK_LENSES[trackId]
                const isMatched = activeTrack === trackId
                return (
                  <a
                    key={trackId}
                    href={cfg.resumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={onClose}
                    className={`group flex items-center justify-between gap-3 rounded-xl border bg-[#110D1D] p-3.5 transition-all duration-200 hover:-translate-y-0.5 ${
                      isMatched
                        ? 'border-[#e0b1cb]/60'
                        : 'border-[#e0b1cb]/16 hover:border-[#e0b1cb]/40'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <FileText className="h-3.5 w-3.5 shrink-0 text-[#e0b1cb]" />
                        <span className="text-sm font-semibold text-[#F7F4FA]">
                          {cfg.resumeLabel}
                        </span>
                        {isMatched && (
                          <span className="rounded-full bg-[#e0b1cb] px-2 py-0.5 font-mono text-[9.5px] font-semibold text-[#110D1D] uppercase">
                            Matched
                          </span>
                        )}
                      </div>
                      <p className="mt-1 truncate font-mono text-[10.5px] text-[#A99FBE]">
                        {RESUME_SUBTITLES[trackId]}
                      </p>
                    </div>

                    <ArrowUpRight className="h-4 w-4 shrink-0 text-[#e0b1cb] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                )
              })}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
