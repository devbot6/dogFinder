---
plan: "04"
phase: "01"
wave: 3
title: "Homepage Sections — Hero, Quick Actions, Trust Signals"
objective: "Build the three homepage sections: full-bleed emotional Hero, three-card Quick Actions strip, and animated Trust Signals stats row."
depends_on: ["02"]
files_modified:
  - "src/components/sections/Hero.tsx"
  - "src/components/sections/QuickActions.tsx"
  - "src/components/sections/TrustSignals.tsx"
  - "src/components/ui/Card.tsx"
autonomous: true
requirements_addressed: [MOBI-01, MOBI-02, MOBI-03, MOBI-04, DESN-01, DESN-02, DESN-04]
---

# Plan 04 — Homepage Sections: Hero, Quick Actions, Trust Signals

## Objective

Build three homepage sections that deliver the emotional, hopeful editorial experience from user discussions. This plan runs in **parallel with Plan 03** — both depend only on Plan 02.

- **Hero:** Full-bleed dog photography, large serif headline, search CTA, emotional warmth
- **QuickActions:** 3 animated cards (Search / Report Lost / Report Found) with hover lift
- **TrustSignals:** Animated count-up stats showing community scale

## Context

All copy, colors, animations, and layout from UI-SPEC.md must be followed exactly. Images use `next/image` with `priority` (hero) and `placeholder="blur"` (all). Component animations use `m.*` inside `MotionProvider` which is in the root layout.

---

## Tasks

<task id="4.1" title="Create Card UI component">
<action>
Create reusable `Card` with hover lift + warm glow animation. Used by QuickActions and future phases.

Create `src/components/ui/Card.tsx`:

```tsx
'use client'

import { m } from 'motion/react'
import { cn } from '@/lib/utils'

interface CardProps {
  children: React.ReactNode
  className?: string
  /** Enable hover lift + glow animation */
  interactive?: boolean
}

/**
 * Base card with layered premium surface (UI-SPEC: "Layered premium surfaces").
 * Interactive variant adds soft lift + warm shadow glow on hover.
 */
export function Card({ children, className, interactive = false }: CardProps) {
  const baseClasses = cn(
    'bg-surface rounded-2xl border border-border',
    'shadow-[var(--shadow-warm-sm)]',
    className,
  )

  if (!interactive) {
    return <div className={baseClasses}>{children}</div>
  }

  return (
    <m.div
      whileHover={{
        y: -4,
        boxShadow: 'var(--shadow-warm-lg)',
      }}
      transition={{ duration: 0.2, ease: 'easeOut' }}
      className={baseClasses}
    >
      {children}
    </m.div>
  )
}
```
</action>
<read_first>
- `.planning/phases/01-foundation/01-UI-SPEC.md` (Shadows section, Animation Inventory — Card hover)
- `src/lib/utils.ts` (cn() helper)
</read_first>
<acceptance_criteria>
- `src/components/ui/Card.tsx` exists
- File contains `'use client'` as first line
- File contains `interactive?: boolean` prop
- File contains `whileHover` with `y: -4`
- File contains `boxShadow: 'var(--shadow-warm-lg)'` in whileHover
- File contains `rounded-2xl border border-border`
- `npx tsc --noEmit` exits with code 0
</acceptance_criteria>
</task>

<task id="4.2" title="Create Hero section">
<action>
Create `src/components/sections/Hero.tsx`. The hero is a full-bleed emotional section with:
- Full-viewport dog photography (`next/image` with `priority`)
- Dual-layer gradient overlay (left dark → transparent for text legibility)
- Large serif headline with italic accent word
- Subhead in sans
- Primary "Search Lost Dogs" CTA + ghost secondary link
- Entrance animation (hero text fades/slides up on mount)
- Trust micro-stat below CTAs

**IMPORTANT:** Hero height must be `min-h-[90vh] md:min-h-screen` to push content below fold. The fixed header (~80px) is accounted for with `pt-20` on the content area.

