---
plan: "03"
phase: "01"
wave: 3
title: "Layout Shell — Header & Footer"
objective: "Build the scroll-aware glass navigation header and footer, establishing the persistent layout shell used on every page."
depends_on: ["02"]
files_modified:
  - "src/components/layout/Header.tsx"
  - "src/components/layout/Footer.tsx"
  - "src/app/layout.tsx"
autonomous: true
requirements_addressed: [MOBI-01, MOBI-02, DESN-01]
---

# Plan 03 — Layout Shell: Header & Footer

## Objective

Build the `Header` (scroll-aware glass nav) and `Footer` components that wrap every page. The header starts transparent over the hero image and transitions to a frosted-glass surface after 80px scroll. Both components must meet touch target minimums and be fully responsive mobile → desktop.

This plan runs in parallel with Plan 04 (Homepage Sections) — both depend on Plan 02.

## Context

All visual specs from UI-SPEC.md:
- Nav: transparent → `bg-white/80 backdrop-blur-xl` at 80px scroll
- Logo: `Dog` Lucide icon + "FindMyDog" in Playfair Display
- Nav CTA: `Report Lost Dog` pill (primary variant)
- Mobile: hamburger menu (links hidden < md)
- Touch targets: ALL interactive elements `min-h-[44px] min-w-[44px]`

---

## Tasks

<task id="3.1" title="Create scroll-aware Header component">
<action>
Create `src/components/layout/Header.tsx`. The header must:
1. Start fully transparent (for hero image backdrop)
2. Transition to glassmorphism after 80px scroll using `useEffect` + `useState`
3. Show logo (Dog icon + "FindMyDog" wordmark) left-aligned
4. Show nav links in center (hidden on mobile)
5. Show "Report Lost Dog" CTA pill right-aligned
6. Show hamburger menu on mobile (< md) — simple toggle state, links in dropdown

```tsx
'use client'

import { useState, useEffect } from 'react'
import { Dog, Menu, X } from 'lucide-react'
import { m, AnimatePresence } from 'motion/react'
import Link from 'next/link'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/Button'

const navLinks = [
  { href: '/search', label: 'Search Dogs' },
  { href: '/report/lost', label: 'Report Lost' },
  { href: '/report/found', label: 'Report Found' },
  { href: '/success-stories', label: 'Success Stories' },
]

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 80)
    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll() // Set initial state
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50',
        'transition-all duration-300 ease-out',
        scrolled
          ? 'bg-white/80 backdrop-blur-xl border-b border-border shadow-warm-sm'
          : 'bg-transparent',
      )}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-16">
        <div className="flex items-center justify-between h-16 md:h-20">

          {/* Logo */}
          <Link
            href="/"
            className={cn(
              'flex items-center gap-2',
              'min-h-[44px] min-w-[44px]',
              'focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 rounded-lg',
              scrolled ? 'text-text' : 'text-white',
            )}
            aria-label="FindMyDog — Home"
          >
            <Dog
              className={cn(
                'h-7 w-7',
                scrolled ? 'text-primary' : 'text-white',
              )}
              aria-hidden="true"
            />
            <span className="font-serif font-bold text-xl leading-none">
              FindMyDog
            </span>
          </Link>

          {/* Desktop nav links */}
          <nav
            className="hidden md:flex items-center gap-1"
            aria-label="Main navigation"
          >
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  'px-4 min-h-[44px] inline-flex items-center',
                  'text-sm font-sans font-medium rounded-lg',
                  'transition-colors duration-200',
                  'focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2',
                  scrolled
                    ? 'text-text-muted hover:text-primary'
                    : 'text-white/85 hover:text-white',
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Right actions */}
          <div className="flex items-center gap-3">
            {/* CTA — desktop */}
            <div className="hidden md:block">
              <Button variant="primary" size="sm" asChild>
                <Link href="/report/lost">Report Lost Dog</Link>
              </Button>
            </div>

            {/* Hamburger — mobile only */}
            <button
              onClick={() => setMobileOpen((prev) => !prev)}
              className={cn(
                'md:hidden',
                'min-h-[44px] min-w-[44px] flex items-center justify-center',
                'rounded-lg transition-colors duration-200',
                'focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2',
                scrolled
                  ? 'text-text hover:bg-bg-subtle'
                  : 'text-white hover:bg-white/10',
              )}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
            >
              {mobileOpen ? (
                <X className="h-6 w-6" aria-hidden="true" />
              ) : (
                <Menu className="h-6 w-6" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <m.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: [0.4, 0, 0.2, 1] }}
            className="md:hidden overflow-hidden bg-white/95 backdrop-blur-xl border-b border-border"
          >
            <nav
              className="max-w-7xl mx-auto px-4 py-4 flex flex-col gap-1"
              aria-label="Mobile navigation"
            >
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    'px-4 min-h-[44px] inline-flex items-center',
                    'text-base font-sans font-medium rounded-lg',
                    'text-text-muted hover:text-primary hover:bg-bg-subtle',
                    'transition-colors duration-200',
                    'focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2',
                  )}
                >
                  {link.label}
                </Link>
              ))}
              <div className="pt-2 pb-1">
                <Button variant="primary" size="md" className="w-full" asChild>
                  <Link href="/report/lost" onClick={() => setMobileOpen(false)}>
                    Report Lost Dog
                  </Link>
                </Button>
              </div>
            </nav>
          </m.div>
        )}
      </AnimatePresence>
    </header>
  )
}
```
</action>
<read_first>
- `.planning/phases/01-foundation/01-UI-SPEC.md` (Navigation section — full spec)
- `.planning/phases/01-foundation/01-RESEARCH.md` (Motion 12 Setup, Mobile-First Patterns sections)
- `src/components/ui/Button.tsx` (Button component interface)
- `src/lib/utils.ts` (cn() helper)
</read_first>
<acceptance_criteria>
- `src/components/layout/Header.tsx` exists
- File contains `'use client'` as first line
- File contains `useEffect` scroll listener with `window.scrollY > 80` threshold
- File contains `backdrop-blur-xl` in scrolled state
- File contains `Dog` Lucide icon import
- File contains `min-h-[44px]` on logo Link element
- File contains `min-h-[44px] min-w-[44px]` on hamburger button
- File contains `aria-label` on hamburger button (open/close state)
- File contains `aria-expanded={mobileOpen}` on hamburger
- File contains `AnimatePresence` for mobile menu
- File contains `max-w-7xl mx-auto` container
- `npx tsc --noEmit` exits with code 0
</acceptance_criteria>
</task>

