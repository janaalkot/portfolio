import type { Variants } from 'framer-motion'

export const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const

export const SCROLL_VIEWPORT = {
  once: true,
  margin: '-80px',
} as const

export const fadeUpVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: (delay: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.72,
      delay,
      ease: EDITORIAL_EASE,
    },
  }),
}

export const maskedLineVariants: Variants = {
  hidden: { y: '110%', opacity: 0 },
  visible: (index: number = 0) => ({
    y: '0%',
    opacity: 1,
    transition: {
      duration: 0.82,
      delay: 0.08 + index * 0.09,
      ease: EDITORIAL_EASE,
    },
  }),
}