```tsx
'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Search } from 'lucide-react'
import { m } from 'motion/react'
import { Button } from '@/components/ui/Button'

export function Hero() {
  return (
    <section
      className="relative min-h-[90vh] md:min-h-screen flex items-center"
      aria-label="Hero — Find and report lost dogs"
    >
      {/* Full-bleed hero image */}
      <Image
        src="/images/hero-dog.jpg"
        alt="A golden retriever running joyfully through a sunlit meadow"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
        placeholder="blur"
        blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAAIAAoDASIAAhEBAxEB/8QAFgABAQEAAAAAAAAAAAAAAAAABgUH/8QAIhAAAQMEAgMAAAAAAAAAAAAAAQIDBAAFERIhMUH/xAAVAQEBAAAAAAAAAAAAAAAAAAAFBv/EABcRAQEBAQAAAAAAAAAAAAAAAAEAAxH/2gAMAwEAAhEDEQA/ALi3DRnMEzHUXjI5Mfua5XEgaSBs+fSqD2/QpEWG3GYfkOJShIyVKOAB+aVPVBDQqc+oJSlGSSTgADJJ/9k="
      />

      {/* Gradient overlay — dark left → transparent right */}
      <div
        className="absolute inset-0 bg-gradient-to-r from-text/75 via-text/40 to-transparent"
        aria-hidden="true"
      />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 lg:px-16 pt-20 md:pt-24">
        <div className="max-w-xl lg:max-w-2xl">

          {/* Eyebrow tag */}
          <m.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1, ease: [0.4, 0, 0.2, 1] }}
          >
            <span className="inline-flex items-center gap-1.5 text-xs font-sans font-semibold uppercase tracking-widest text-white/70 mb-6">
              <span aria-hidden="true">🐾</span>
              Lost &amp; Found Dogs
            </span>
          </m.div>

          {/* H1 — large serif headline */}
          <m.h1
            className="font-serif font-bold text-5xl md:text-7xl lg:text-8xl text-white leading-[1.1] mb-6"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.4, 0, 0.2, 1] }}
          >
            Help us find{' '}
            <em className="italic text-primary-light not-italic">them</em>
          </m.h1>

          {/* Subhead */}
          <m.p
            className="font-sans text-lg md:text-xl text-white/80 leading-relaxed mb-8 max-w-lg"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.35, ease: [0.4, 0, 0.2, 1] }}
          >
            Every minute matters. Search our database of lost and found dogs
            in your area — and help bring families back together.
          </m.p>

          {/* CTA group */}
          <m.div
            className="flex flex-col sm:flex-row items-start sm:items-center gap-4"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5, ease: [0.4, 0, 0.2, 1] }}
          >
            <Button variant="primary" size="lg" asChild>
              <Link href="/search" className="flex items-center gap-2">
                <Search className="h-5 w-5" aria-hidden="true" />
                Search Lost Dogs
              </Link>
            </Button>

            <Link
              href="/report/found"
              className="text-white/90 font-sans font-medium text-base underline-offset-4 hover:underline hover:text-white transition-colors min-h-[44px] inline-flex items-center focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-transparent rounded"
            >
              Report a Dog You Found →
            </Link>
          </m.div>

          {/* Trust micro-stat */}
          <m.p
            className="mt-8 text-sm font-sans text-white/60"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.7 }}
          >
            Over{' '}
            <strong className="text-white/90 font-semibold">3,200 dogs</strong>{' '}
            reunited with their families
          </m.p>
        </div>
      </div>
    </section>
  )
}
```

