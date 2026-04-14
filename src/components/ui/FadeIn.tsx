'use client'

import { m } from 'motion/react'
import { cn } from '@/lib/utils'

interface FadeInProps {
  children: React.ReactNode
  /** Delay in seconds before animation starts */
  delay?: number
  /** Direction from which element fades in */
  direction?: 'up' | 'down' | 'left' | 'right' | 'none'
  /** Additional CSS classes */
  className?: string
  /** Duration in seconds (default: 0.5) */
  duration?: number
}

const directionMap: Record<NonNullable<FadeInProps['direction']>, object> = {
  up:    { y: 20 },
  down:  { y: -20 },
  left:  { x: 20 },
  right: { x: -20 },
  none:  {},
}

/**
 * Scroll-triggered fade-in animation.
 * Wraps children in an m.div that animates once when entering the viewport.
 * Uses gentle/unhurried easing (400-600ms, easeOut) per UI-SPEC motion contract.
 *
 * Must be used inside MotionProvider (LazyMotion).
 */
export function FadeIn({
  children,
  delay = 0,
  direction = 'up',
  className,
  duration = 0.5,
}: FadeInProps) {
  return (
    <m.div
      initial={{ opacity: 0, ...directionMap[direction] }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{
        duration,
        delay,
        ease: [0.4, 0, 0.2, 1],
      }}
      className={cn(className)}
    >
      {children}
    </m.div>
  )
}
