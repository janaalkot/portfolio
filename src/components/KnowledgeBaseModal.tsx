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
    return matched ?? KB_QA_ITEMS[3] // Default to comprehensive hire summary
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
          className="fixed inset-0 z-[90] flex items-center justify-center bg-black/72 p-4 backdrop-blur-md sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.97 }}
            transition={{ duration: 0.26, ease: EDITORIAL_EASE }}
            className="w-full max-w-xl overflow-hidden rounded-2xl hairline-border shadow-[0_28px_80px_rgba(5,3,14,0.85)]"
            style={{ backgroundColor: 'var(--bg-surface)', color: 'var(--text-primary)' }}
          >
            {/* Search Input Header */}
            <div className="flex items-center gap-3 hairline-b px-5 py-4">
              <Search className="h-4 w-4 shrink-0" style={{ color: 'var(--accent-active)' }} />
              <input
                ref={inputRef}
                id="kb-query-input"
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Ask Jana's Knowledge Base (e.g., RAG, .NET 10, Spring, Film)..."
                className="w-full bg-transparent text-sm outline-none placeholder:opacity-55"
                style={{ color: 'var(--text-primary)' }}
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close Knowledge Base modal"
                className="inline-flex h-7 items-center gap-1 rounded-md hairline-border px-2 font-mono text-[10px]"
                style={{ backgroundColor: 'var(--bg-canvas)', color: 'var(--text-muted)' }}
              >
                <span>ESC</span>
                <X className="h-3 w-3" />
              </button>
            </div>

            <div className="space-y-4 p-5">
              {/* Quick Prompt Chips */}
              <div>
                <div
                  id="kb-modal-title"
                  className="mb-2 font-mono text-[10px] tracking-[0.14em] uppercase"
                  style={{ color: 'var(--text-muted)' }}
                >
                  Indexed Prompts // Inspired by KBM RAG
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
                        className="cursor-pointer rounded-full hairline-border px-3 py-1.5 font-mono text-[11px] transition-colors"
                        style={{
                          backgroundColor: isSelected
                            ? 'var(--accent-active)'
                            : 'var(--bg-canvas)',
                          color: isSelected ? '#110D1D' : 'var(--text-muted)',
                        }}
                      >
                        {item.prompt}
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* Retrieved Answer Box */}
              <div
                className="space-y-3 rounded-xl hairline-border p-4"
                style={{ backgroundColor: 'var(--bg-canvas)' }}
              >
                <div className="flex items-center justify-between font-mono text-[10.5px]">
                  <span
                    className="inline-flex items-center gap-1.5 tracking-wider uppercase"
                    style={{ color: 'var(--accent-active)' }}
                  >
                    <Sparkles className="h-3 w-3" />
                    <span>
                      SIMILARITY {activeEntry.matchScore} ·{' '}
                      {TRACK_LENSES[activeEntry.track].shortLabel}
                    </span>
                  </span>
                  <span style={{ color: 'var(--text-faint)' }}>GROUNDED</span>
                </div>

                <p className="text-sm leading-[1.72]" style={{ color: 'var(--text-primary)' }}>
                  {activeEntry.answer}
                </p>

                <div className="pt-1">
                  <button
                    type="button"
                    onClick={() => {
                      onJumpToProject(activeEntry.relatedProjectId, activeEntry.track)
                      onClose()
                    }}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono text-[11px] font-semibold tracking-wider uppercase transition-opacity hover:opacity-90"
                    style={{ backgroundColor: 'var(--accent-active)', color: '#110D1D' }}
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