**Image placeholder note:** The `blurDataURL` above is a minimal valid base64 JPEG placeholder. The actual `/images/hero-dog.jpg` image must be placed in `public/images/`. For development, create `public/images/` and add a placeholder image (e.g., download a royalty-free dog photo or use a gradient placeholder at 1920×1080px).
</action>
<read_first>
- `.planning/phases/01-foundation/01-UI-SPEC.md` (Hero Section full spec, Copywriting Contract)
- `.planning/phases/01-foundation/01-RESEARCH.md` (Core Web Vitals Strategy — LCP section)
- `src/components/ui/Button.tsx` (Button component)
</read_first>
<acceptance_criteria>
- `src/components/sections/Hero.tsx` exists
- File contains `'use client'` as first line
- File contains `<Image` with `priority` prop (no lazy loading on hero)
- File contains `placeholder="blur"` on hero Image
- File contains `fill` prop on hero Image (not width/height)
- File contains `aria-label` on `<section>` element
- File contains heading text `Help us find` with `<em` italic accent
- File contains primary CTA text `Search Lost Dogs`
- File contains ghost link `Report a Dog You Found →`
- File contains entrance animations (`initial={{ opacity: 0` + `animate={{ opacity: 1`)
- File contains `min-h-[44px]` on ghost CTA link
- File contains `bg-gradient-to-r from-text/75` overlay
- `npx tsc --noEmit` exits with code 0
</acceptance_criteria>
</task>

<task id="4.3" title="Create public/images directory with hero placeholder">
<action>
Create the `public/images/` directory and add a placeholder image for the hero during development. The hero image is required for `next/image` to not throw a 404.

Option A (recommended): Download a royalty-free dog image. Use PowerShell to create directory:
```powershell
New-Item -ItemType Directory -Path "public/images" -Force
```

Then the executor must place a dog image at `public/images/hero-dog.jpg`. Acceptable sources:
- Unsplash (free, no attribution required): `https://unsplash.com/photos/golden-retriever`
- Download via browser and save to `public/images/hero-dog.jpg`
- Minimum size: 1280×720px for the placeholder to look reasonable

If downloading is not possible in this execution environment, create a gradient SVG placeholder instead at `public/images/hero-dog.jpg` — Next.js will serve it. As a last resort, use a solid-color JPEG placeholder file.

**Also update Hero.tsx** to add a fallback for missing image: add `onError` to show gradient background if image fails.
</action>
<read_first>
- `.planning/phases/01-foundation/01-RESEARCH.md` (Core Web Vitals Strategy — blur placeholder section)
- `src/components/sections/Hero.tsx` (just created — verify src path matches)
</read_first>
<acceptance_criteria>
- `public/images/` directory exists
- `public/images/hero-dog.jpg` file exists (any valid JPEG/PNG/WebP)
- `npm run build` exits with code 0 (no missing image error)
- Dev server starts without 404 on hero image
</acceptance_criteria>
</task>

<task id="4.4" title="Create QuickActions section">
<action>
Create `src/components/sections/QuickActions.tsx`. Three cards (Search / Report Lost / Report Found) with staggered FadeIn animation and card hover lift.

