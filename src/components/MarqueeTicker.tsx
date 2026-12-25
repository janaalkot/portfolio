import { useAnimationFrame, useReducedMotion } from 'framer-motion'
import { useRef } from 'react'

const MARQUEE_ITEMS = [
  'AI SYSTEMS',
  'FULL-STACK',
  'BACKEND',
  'DEVOPS',
  'PRODUCT MINDED',
] as const

export function MarqueeTicker() {
  const prefersReducedMotion = useReducedMotion()
  const trackRef = useRef<HTMLDivElement>(null)
  const isHoveredRef = useRef(false)
  const offsetPercentRef = useRef(0)
  const currentVelocityRef = useRef(0.0042) // % of half-track per ms

  useAnimationFrame((_, delta) => {
    if (prefersReducedMotion || !trackRef.current) return

    // Clamp delta so background tab switches never jump
    const safeDelta = Math.min(delta, 40)
    const targetVelocity = isHoveredRef.current ? 0.0012 : 0.0042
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
          <span className="font-syne text-sm font-bold tracking-[0.16em] text-[#F7F4FA]/90 uppercase sm:text-base">
            {item}
          </span>
          <span className="text-sm text-[#e0b1cb]" aria-hidden="true">
            ✦
          </span>
        </span>
      ))}
    </div>
  )

  return (
    <div
      aria-label="Core engineering disciplines"
      onMouseEnter={() => {
        isHoveredRef.current = true
      }}
      onMouseLeave={() => {
        isHoveredRef.current = false
      }}
      className="relative w-full overflow-hidden border-y border-[#e0b1cb]/[0.16] bg-[#171128] py-4 select-none"
    >
      <div
        ref={trackRef}
        className="flex w-max will-change-transform"
      >
        {/* Repeat twice per half so wide viewports never show a seam */}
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
