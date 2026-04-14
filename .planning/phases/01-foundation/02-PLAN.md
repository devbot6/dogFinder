---
plan: "02"
phase: "01"
wave: 2
title: "Design System & Global Styles"
objective: "Implement the soft dusk color palette in Tailwind v4 @theme, configure Google Fonts (Playfair Display + Inter) via next/font, and create the Motion provider for animation."
depends_on: ["01"]
files_modified:
  - "src/app/globals.css"
  - "src/lib/fonts.ts"
  - "src/components/providers/MotionProvider.tsx"
  - "src/components/ui/FadeIn.tsx"
autonomous: true
requirements_addressed: [DESN-01, DESN-04]
---

# Plan 02 — Design System & Global Styles

## Objective

Implement the complete design system from UI-SPEC.md: soft dusk palette tokens in `@theme`, typography scale, animation tokens, and shadow definitions. Configure Google Fonts via `next/font`. Create the `MotionProvider` (LazyMotion wrapper) and the `FadeIn` scroll-reveal component used throughout the app.

## Context

All color tokens, typography, spacing, and animation specs come from `01-UI-SPEC.md` and `01-RESEARCH.md`. Use exact HSL values — do not approximate.

---

## Tasks

<task id="2.1" title="Implement soft dusk @theme tokens in globals.css">
<action>
Replace `src/app/globals.css` entirely with the complete design system. The file must:
1. Import Tailwind v4 with `@import "tailwindcss";`
2. Define ALL color, typography, animation, and shadow tokens in `@theme`
3. Set CSS base styles (body defaults, selection color, scrollbar)

Full file content:

```css
@import "tailwindcss";

@theme {
  /* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
     SOFT DUSK COLOR PALETTE
  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */

  /* Primary — Dusty rose / mauve */
  --color-primary:          hsl(340 28% 52%);
  --color-primary-light:    hsl(340 30% 70%);
  --color-primary-dark:     hsl(340 28% 38%);
  --color-primary-subtle:   hsl(340 28% 52% / 0.08);

  /* Secondary — Dusty lavender */
  --color-secondary:        hsl(262 22% 58%);
  --color-secondary-light:  hsl(262 25% 74%);
  --color-secondary-dark:   hsl(262 22% 42%);

  /* Accent — Warm amber (reserved: Report Found Dog CTA only) */
  --color-accent:           hsl(38 68% 58%);
  --color-accent-light:     hsl(38 70% 74%);

  /* Backgrounds — warm light theme */
  --color-bg:               hsl(30 18% 97%);
  --color-bg-subtle:        hsl(28 16% 94%);
  --color-surface:          hsl(0 0% 100%);
  --color-surface-raised:   hsl(28 14% 98%);

  /* Text */
  --color-text:             hsl(220 20% 14%);
  --color-text-muted:       hsl(220 12% 46%);
  --color-text-subtle:      hsl(220 10% 64%);

  /* Borders */
  --color-border:           hsl(28 14% 88%);
  --color-border-subtle:    hsl(28 12% 92%);

  /* Functional */
  --color-success:          hsl(152 40% 42%);
  --color-warning:          hsl(38 80% 52%);
  --color-error:            hsl(0 60% 52%);

  /* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
     TYPOGRAPHY
  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */

  /* Injected by next/font — mapped here */
  --font-sans:   var(--font-inter);
  --font-serif:  var(--font-playfair);

  /* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
     MOTION / ANIMATION
  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */

  --ease-soft: cubic-bezier(0.4, 0, 0.2, 1);

  --animate-fade-in:   fade-in 0.5s var(--ease-soft) both;
  --animate-slide-up:  slide-up 0.5s var(--ease-soft) both;

  /* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
     SHADOWS (warm-tinted)
  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */

  --shadow-warm-sm:    0 2px 8px  hsl(340 28% 52% / 0.08);
  --shadow-warm:       0 4px 24px hsl(340 28% 52% / 0.12);
  --shadow-warm-lg:    0 8px 48px hsl(340 28% 52% / 0.16);
  --shadow-warm-glow:  0 0  32px  hsl(340 28% 52% / 0.28);
}

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   KEYFRAMES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */

@keyframes fade-in {
  from { opacity: 0; }
  to   { opacity: 1; }
}

@keyframes slide-up {
  from { opacity: 0; transform: translateY(20px); }
  to   { opacity: 1; transform: translateY(0); }
}

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   BASE STYLES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */

html {
  scroll-behavior: smooth;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

body {
  background-color: var(--color-bg);
  color: var(--color-text);
  font-family: var(--font-sans, ui-sans-serif, system-ui, sans-serif);
}

/* Focus rings — consistent with UI-SPEC */
:focus-visible {
  outline: 2px solid var(--color-primary);
  outline-offset: 2px;
}

/* Text selection — warm brand color */
::selection {
  background-color: hsl(340 28% 52% / 0.15);
  color: var(--color-primary-dark);
}

/* Skip navigation — accessibility */
.skip-nav {
  position: absolute;
  top: -9999px;
  left: 0;
  z-index: 9999;
  padding: 0.5rem 1rem;
  background: var(--color-primary);
  color: white;
  font-size: 0.875rem;
  font-weight: 600;
  border-radius: 0 0 0.5rem 0;
  text-decoration: none;
}

.skip-nav:focus {
  top: 0;
}
```
</action>
<read_first>
- `src/app/globals.css` (current content — will be replaced)
- `.planning/phases/01-foundation/01-UI-SPEC.md` (Color section, Motion Contract section)
- `.planning/phases/01-foundation/01-RESEARCH.md` (Color System — Soft Dusk Palette section)
</read_first>
<acceptance_criteria>
- `src/app/globals.css` line 1 is `@import "tailwindcss";`
- `src/app/globals.css` contains `--color-primary:` with HSL value
- `src/app/globals.css` contains `--color-bg:` with HSL value
- `src/app/globals.css` contains `--color-accent:` with HSL value
- `src/app/globals.css` contains `--font-sans: var(--font-inter)`
- `src/app/globals.css` contains `--font-serif: var(--font-playfair)`
- `src/app/globals.css` contains `--shadow-warm-glow:`
- `src/app/globals.css` contains `@keyframes fade-in`
- `src/app/globals.css` contains `.skip-nav`
- `npm run build` exits with code 0
</acceptance_criteria>
</task>