```tsx
import Link from 'next/link'
import { Search, Heart, Dog } from 'lucide-react'
import { FadeIn } from '@/components/ui/FadeIn'
import { Card } from '@/components/ui/Card'
import { cn } from '@/lib/utils'

interface ActionCard {
  icon: React.ComponentType<{ className?: string }>
  iconColor: string
  headline: string
  body: string
  cta: string
  href: string
  variant: 'primary' | 'accent'
}

const actions: ActionCard[] = [
  {
    icon: Search,
    iconColor: 'text-primary',
    headline: 'Find a Lost Dog',
    body: 'Search our database of reported missing dogs near you.',
    cta: 'Start searching →',
    href: '/search',
    variant: 'primary',
  },
  {
    icon: Heart,
    iconColor: 'text-primary',
    headline: 'Report Your Dog Lost',
    body: 'Create a listing so your community can help find them.',
    cta: 'Report lost dog →',
    href: '/report/lost',
    variant: 'primary',
  },
  {
    icon: Dog,
    iconColor: 'text-accent',
    headline: 'Found a Dog?',
    body: 'Report a found dog and help reunite them with their family.',
    cta: 'Report found dog →',
    href: '/report/found',
    variant: 'accent',
  },
]

export function QuickActions() {
  return (
    <section
      className="py-16 md:py-24 bg-bg"
      aria-labelledby="quick-actions-heading"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-16">

        {/* Section heading — visually hidden, for accessibility */}
        <h2
          id="quick-actions-heading"
          className="sr-only"
        >
          What would you like to do?
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {actions.map((action, index) => (
            <FadeIn key={action.href} delay={index * 0.1} direction="up">
              <Card interactive className="p-8 h-full">
                <div className="flex flex-col h-full">
                  {/* Icon */}
                  <div className="mb-6">
                    <action.icon
                      className={cn('h-12 w-12', action.iconColor)}
                      aria-hidden="true"
                    />
                  </div>

                  {/* Headline */}
                  <h3 className="font-serif font-semibold text-2xl text-text mb-3">
                    {action.headline}
                  </h3>

                  {/* Body */}
                  <p className="font-sans text-base text-text-muted leading-relaxed mb-6 flex-grow">
                    {action.body}
                  </p>

                  {/* CTA link */}
                  <Link
                    href={action.href}
                    className={cn(
                      'text-sm font-sans font-semibold inline-flex items-center',
                      'min-h-[44px]',
                      'underline-offset-4 hover:underline transition-colors',
                      'focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 rounded',
                      action.variant === 'accent'
                        ? 'text-accent hover:text-accent-light'
                        : 'text-primary hover:text-primary-dark',
                    )}
                    aria-label={`${action.cta} — ${action.headline}`}
                  >
                    {action.cta}
                  </Link>
                </div>
              </Card>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}
```
</action>
<read_first>
- `.planning/phases/01-foundation/01-UI-SPEC.md` (Quick Actions Strip section — copy table, card specs)
- `src/components/ui/Card.tsx` (Card component with interactive prop)
- `src/components/ui/FadeIn.tsx` (FadeIn with delay prop)
</read_first>
<acceptance_criteria>
- `src/components/sections/QuickActions.tsx` exists
- File does NOT contain `'use client'` (server component — animations via FadeIn child components)
- File contains `aria-labelledby="quick-actions-heading"`
- File contains `h2` with `id="quick-actions-heading"`
- File contains all three action cards: Search, Heart, Dog icons
- File contains `FadeIn` with staggered `delay={index * 0.1}`
- File contains `Card` with `interactive` prop
- File contains `min-h-[44px]` on CTA links
- File contains amber CTA text for "Found a Dog" card (`text-accent`)
- `npx tsc --noEmit` exits with code 0
</acceptance_criteria>
</task>

<task id="4.5" title="Create TrustSignals section">
<action>
Create `src/components/sections/TrustSignals.tsx`. Four animated stats with count-up animation on viewport entry. Background uses `bg-bg-subtle` for visual separation.