<task id="3.2" title="Create Footer component">
<action>
Create `src/components/layout/Footer.tsx`. Simple, warm footer with logo, tagline, navigation columns, and attribution.

```tsx
import Link from 'next/link'
import { Dog, Heart } from 'lucide-react'

const footerLinks = {
  'Find Dogs': [
    { href: '/search', label: 'Search Lost Dogs' },
    { href: '/search?status=found', label: 'Browse Found Dogs' },
    { href: '/success-stories', label: 'Success Stories' },
  ],
  'Report': [
    { href: '/report/lost', label: 'Report a Lost Dog' },
    { href: '/report/found', label: 'Report a Found Dog' },
  ],
  'About': [
    { href: '/how-it-works', label: 'How It Works' },
    { href: '/contact', label: 'Contact Us' },
    { href: '/privacy', label: 'Privacy Policy' },
  ],
}

export function Footer() {
  return (
    <footer className="bg-bg-subtle border-t border-border" role="contentinfo">
      <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-16 py-12 md:py-16">

        {/* Top: Logo + Nav columns */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">

          {/* Brand column */}
          <div className="col-span-2 md:col-span-1">
            <Link
              href="/"
              className="flex items-center gap-2 text-text hover:text-primary transition-colors min-h-[44px] w-fit focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 rounded-lg"
              aria-label="FindMyDog — Home"
            >
              <Dog className="h-6 w-6 text-primary" aria-hidden="true" />
              <span className="font-serif font-bold text-lg">FindMyDog</span>
            </Link>
            <p className="mt-3 text-sm font-sans text-text-muted leading-relaxed max-w-[200px]">
              Helping reunite lost dogs with their families since 2024.
            </p>
          </div>

          {/* Nav columns */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="text-xs font-sans font-semibold uppercase tracking-wide text-text-subtle mb-4">
                {category}
              </h3>
              <ul className="space-y-2" role="list">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm font-sans text-text-muted hover:text-primary transition-colors min-h-[44px] inline-flex items-center focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 rounded"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom: Attribution */}
        <div className="mt-12 pt-8 border-t border-border-subtle flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs font-sans text-text-subtle">
            © {new Date().getFullYear()} FindMyDog. All rights reserved.
          </p>
          <p className="text-xs font-sans text-text-subtle flex items-center gap-1">
            Made with{' '}
            <Heart
              className="h-3 w-3 text-primary fill-primary"
              aria-hidden="true"
            />{' '}
            for dogs and their families
          </p>
        </div>
      </div>
    </footer>
  )
}
```
</action>
<read_first>
- `.planning/phases/01-foundation/01-UI-SPEC.md` (Footer section, Copywriting Contract)
- `src/lib/utils.ts` (cn() helper — not used here but keep import pattern consistent)
</read_first>
<acceptance_criteria>
- `src/components/layout/Footer.tsx` exists
- File does NOT have `'use client'` (footer is a Server Component — no client state needed)
- File contains `role="contentinfo"` on `<footer>` element
- File contains `bg-bg-subtle border-t border-border`
- File contains `max-w-7xl mx-auto` container
- File contains `min-h-[44px]` on logo Link
- File contains `© {new Date().getFullYear()}` dynamic year
- File contains `Heart` from lucide-react with `fill-primary`
- `npx tsc --noEmit` exits with code 0
</acceptance_criteria>
</task>