<task id="2.2" title="Configure Google Fonts with next/font">
<action>
Create `src/lib/fonts.ts` that exports configured Inter and Playfair Display fonts with CSS variable names that match the `@theme` tokens.

Create file `src/lib/fonts.ts`:

```typescript
import { Inter, Playfair_Display } from 'next/font/google'

/**
 * Inter — humanist sans-serif for UI, body, and labels.
 * Self-hosted at build time via next/font (zero runtime Google requests).
 * CSS variable: --font-inter → mapped to --font-sans in @theme
 */
export const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
  // Include all weights needed by UI-SPEC typography table
  weight: ['400', '500', '600'],
})

/**
 * Playfair Display — editorial serif for display, h1, h2, h3, and italic callouts.
 * CSS variable: --font-playfair → mapped to --font-serif in @theme
 */
export const playfairDisplay = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
  // Normal + italic for emotional callout text (UI-SPEC: "italic callout" role)
  style: ['normal', 'italic'],
  weight: ['400', '600', '700'],
})
```

Then update `src/app/layout.tsx` to apply the font variables to the `<html>` element. Read the current layout.tsx first, then update the className to include both font variables:

```typescript
import type { Metadata, Viewport } from 'next'
import { inter, playfairDisplay } from '@/lib/fonts'
import './globals.css'

export const metadata: Metadata = {
  title: 'FindMyDog — Help Reunite Lost Dogs with Their Families',
  description:
    'Search thousands of lost and found dog listings near you. Report a lost or found dog and help reunite pets with their families.',
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${playfairDisplay.variable}`}
    >
      <body>
        <a href="#main-content" className="skip-nav">
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  )
}
```
</action>
<read_first>
- `src/app/layout.tsx` (current content — will be updated)
- `src/lib/fonts.ts` (does not exist yet)
- `.planning/phases/01-foundation/01-RESEARCH.md` (Typography & Fonts section)
- `.planning/phases/01-foundation/01-UI-SPEC.md` (Typography table)
</read_first>
<acceptance_criteria>
- `src/lib/fonts.ts` exists
- `src/lib/fonts.ts` contains `variable: '--font-inter'`
- `src/lib/fonts.ts` contains `variable: '--font-playfair'`
- `src/lib/fonts.ts` contains `style: ['normal', 'italic']` for Playfair
- `src/app/layout.tsx` contains `${inter.variable}` in html className
- `src/app/layout.tsx` contains `${playfairDisplay.variable}` in html className
- `src/app/layout.tsx` contains `metadata` export with title `FindMyDog`
- `src/app/layout.tsx` contains `viewport` export with `maximumScale: 1`
- `src/app/layout.tsx` contains `<a href="#main-content" className="skip-nav"`
- `npx tsc --noEmit` exits with code 0
</acceptance_criteria>
</task>

<task id="2.3" title="Create MotionProvider (LazyMotion wrapper)">
<action>
Create the Motion provider that wraps the app. Uses `LazyMotion` with async feature loading for optimal bundle size.

Create file `src/components/providers/MotionProvider.tsx`:

```tsx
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
```

Then update `src/app/layout.tsx` body to wrap children with MotionProvider:

```tsx
// Inside RootLayout body:
<body>
  <a href="#main-content" className="skip-nav">
    Skip to main content
  </a>
  <MotionProvider>
    {children}
  </MotionProvider>
