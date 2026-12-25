import { AnimatePresence, motion, useAnimationFrame, useReducedMotion } from 'framer-motion'
import { useCallback, useEffect, useRef, useState } from 'react'
import { EDITORIAL_EASE } from '../lib/motion'

interface DonatelloWalkerProps {
  onPet: (message: string) => void
}

const DONATELLO_QUOTES = [
  'Donatello approves this portfolio 🐢',
  'Donatello checked the RAG citations 🐢💜',
  'Donatello says: clean APIs and warm croissants 🐢🥐',
  'Donatello is patrolling the microservices 🐢✨',
  'Donatello clocked 24fps on the timeline 🐢🎬',
] as const

export function DonatelloWalker({ onPet }: DonatelloWalkerProps) {
  const prefersReducedMotion = useReducedMotion()
  const trackRef = useRef<HTMLDivElement>(null)
  const walkerRef = useRef<HTMLButtonElement>(null)

  const posXRef = useRef<number>(18)
  const dirRef = useRef<1 | -1>(1)
  const maxXRef = useRef<number>(280)
  const isHoveredRef = useRef<boolean>(false)
  const turboUntilRef = useRef<number>(0)

  const [facingRight, setFacingRight] = useState<boolean>(true)
  const [isHovered, setIsHovered] = useState<boolean>(false)
  const [isTurbo, setIsTurbo] = useState<boolean>(false)
  const [petCount, setPetCount] = useState<number>(0)
  const [heartBurstId, setHeartBurstId] = useState<number | null>(null)
  const turboTimerRef = useRef<number | null>(null)
  const heartTimerRef = useRef<number | null>(null)

  useEffect(() => {
    const el = trackRef.current
    if (!el) return

    const measure = () => {
      const width = el.getBoundingClientRect().width
      maxXRef.current = Math.max(48, width - 60)
      if (posXRef.current > maxXRef.current) {
        posXRef.current = maxXRef.current
      }
    }

    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  useEffect(() => {
    return () => {
      if (turboTimerRef.current) window.clearTimeout(turboTimerRef.current)
      if (heartTimerRef.current) window.clearTimeout(heartTimerRef.current)
    }
  }, [])

  useAnimationFrame((now, delta) => {
    if (prefersReducedMotion || !walkerRef.current) return
    if (isHoveredRef.current) return

    const safeDeltaSec = Math.min(delta, 48) / 1000
    const speedPxPerSec = now < turboUntilRef.current ? 105 : 28

    let nextX = posXRef.current + dirRef.current * speedPxPerSec * safeDeltaSec
    const minX = 8
    const maxX = maxXRef.current

    if (nextX >= maxX) {
      nextX = maxX
      dirRef.current = -1
      setFacingRight(false)
    } else if (nextX <= minX) {
      nextX = minX
      dirRef.current = 1
      setFacingRight(true)
    }

    posXRef.current = nextX
    walkerRef.current.style.transform = `translate3d(${nextX}px, 0, 0)`
  })

  const handleTurtleClick = useCallback(() => {
    const nextIdx = petCount % DONATELLO_QUOTES.length
    setPetCount((c) => c + 1)
    onPet(DONATELLO_QUOTES[nextIdx])

    const burst = Date.now()
    setHeartBurstId(burst)
    turboUntilRef.current = performance.now() + 3200
    setIsTurbo(true)

    if (heartTimerRef.current) window.clearTimeout(heartTimerRef.current)
    heartTimerRef.current = window.setTimeout(() => {
      setHeartBurstId(null)
    }, 1200)

    if (turboTimerRef.current) window.clearTimeout(turboTimerRef.current)
    turboTimerRef.current = window.setTimeout(() => {
      setIsTurbo(false)
    }, 3200)
  }, [onPet, petCount])

  return (
    <div className="mt-7 border-t border-[#e0b1cb]/16 pt-4">
      <div className="mb-1.5 flex items-center justify-between font-mono text-[10px] tracking-[0.13em] text-[#7C7096] uppercase">
        <span>
          DONATELLO&apos;S LANE //{' '}
          {isTurbo ? 'TURBO TROT 💜' : isHovered ? 'PAUSED · SAY HI' : 'STROLLING'}
        </span>
        <span>{petCount > 0 ? `PETS: ${String(petCount).padStart(2, '0')}` : 'TAP 🐢'}</span>
      </div>

      <div
        ref={trackRef}
        className="relative h-12 w-full overflow-hidden rounded-full border border-[#e0b1cb]/16 bg-[#110D1D] px-2"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-4 top-1/2 -translate-y-1/2 border-b border-dashed border-[#e0b1cb]/22"
        />

        <button
          ref={walkerRef}
          id="footer-turtle-easter-egg"
          type="button"
          onClick={handleTurtleClick}
          onMouseEnter={() => {
            isHoveredRef.current = true
            setIsHovered(true)
          }}
          onMouseLeave={() => {
            isHoveredRef.current = false
            setIsHovered(false)
          }}
          aria-label="Donatello the walking turtle — click to say hi"
          title="Donatello 🐢"
          style={{ transform: 'translate3d(18px, 0, 0)' }}
          className="group absolute top-1/2 left-0 -mt-5 inline-flex h-10 min-w-11 cursor-pointer items-center justify-center gap-1.5 rounded-full px-2.5 will-change-transform focus-visible:outline-offset-2"
        >
          <AnimatePresence>
            {heartBurstId && (
              <motion.span
                key={heartBurstId}
                initial={{ opacity: 0, y: 4, scale: 0.6 }}
                animate={{ opacity: 1, y: -15, scale: 1.15 }}
                exit={{ opacity: 0, y: -22, scale: 0.8 }}
                transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
                aria-hidden="true"
                className="pointer-events-none absolute -top-2 left-1/2 -translate-x-1/2 text-xs select-none"
              >
                💜
              </motion.span>
            )}
          </AnimatePresence>

          {facingRight && !prefersReducedMotion && (
            <span
              aria-hidden="true"
              className="font-mono text-[10px] tracking-widest text-[#e0b1cb]/45 select-none"
            >
              ··
            </span>
          )}

          <span
            className={`inline-block text-xl leading-none select-none transition-transform duration-200 ${
              isHovered ? 'scale-125' : isTurbo ? 'turtle-waddle-fast' : 'turtle-waddle'
            }`}
          >
            <span
              className="inline-block transition-transform duration-200"
              style={{ transform: facingRight ? 'scaleX(-1)' : 'scaleX(1)' }}
            >
              🐢
            </span>
          </span>

          {!facingRight && !prefersReducedMotion && (
            <span
              aria-hidden="true"
              className="font-mono text-[10px] tracking-widest text-[#e0b1cb]/45 select-none"
            >
              ··
            </span>
          )}
        </button>
      </div>
    </div>
  )
}