<task id="3.3" title="Integrate Header and Footer into root layout">
<action>
Update `src/app/layout.tsx` to wrap all pages with Header and Footer. The layout structure is:

```
<html>
  <body>
    [skip-nav link]
    <MotionProvider>
      <Header />
      <main id="main-content">
        {children}
      </main>
      <Footer />
    </MotionProvider>
  </body>
</html>
```

Read current `layout.tsx` state then update imports and body structure. The `<main>` element must have `id="main-content"` to match the skip-nav link href.

Full updated layout.tsx:

```tsx
import type { Metadata, Viewport } from 'next'
import { inter, playfairDisplay } from '@/lib/fonts'
import { MotionProvider } from '@/components/providers/MotionProvider'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import './globals.css'

export const metadata: Metadata = {
  title: 'FindMyDog — Help Reunite Lost Dogs with Their Families',
  description:
    'Search thousands of lost and found dog listings near you. Report a lost or found dog and help reunite pets with their families.',
  openGraph: {
    title: 'FindMyDog — Help Reunite Lost Dogs with Their Families',
    description: 'Search thousands of lost and found dog listings near you.',
    type: 'website',
  },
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
      <body className="bg-bg text-text font-sans antialiased">
        <a href="#main-content" className="skip-nav">
          Skip to main content
        </a>
        <MotionProvider>
          <Header />
          <main id="main-content">
            {children}
          </main>
          <Footer />
        </MotionProvider>
      </body>
    </html>
  )
}
```
</action>
<read_first>
- `src/app/layout.tsx` (current state after task 2.2 / 2.3 updates)
- `src/components/layout/Header.tsx` (just created)
- `src/components/layout/Footer.tsx` (just created)
</read_first>
<acceptance_criteria>
- `src/app/layout.tsx` imports `Header` from `'@/components/layout/Header'`
- `src/app/layout.tsx` imports `Footer` from `'@/components/layout/Footer'`
- `src/app/layout.tsx` contains `<Header />` before `<main`
- `src/app/layout.tsx` contains `<main id="main-content">`
- `src/app/layout.tsx` contains `<Footer />` after `</main>`
- `src/app/layout.tsx` contains `openGraph` in metadata export
- `src/app/layout.tsx` body has `bg-bg text-text font-sans antialiased`
- `npx tsc --noEmit` exits with code 0
- `npm run build` exits with code 0
</acceptance_criteria>
</task>

---

## Verification

```powershell
# TypeScript clean
npx tsc --noEmit

# Files exist
Test-Path src/components/layout/Header.tsx
Test-Path src/components/layout/Footer.tsx

# Header is client component
Select-String -Path src/components/layout/Header.tsx -Pattern "^'use client'"

# Footer is server component (no 'use client')
$footer = Get-Content src/components/layout/Footer.tsx -Raw
if ($footer -match "^'use client'") { Write-Error "Footer should NOT be a client component" } else { Write-Host "Footer: Server Component ✓" }

# Touch targets in header
Select-String -Path src/components/layout/Header.tsx -Pattern "min-h-\[44px\]"

# main#main-content in layout
Select-String -Path src/app/layout.tsx -Pattern 'id="main-content"'

# Build passes
npm run build
```

## must_haves

- [ ] Header starts transparent and transitions to glass at 80px scroll
- [ ] Header hamburger works on mobile with smooth AnimatePresence animation
- [ ] ALL interactive elements in header have `min-h-[44px] min-w-[44px]`
- [ ] Footer is a Server Component (no `'use client'`)
- [ ] `<main id="main-content">` exists for skip-nav
- [ ] `layout.tsx` has complete metadata including `openGraph`
- [ ] `npm run build` passes without errors
