'use client'

import { LazyMotion } from 'motion/react'

/**
 * Async-load Motion features to prevent blocking initial hydration.
 * domAnimation includes: animate, initial, exit, whileInView, whileHover, whileTap.
 * strict={true}: throws if motion.* is used instead of m.* (prevents full-bundle import).
 */
const loadFeatures = () =>
  import('motion/react').then((mod) => mod.domAnimation)

interface MotionProviderProps {
  children: React.ReactNode
}

export function MotionProvider({ children }: MotionProviderProps) {
  return (
    <LazyMotion features={loadFeatures} strict>
      {children}
    </LazyMotion>
  )
}
