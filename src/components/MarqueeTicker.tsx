import { useAnimationFrame, useReducedMotion } from 'framer-motion'
import { useRef } from 'react'

const MARQUEE_ITEMS = [
  'RAG & APPLIED AI',
  '.NET 10 & SPRING CLOUD',
  'PYTORCH VISION',
  'MOTION & 3D FILM',
  'FL STUDIO SOUND',
  'PRODUCT CRAFT',
] as const

export function MarqueeTicker() {
  const prefersReducedMotion = useReducedMotion()
  const trackRef = useRef<HTMLDivElement>(null)
  const isHoveredRef = useRef(false)
  const offsetPercentRef = useRef(0)
  const currentVelocityRef = useRef(0.004)

  useAnimationFrame((_, delta) => {
    if (prefersReducedMotion || !trackRef.current) return

    const safeDelta = Math.min(delta, 40)
    const targetVelocity = isHoveredRef.current ? 0.0012 : 0.004
    currentVelocityRef.current += (targetVelocity - currentVelocityRef.current) * 0.08

    offsetPercentRef.current -= currentVelocityRef.current * safeDelta
    if (offsetPercentRef.current <= -50) {
      offsetPercentRef.current += 50
    }

    trackRef.current.style.transform = `translate3d(${offsetPercentRef.current}%, 0, 0)`
  })

  const renderGroup = (groupKey: string, ariaHidden?: boolean) => (
    <div
      key={groupKey}
      aria-hidden={ariaHidden}
      className="flex shrink-0 items-center gap-7 pr-7 sm:gap-10 sm:pr-10"
    >
      {MARQUEE_ITEMS.map((item, idx) => (
        <span key={`${groupKey}-${item}-${idx}`} className="inline-flex items-center gap-7 sm:gap-10">
          <span
            className="font-syne text-xs font-bold tracking-[0.16em] uppercase sm:text-sm"
            style={{ color: 'var(--text-primary)' }}
          >
            {item}
          </span>
          <span
            className="text-sm"
            style={{ color: 'var(--accent-active)' }}
            aria-hidden="true"
          >
            ✦
          </span>
        </span>
      ))}
    </div>
  )

  return (
    <div
      aria-label="Core disciplines"
      onMouseEnter={() => {
        isHoveredRef.current = true
      }}
      onMouseLeave={() => {
        isHoveredRef.current = false
      }}
      className="relative w-full overflow-hidden hairline-b py-3.5 select-none"
      style={{ backgroundColor: 'var(--bg-surface)' }}
    >
      <div ref={trackRef} className="flex w-max will-change-transform">
        <div className="flex shrink-0">
          {renderGroup('half1-a')}
          {renderGroup('half1-b', true)}
        </div>
        <div className="flex shrink-0" aria-hidden="true">
          {renderGroup('half2-a', true)}
          {renderGroup('half2-b', true)}
        </div>
      </div>
    </div>
  )
}
