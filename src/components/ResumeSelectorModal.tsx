import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, FileText, X } from 'lucide-react'
import { TRACK_LENSES, TRACK_ORDER, type TrackLensId } from '../data/projects'
import { EDITORIAL_EASE } from '../lib/motion'

interface ResumeSelectorModalProps {
  open: boolean
  activeTrack: TrackLensId
  onClose: () => void
}

const RESUME_SUBTITLES: Record<TrackLensId, string> = {
  all: 'Comprehensive overview across Backend, Applied AI & Creative Leadership',
  AI: 'RAG Pipelines · PyTorch Computer Vision · DEPI Ensemble ML · FastAPI',
  Software: 'ASP.NET Core (.NET 10) · Spring Boot Microservices · Compilers · SQL',
  Motion: 'Premiere Pro · After Effects · DaVinci Resolve · FL Studio · 3D AI Film',
}

export function ResumeSelectorModal({
  open,
  activeTrack,
  onClose,
}: ResumeSelectorModalProps) {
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
          className="fixed inset-0 z-[90] flex items-center justify-center bg-black/72 p-4 backdrop-blur-md sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.97 }}
            transition={{ duration: 0.26, ease: EDITORIAL_EASE }}
            className="w-full max-w-lg overflow-hidden rounded-2xl hairline-border p-6 shadow-[0_28px_80px_rgba(5,3,14,0.85)]"
            style={{ backgroundColor: 'var(--bg-surface)', color: 'var(--text-primary)' }}
          >
            <div className="flex items-start justify-between gap-4 hairline-b pb-4">
              <div>
                <span className="meta-mono" style={{ color: 'var(--accent-active)' }}>
                  Multi-Track Resumes
                </span>
                <h3 id="resume-modal-title" className="mt-1 text-lg font-semibold tracking-tight">
                  Choose a tailored CV edition
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close resume selector"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full hairline-border"
                style={{ backgroundColor: 'var(--bg-canvas)', color: 'var(--text-muted)' }}
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="mt-3 text-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>
              Each edition highlights the projects and skills most relevant to your team, ready to
              view or print as PDF.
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
                    className="group flex items-center justify-between gap-3 rounded-xl p-3.5 transition-all duration-200 hover:-translate-y-0.5"
                    style={{
                      backgroundColor: 'var(--bg-canvas)',
                      border: `1px solid ${
                        isMatched ? 'var(--accent-active)' : 'var(--border-hairline)'
                      }`,
                    }}
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <FileText
                          className="h-3.5 w-3.5 shrink-0"
                          style={{ color: `var(${cfg.accentCssVar})` }}
                        />
                        <span className="text-sm font-semibold">{cfg.resumeLabel}</span>
                        {isMatched && (
                          <span
                            className="rounded-full px-2 py-0.5 font-mono text-[9.5px] font-semibold uppercase"
                            style={{
                              backgroundColor: 'var(--accent-active)',
                              color: '#110D1D',
                            }}
                          >
                            Matched
                          </span>
                        )}
                      </div>
                      <p
                        className="mt-1 truncate font-mono text-[10.5px]"
                        style={{ color: 'var(--text-muted)' }}
                      >
                        {RESUME_SUBTITLES[trackId]}
                      </p>
                    </div>

                    <ArrowUpRight
                      className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      style={{ color: `var(${cfg.accentCssVar})` }}
                    />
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
