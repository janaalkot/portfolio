import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { EDITORIAL_EASE } from '../lib/motion'

export function CustomCursor() {
  const prefersReducedMotion = useReducedMotion()
  const [isFinePointer, setIsFinePointer] = useState(false)
  const [isVisible, setIsVisible] = useState(false)
  const [cursorLabel, setCursorLabel] = useState<string | null>(null)
  const [isHoveringInteractive, setIsHoveringInteractive] = useState(false)
  const [isPressed, setIsPressed] = useState(false)
  const isVisibleRef = useRef(false)
  const activeTargetRef = useRef<HTMLElement | null>(null)
  const { pathname } = useLocation()
  const [lastPathname, setLastPathname] = useState(pathname)

  if (pathname !== lastPathname) {
    setLastPathname(pathname)
    setCursorLabel(null)
    setIsHoveringInteractive(false)
  }

  const pointerX = useMotionValue(-100)
  const pointerY = useMotionValue(-100)

  const smoothX = useSpring(pointerX, { stiffness: 460, damping: 34, mass: 0.28 })
  const smoothY = useSpring(pointerY, { stiffness: 460, damping: 34, mass: 0.28 })

  useEffect(() => {
    const mediaQuery = window.matchMedia('(hover: hover) and (pointer: fine)')
    const updatePointerType = () => setIsFinePointer(mediaQuery.matches)
    updatePointerType()
    mediaQuery.addEventListener('change', updatePointerType)
    return () => mediaQuery.removeEventListener('change', updatePointerType)
  }, [])

  useEffect(() => {
    if (!isFinePointer || prefersReducedMotion) return

    const syncTarget = (target: HTMLElement | null) => {
      if (!target || !target.isConnected) {
        activeTargetRef.current = null
        setCursorLabel(null)
        setIsHoveringInteractive(false)
        return
      }

      const labeledEl = target.closest<HTMLElement>('[data-cursor]')
      if (labeledEl) {
        activeTargetRef.current = labeledEl
        const label = labeledEl.getAttribute('data-cursor')
        setCursorLabel(label && label.trim().length > 0 ? label : null)
        setIsHoveringInteractive(true)
        return
      }

      const interactiveEl = target.closest<HTMLElement>('a, button, [role="button"], [role="tab"]')
      activeTargetRef.current = interactiveEl
      setCursorLabel(null)
      setIsHoveringInteractive(Boolean(interactiveEl))
    }

    const handlePointerMove = (event: MouseEvent) => {
      pointerX.set(event.clientX)
      pointerY.set(event.clientY)
      if (!isVisibleRef.current) {
        isVisibleRef.current = true
        setIsVisible(true)
      }
      if (activeTargetRef.current && !activeTargetRef.current.isConnected) {
        const under = document.elementFromPoint(event.clientX, event.clientY) as HTMLElement | null
        syncTarget(under)
      }
    }

    const handlePointerOver = (event: MouseEvent) => {
      syncTarget(event.target as HTMLElement | null)
    }

    const handleMouseDown = () => setIsPressed(true)
    const handleMouseUp = () => {
      setIsPressed(false)
      if (activeTargetRef.current && !activeTargetRef.current.isConnected) {
        setCursorLabel(null)
        setIsHoveringInteractive(false)
      }
    }
    const resetHoverState = () => {
      activeTargetRef.current = null
      setCursorLabel(null)
      setIsHoveringInteractive(false)
      setIsPressed(false)
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        resetHoverState()
      }
    }
    const handleMouseLeaveWindow = () => {
      isVisibleRef.current = false
      setIsVisible(false)
      resetHoverState()
    }
    const handleMouseEnterWindow = () => {
      isVisibleRef.current = true
      setIsVisible(true)
    }

    window.addEventListener('mousemove', handlePointerMove, { passive: true })
    window.addEventListener('mouseover', handlePointerOver, { passive: true })
    window.addEventListener('mousedown', handleMouseDown, { passive: true })
    window.addEventListener('mouseup', handleMouseUp, { passive: true })
    window.addEventListener('keydown', handleKeyDown)
    document.documentElement.addEventListener('mouseleave', handleMouseLeaveWindow)
    document.documentElement.addEventListener('mouseenter', handleMouseEnterWindow)
    window.addEventListener('blur', resetHoverState)

    return () => {
      window.removeEventListener('mousemove', handlePointerMove)
      window.removeEventListener('mouseover', handlePointerOver)
      window.removeEventListener('mousedown', handleMouseDown)
      window.removeEventListener('mouseup', handleMouseUp)
      window.removeEventListener('keydown', handleKeyDown)
      document.documentElement.removeEventListener('mouseleave', handleMouseLeaveWindow)
      document.documentElement.removeEventListener('mouseenter', handleMouseEnterWindow)
      window.removeEventListener('blur', resetHoverState)
    }
  }, [isFinePointer, pointerX, pointerY, prefersReducedMotion])

  if (!isFinePointer || prefersReducedMotion) {
    return null
  }

  const hasLabel = Boolean(cursorLabel)

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-[95] hidden md:block"
      style={{
        x: smoothX,
        y: smoothY,
      }}
    >
      <motion.div
        initial={false}
        animate={{
          opacity: isVisible ? 1 : 0,
          scale: isPressed ? 0.9 : 1,
        }}
        transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
        className="-translate-x-1/2 -translate-y-1/2"
      >
        <AnimatePresence mode="wait">
          {hasLabel ? (
            <motion.div
              key="pill"
              initial={{ opacity: 0, scale: 0.65 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.65 }}
              transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
              className="flex items-center gap-1.5 rounded-full border border-[#110D1D]/20 bg-[#e0b1cb] px-3.5 py-1.5 shadow-[0_10px_28px_rgba(11,8,20,0.55)]"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#110D1D]" />
              <span className="font-mono text-[10px] leading-none font-semibold tracking-[0.16em] text-[#110D1D] uppercase">
                {cursorLabel}
              </span>
            </motion.div>
          ) : (
            <motion.div
              key="ring"
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{
                opacity: 1,
                scale: isHoveringInteractive ? 1.35 : 1,
              }}
              exit={{ opacity: 0, scale: 0.7 }}
              transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
              className={`flex h-7 w-7 items-center justify-center rounded-full border transition-colors duration-200 ${
                isHoveringInteractive
                  ? 'border-[#e0b1cb]/75 bg-[#e0b1cb]/14'
                  : 'border-[#e0b1cb]/40 bg-transparent'
              }`}
            >
              <span
                className={`rounded-full bg-[#e0b1cb] transition-all duration-200 ${
                  isHoveringInteractive ? 'h-1.5 w-1.5' : 'h-2 w-2'
                }`}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  )
}