```tsx
'use client'

import { useEffect, useRef, useState } from 'react'
import { m } from 'motion/react'
import { FadeIn } from '@/components/ui/FadeIn'

interface Stat {
  value: number
  suffix: string
  label: string
}

const stats: Stat[] = [
  { value: 12400, suffix: '+', label: 'dogs in our database' },
  { value: 3200,  suffix: '+', label: 'reunited with families' },
  { value: 840,   suffix: '',  label: 'active searches today' },
  { value: 280,   suffix: '+', label: 'cities and towns covered' },
]

interface CountUpProps {
  target: number
  suffix: string
  duration?: number
}

function CountUp({ target, suffix, duration = 2000 }: CountUpProps) {
  const [count, setCount] = useState(0)
  const [started, setStarted] = useState(false)
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !started) {
          setStarted(true)
          observer.disconnect()

          const startTime = performance.now()
          const animate = (now: number) => {
            const elapsed = now - startTime
            const progress = Math.min(elapsed / duration, 1)
            // Ease-out quad
            const eased = 1 - Math.pow(1 - progress, 2)
            setCount(Math.floor(eased * target))
            if (progress < 1) requestAnimationFrame(animate)
            else setCount(target)
          }
          requestAnimationFrame(animate)
        }
      },
      { threshold: 0.5 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [target, duration, started])

  return (
    <span ref={ref} aria-label={`${target.toLocaleString()}${suffix}`}>
      {count.toLocaleString()}
      {suffix}
    </span>
  )
}

export function TrustSignals() {
  return (
    <section
      className="py-16 md:py-20 bg-bg-subtle"
      aria-labelledby="trust-signals-heading"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-16">

        <FadeIn direction="up">
          <h2
            id="trust-signals-heading"
            className="text-center font-serif font-semibold text-2xl md:text-3xl text-text mb-2"
          >
            Making a difference, one dog at a time
          </h2>
          <p className="text-center font-sans text-text-muted mb-12">
            Join thousands of dog lovers helping reunite families
          </p>
        </FadeIn>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          {stats.map((stat, index) => (
            <FadeIn key={stat.label} delay={index * 0.08} direction="up">
              <div className="text-center">
                <p
                  className="font-serif font-bold text-4xl md:text-5xl text-primary mb-2"
                  aria-live="polite"
                >
                  <CountUp target={stat.value} suffix={stat.suffix} />
                </p>
                <p className="font-sans text-sm text-text-muted leading-snug">
                  {stat.label}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}
```
</action>
<read_first>
- `.planning/phases/01-foundation/01-UI-SPEC.md` (Trust Signals Strip section — 4 stats table)
- `.planning/phases/01-foundation/01-RESEARCH.md` (Scroll Reveal Pattern)
- `src/components/ui/FadeIn.tsx` (FadeIn component)
</read_first>
<acceptance_criteria>
- `src/components/sections/TrustSignals.tsx` exists
- File contains `'use client'` as first line (CountUp uses browser APIs)
- File contains `IntersectionObserver` for count-up trigger
- File contains all 4 stats: `12400`, `3200`, `840`, `280`
- File contains `aria-labelledby="trust-signals-heading"` on section
- File contains `h2` with `id="trust-signals-heading"`
- File contains `aria-live="polite"` on animated number
- File contains `aria-label` on CountUp span (for screen readers — shows final value)
- File contains `grid-cols-2 md:grid-cols-4` for responsive grid
- `npx tsc --noEmit` exits with code 0
</acceptance_criteria>
</task>

---

## Verification

```powershell
# TypeScript clean
npx tsc --noEmit

# All section files exist
Test-Path src/components/sections/Hero.tsx
Test-Path src/components/sections/QuickActions.tsx
Test-Path src/components/sections/TrustSignals.tsx
Test-Path src/components/ui/Card.tsx

# Hero has priority (LCP critical)
Select-String -Path src/components/sections/Hero.tsx -Pattern "\bpriority\b"

# Hero has blur placeholder
Select-String -Path src/components/sections/Hero.tsx -Pattern 'placeholder="blur"'

# QuickActions is NOT a client component (server = better performance)
$qa = Get-Content src/components/sections/QuickActions.tsx -Raw
if ($qa -match "^'use client'") { Write-Warning "QuickActions should be a Server Component" }

# TrustSignals IS a client component (needs IntersectionObserver)
Select-String -Path src/components/sections/TrustSignals.tsx -Pattern "^'use client'"

# Accessibility
Select-String -Path src/components/sections/Hero.tsx -Pattern "aria-label"
Select-String -Path src/components/sections/QuickActions.tsx -Pattern "aria-labelledby"
Select-String -Path src/components/sections/TrustSignals.tsx -Pattern "aria-live"

# Build passes
npm run build
```

## must_haves

- [ ] Hero `<Image>` has `priority` prop and `fill` (enables LCP optimization)
- [ ] Hero `<Image>` has `placeholder="blur"` with `blurDataURL` (eliminates CLS)
- [ ] Hero has correct copy: headline `Help us find them`, CTA `Search Lost Dogs`
- [ ] Hero has aria-label on section
- [ ] QuickActions is a Server Component with FadeIn child animations
- [ ] QuickActions: "Found a Dog" card uses amber accent color (lint rule from UI-SPEC)
- [ ] All Card interactive CTAs have `min-h-[44px]`
- [ ] TrustSignals count-up uses `IntersectionObserver` (triggers on scroll)
- [ ] TrustSignals has `aria-live="polite"` for screen readers
- [ ] `public/images/hero-dog.jpg` exists and `npm run build` passes
