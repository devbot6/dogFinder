'use client'

import { m, type HTMLMotionProps } from 'motion/react'
import { cn } from '@/lib/utils'
import { forwardRef } from 'react'

interface ButtonProps extends HTMLMotionProps<"button"> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'accent'
  size?: 'sm' | 'md' | 'lg'
  asChild?: boolean
}

const variantClasses = {
  // Primary — dusty mauve pill (Search Lost Dogs)
  primary: [
    'bg-primary text-white',
    'hover:bg-primary-light',
    'focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2',
  ],
  // Secondary — outlined (secondary actions)
  secondary: [
    'bg-surface text-text border border-border',
    'hover:border-primary hover:text-primary',
    'focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2',
  ],
  // Ghost — transparent with underline (nav links, inline CTAs)
  ghost: [
    'bg-transparent text-primary underline-offset-4',
    'hover:underline',
    'focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2',
  ],
  // Accent — warm amber (Report Found Dog CTA ONLY)
  accent: [
    'bg-accent text-white',
    'hover:bg-accent-light',
    'focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2',
  ],
}

const sizeClasses = {
  sm: 'px-4 py-2 text-sm min-h-[44px]',
  md: 'px-6 py-3 text-base min-h-[44px]',
  lg: 'px-8 py-4 text-lg min-h-[44px]',
}

/**
 * Base button component.
 * All variants meet WCAG 2.1 AA touch target (min 44x44px).
 * Uses Motion for subtle hover/active states.
 */
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = 'primary', size = 'md', className, children, ...props }, ref) => {
    return (
      <m.button
        ref={ref}
        whileHover={{ scale: variant === 'ghost' ? 1 : 1.01 }}
        whileTap={{ scale: 0.98 }}
        transition={{ duration: 0.15, ease: 'easeOut' }}
        className={cn(
          // Base
          'inline-flex items-center justify-center gap-2',
          'rounded-full font-sans font-semibold',
          'transition-colors duration-200',
          'cursor-pointer select-none',
          'disabled:opacity-50 disabled:pointer-events-none',
          // Variant
          variantClasses[variant],
          // Size
          sizeClasses[size],
          className,
        )}
        {...props}
      >
        {children}
      </m.button>
    )
  },
)

Button.displayName = 'Button'