</body>
```

Import MotionProvider at top of layout.tsx:
```tsx
import { MotionProvider } from '@/components/providers/MotionProvider'
```
</action>
<read_first>
- `src/app/layout.tsx` (current state after task 2.2)
- `.planning/phases/01-foundation/01-RESEARCH.md` (Motion 12 Setup section — LazyMotion Provider)
</read_first>
<acceptance_criteria>
- `src/components/providers/MotionProvider.tsx` exists
- File contains `'use client'` as first line
- File contains `LazyMotion` import from `'motion/react'`
- File contains `const loadFeatures = () => import('motion/react').then`
- File contains `strict>` on LazyMotion
- `src/app/layout.tsx` imports `MotionProvider` from `'@/components/providers/MotionProvider'`
- `src/app/layout.tsx` contains `<MotionProvider>` wrapping `{children}`
- `npx tsc --noEmit` exits with code 0
</acceptance_criteria>
</task>

<task id="2.4" title="Create FadeIn scroll-reveal component">
<action>
Create the reusable `FadeIn` scroll-reveal wrapper used throughout the app. Uses `m.div` with `whileInView` and `viewport={{ once: true }}`.

Create file `src/components/ui/FadeIn.tsx`:

```tsx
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
```
</action>
<read_first>
- `.planning/phases/01-foundation/01-RESEARCH.md` (Scroll Reveal Pattern section)
- `.planning/phases/01-foundation/01-UI-SPEC.md` (Motion Contract section, Animation Inventory table)
- `src/lib/utils.ts` (cn() helper)
</read_first>
<acceptance_criteria>
- `src/components/ui/FadeIn.tsx` exists
- File contains `'use client'` as first line
- File contains `import { m } from 'motion/react'`
- File contains `whileInView={{ opacity: 1, x: 0, y: 0 }}`
- File contains `viewport={{ once: true, margin: '-50px' }}`
- File contains `ease: [0.4, 0, 0.2, 1]`
- File exports `FadeIn` as named export
- `npx tsc --noEmit` exits with code 0
</acceptance_criteria>
</task>

<task id="2.5" title="Create Button UI component">
<action>
Create the base `Button` component with primary, secondary, ghost, and accent variants matching UI-SPEC.

Create file `src/components/ui/Button.tsx`:

```tsx
'use client'

import { m } from 'motion/react'
import { cn } from '@/lib/utils'
import { type ButtonHTMLAttributes, forwardRef } from 'react'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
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
```
</action>
<read_first>
- `.planning/phases/01-foundation/01-UI-SPEC.md` (Color section — accent reservation rules, Copywriting Contract — CTA copy)
- `src/lib/utils.ts` (cn() helper)
</read_first>
<acceptance_criteria>
- `src/components/ui/Button.tsx` exists
- File contains `'use client'` as first line
- File contains `variant?: 'primary' | 'secondary' | 'ghost' | 'accent'`
- File contains `min-h-[44px]` in size classes (touch target enforcement)
- File contains `rounded-full` (pill shape per UI-SPEC)
- File contains `bg-primary text-white` for primary variant
- File contains `bg-accent text-white` for accent variant
- File exports `Button` as named export
- `npx tsc --noEmit` exits with code 0
</acceptance_criteria>
</task>

---

## Verification

```bash
# TypeScript — zero errors
npx tsc --noEmit

# All key files exist
Test-Path src/app/globals.css; Test-Path src/lib/fonts.ts; Test-Path src/components/providers/MotionProvider.tsx; Test-Path src/components/ui/FadeIn.tsx; Test-Path src/components/ui/Button.tsx

# @theme tokens present
Select-String -Path src/app/globals.css -Pattern "--color-primary:" | Select-Object -First 1

# Font variables match @theme
Select-String -Path src/app/globals.css -Pattern "--font-sans: var\(--font-inter\)"
Select-String -Path src/app/globals.css -Pattern "--font-serif: var\(--font-playfair\)"

# LazyMotion strict mode
Select-String -Path src/components/providers/MotionProvider.tsx -Pattern "strict"

# FadeIn uses once: true
Select-String -Path src/components/ui/FadeIn.tsx -Pattern "once: true"

# Build passes
npm run build
```

## must_haves

- [ ] `globals.css` has all soft dusk @theme tokens with correct HSL values
- [ ] `--font-sans` and `--font-serif` mapped to `next/font` CSS variables
- [ ] `layout.tsx` applies both font variables to `<html>` element
- [ ] `layout.tsx` has correct `<title>` and `<meta description>` from UI-SPEC
- [ ] `layout.tsx` has `viewport` export with `maximumScale: 1`
- [ ] `layout.tsx` has skip-nav link for accessibility
- [ ] `MotionProvider` uses `LazyMotion` with async `loadFeatures` and `strict`
- [ ] `FadeIn` uses `whileInView` with `once: true` and `margin: '-50px'`
- [ ] `Button` has `min-h-[44px]` in ALL size variants (touch target)
- [ ] `npm run build` passes without errors
