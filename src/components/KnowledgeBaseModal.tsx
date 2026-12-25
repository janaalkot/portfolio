import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Search, Sparkles, X } from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'
import {
  KB_QA_ITEMS,
  TRACK_LENSES,
  type KnowledgeBaseEntry,
  type TrackLensId,
} from '../data/projects'
import { EDITORIAL_EASE } from '../lib/motion'

interface KnowledgeBaseModalProps {
  open: boolean
  onClose: () => void
  onJumpToProject: (projectId: string, track: TrackLensId) => void
}

export function KnowledgeBaseModal({
  open,
  onClose,
  onJumpToProject,
}: KnowledgeBaseModalProps) {
  const [query, setQuery] = useState('')
  const [selectedId, setSelectedId] = useState<string>(KB_QA_ITEMS[0].id)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (open) {
      const t = window.setTimeout(() => {
        inputRef.current?.focus()
      }, 60)
      return () => window.clearTimeout(t)
    }
  }, [open])

  const activeEntry = useMemo<KnowledgeBaseEntry>(() => {
    const trimmed = query.trim().toLowerCase()
    if (!trimmed) {
      return KB_QA_ITEMS.find((item) => item.id === selectedId) ?? KB_QA_ITEMS[0]
    }
    const matched = KB_QA_ITEMS.find(
      (item) =>
        item.prompt.toLowerCase().includes(trimmed) ||
        item.keywords.some((kw) => trimmed.includes(kw) || kw.includes(trimmed)),
    )
    return matched ?? KB_QA_ITEMS[3]
  }, [query, selectedId])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="kb-modal-title"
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
            className="w-full max-w-xl overflow-hidden rounded-2xl border border-[#e0b1cb]/22 bg-[#231942] text-[#F7F4FA] shadow-[0_28px_80px_rgba(5,3,14,0.88)]"
          >
            <div className="flex items-center gap-3 border-b border-[#e0b1cb]/16 px-5 py-4">
              <Search className="h-4 w-4 shrink-0 text-[#e0b1cb]" />
              <input
                ref={inputRef}
                id="kb-query-input"
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search skills or topics (e.g., RAG, .NET 10, Spring, Film)..."
                className="w-full bg-transparent text-sm text-[#F7F4FA] outline-none placeholder:text-[#A99FBE]/65"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close search dialog"
                className="inline-flex h-8 items-center gap-1 rounded-md border border-[#e0b1cb]/18 bg-[#110D1D] px-2.5 font-mono text-[10px] text-[#A99FBE] hover:text-[#F7F4FA]"
              >
                <span>ESC</span>
                <X className="h-3 w-3" />
              </button>
            </div>

            <div className="space-y-4 p-5">
              <div>
                <div
                  id="kb-modal-title"
                  className="mb-2 font-mono text-[10px] tracking-[0.14em] text-[#A99FBE] uppercase"
                >
                  Quick Questions // Inspired by KBM RAG
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {KB_QA_ITEMS.map((item) => {
                    const isSelected = activeEntry.id === item.id
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          setQuery('')
                          setSelectedId(item.id)
                        }}
                        className={`min-h-9 cursor-pointer rounded-full border px-3 py-1.5 font-mono text-[11px] transition-colors ${
                          isSelected
                            ? 'border-[#e0b1cb] bg-[#e0b1cb] font-semibold text-[#110D1D]'
                            : 'border-[#e0b1cb]/16 bg-[#110D1D] text-[#A99FBE] hover:text-[#F7F4FA]'
                        }`}
                      >
                        {item.prompt}
                      </button>
                    )
                  })}
                </div>
              </div>

              <div className="space-y-3 rounded-xl border border-[#e0b1cb]/16 bg-[#110D1D] p-4">
                <div className="flex items-center justify-between font-mono text-[10.5px]">
                  <span className="inline-flex items-center gap-1.5 tracking-wider text-[#e0b1cb] uppercase">
                    <Sparkles className="h-3 w-3" />
                    <span>
                      MATCH {activeEntry.matchScore} ·{' '}
                      {TRACK_LENSES[activeEntry.track].shortLabel}
                    </span>
                  </span>
                  <span className="text-[#7C7096]">INDEXED</span>
                </div>

                <p className="text-sm leading-[1.72] text-[#F7F4FA]">{activeEntry.answer}</p>

                <div className="pt-1">
                  <button
                    type="button"
                    onClick={() => {
                      onJumpToProject(activeEntry.relatedProjectId, activeEntry.track)
                      onClose()
                    }}
                    className="inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-full bg-[#e0b1cb] px-4 py-1.5 font-mono text-[11px] font-semibold tracking-wider text-[#110D1D] uppercase transition-colors hover:bg-[#edd2e2]"
                  >
                    <span>{activeEntry.relatedProjectLabel}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
