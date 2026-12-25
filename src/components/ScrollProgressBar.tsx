import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion'

export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll()
  const prefersReducedMotion = useReducedMotion()

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  })

  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 right-0 left-0 z-[70] h-[2px] origin-left"
      style={{
        backgroundColor: 'var(--accent-active)',
        scaleX: prefersReducedMotion ? scrollYProgress : smoothProgress,
      }}
    />
  )
}
