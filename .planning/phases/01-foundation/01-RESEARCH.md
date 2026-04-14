# Phase 1: Foundation — Research

**Phase:** 01-foundation
**Researched:** 2026-04-14
**Status:** Complete

---

## Summary

Phase 1 builds a Next.js 15 App Router foundation with Tailwind CSS v4 (CSS-first `@theme`), Motion 12 (via `LazyMotion`), and optimized Google Fonts via `next/font`. The key challenge is the Tailwind v4 paradigm shift — no `tailwind.config.js`, everything in `globals.css` using `@theme`. Motion 12 requires `"use client"` on all animated components and `m.*` elements inside `LazyMotion`. Core Web Vitals optimization is primarily achieved through `priority` on the hero image, AVIF format, and `placeholder="blur"` for all images.

---

## Stack Setup

### Project Initialization

With Next.js 15, `create-next-app` supports non-interactive setup with flags:

```bash
npx create-next-app@latest ./ \
  --typescript \
  --eslint \
  --tailwind \
  --src-dir \
  --app \
  --turbopack \
  --no-import-alias
```

**Note for Windows/PowerShell:** Use separate flags rather than line continuation. The `--no-git` flag can be added if the repo already has git initialized.

### Folder Structure (App Router)

```
src/
  app/
    layout.tsx          # Root layout — fonts, metadata
    page.tsx            # Homepage (/ route)
    globals.css         # Tailwind import + @theme tokens
  components/
    ui/                 # Reusable primitives (Button, Card, etc.)
    sections/           # Page sections (Hero, QuickActions, TrustSignals)
    layout/             # Header, Footer, Navigation
  lib/
    utils.ts            # clsx + tailwind-merge helper (cn())
    fonts.ts            # Font exports
  types/                # TypeScript interfaces
public/
  images/               # Static images (hero, etc.)
next.config.ts          # AVIF format, image domains
postcss.config.mjs      # @tailwindcss/postcss plugin
```

### Key Config Files

**`next.config.ts`:**
```typescript
import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  images: {
    formats: ['image/avif', 'image/webp'],
  },
}

export default nextConfig
```

**`postcss.config.mjs`:**
```javascript
export default {
  plugins: {
    '@tailwindcss/postcss': {},
  },
}
```

---

## Tailwind v4 Configuration

### Critical Paradigm Shift

Tailwind v4 eliminates `tailwind.config.js`. Everything lives in `globals.css` using `@theme`. 

**`src/app/globals.css` structure:**
```css
@import "tailwindcss";

@theme {
  /* All custom design tokens here */
}
```

**Automatic content detection:** No more `content: [...]` config — Tailwind v4 scans files automatically.

**PostCSS:** Use `@tailwindcss/postcss` (NOT `tailwindcss` in postcss plugins).

### Utility Composition

Use `clsx` + `tailwind-merge` for conditional class merging:
```typescript
// src/lib/utils.ts
import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
```

---

## Typography & Fonts

### next/font Setup (Playfair Display + Inter)

**`src/lib/fonts.ts`:**
```typescript
import { Inter, Playfair_Display } from 'next/font/google'

export const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

export const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
  // Include italic for emotional callouts
  style: ['normal', 'italic'],
})
```

**`src/app/layout.tsx` (root layout):**
```tsx
import { inter, playfair } from '@/lib/fonts'

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body>{children}</body>
    </html>
  )
}
```

**`globals.css` — map to Tailwind tokens:**
```css
@theme {
  --font-sans: var(--font-inter);
  --font-serif: var(--font-playfair);
}
```

**Usage:**
```tsx
<h1 className="font-serif">Serif headline</h1>
<p className="font-sans">Body text</p>
```

**Benefits:** Fonts are self-hosted at build time — zero runtime Google Fonts requests, no privacy leakage, eliminates FOUT render-blocking.

---

## Motion 12 Setup

### Key API Information

Motion 12 imports from `motion/react` (NOT `framer-motion`):
```typescript
import { LazyMotion, domAnimation, m } from 'motion/react'
```

### LazyMotion Provider (App-Level)

Wrap at layout level or per-section. Use async loading for best performance:

**`src/components/providers/MotionProvider.tsx`:**
```tsx
"use client"

import { LazyMotion } from 'motion/react'

const loadFeatures = () =>
  import('motion/react').then((res) => res.domAnimation)

export function MotionProvider({ children }: { children: React.ReactNode }) {
  return (
    <LazyMotion features={loadFeatures} strict>
      {children}
    </LazyMotion>
  )
}
```

- `strict`: throws if `motion.*` is accidentally used instead of `m.*` (prevents full bundle import)
- `domAnimation`: includes `whileInView`, `whileHover`, `whileTap`, `animate`, `initial`, `exit`
- Async `loadFeatures`: defers motion bundle until after hydration

### Animated Components Pattern

All Motion components must be in `"use client"` files:
```tsx
"use client"
import { m } from 'motion/react'

export function FadeIn({ children }: { children: React.ReactNode }) {
  return (
    <m.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
    >
      {children}
    </m.div>
  )
}
```

### Hover Interactions (Soft Lift + Glow)

```tsx
"use client"
import { m } from 'motion/react'

// Card with soft lift
<m.div
  whileHover={{ y: -4 }}
  transition={{ duration: 0.2, ease: 'easeOut' }}
  className="shadow-md hover:shadow-warm"
>

// Button with glow bloom
<m.button
  whileHover={{ boxShadow: '0 0 20px hsl(340 50% 60% / 0.4)' }}
  transition={{ duration: 0.2 }}
>
```

### Reduced Motion

Motion 12 automatically respects `prefers-reduced-motion`. No manual implementation needed.

---

## Core Web Vitals Strategy

### LCP (< 2.5s) — Hero Image

```tsx
import Image from 'next/image'

// Hero image — MUST have priority prop
<Image
  src="/images/hero-dog.jpg"
  alt="Happy dog reunited with family"
  width={1920}
  height={1080}
  priority          // Preloads — removes from lazy loading
  placeholder="blur"
  blurDataURL="data:image/jpeg;base64,..." // Generate with plaiceholder
  sizes="100vw"
  className="object-cover"
/>
```

### AVIF Format

In `next.config.ts`:
```typescript
images: {
  formats: ['image/avif', 'image/webp'],
}
```
Next.js serves AVIF to supporting browsers (Chrome, Firefox), WebP as fallback, JPEG/PNG as last resort. No extra work needed in components.

### CLS (< 0.1) — Layout Stability

- Always specify `width` + `height` OR `fill` on every `<Image>`
- Use `aspect-ratio` CSS for responsive containers
- Font: `next/font` with `display: 'swap'` prevents FOUT shifts
- Skeleton placeholders for dynamic content areas

### FID / INP (< 100ms)

- Server Components by default (RSC) — zero JS for static sections
- Client Components only where interactivity required
- Motion features loaded async
- Turbopack in dev (`--turbopack` flag)

### Blur Placeholder for Remote Images

For non-static images, generate blurDataURL using `plaiceholder`:
```bash
npm install plaiceholder
```
```typescript
import { getPlaiceholder } from 'plaiceholder'

const { base64 } = await getPlaiceholder('/path/to/image.jpg')
// Use base64 as blurDataURL prop
```

---

## Color System (Soft Dusk Palette)

### Token Architecture in globals.css

```css
@import "tailwindcss";

@theme {
  /* ── Soft Dusk Palette ── */
  
  /* Primary: Dusty rose / mauve */
  --color-primary:        hsl(340 28% 52%);
  --color-primary-light:  hsl(340 30% 70%);
  --color-primary-dark:   hsl(340 28% 38%);
  
  /* Secondary: Dusty lavender */
  --color-secondary:      hsl(262 22% 58%);
  --color-secondary-light: hsl(262 25% 74%);
  --color-secondary-dark: hsl(262 22% 42%);
  
  /* Accent: Warm amber gold */
  --color-accent:         hsl(38 68% 58%);
  --color-accent-light:   hsl(38 70% 74%);
  
  /* Backgrounds — warm light theme */
  --color-bg:             hsl(30 18% 97%);
  --color-bg-subtle:      hsl(28 16% 94%);
  --color-surface:        hsl(0 0% 100%);
  --color-surface-raised: hsl(28 14% 98%);
  
  /* Text */
  --color-text:           hsl(220 20% 14%);
  --color-text-muted:     hsl(220 12% 46%);
  --color-text-subtle:    hsl(220 10% 64%);
  
  /* Borders */
  --color-border:         hsl(28 14% 88%);
  --color-border-subtle:  hsl(28 12% 92%);
  
  /* Functional */
  --color-success:        hsl(152 40% 42%);
  --color-warning:        hsl(38 80% 52%);
  --color-error:          hsl(0 60% 52%);
  
  /* ── Typography ── */
  --font-sans: var(--font-inter);
  --font-serif: var(--font-playfair);
  
  /* ── Motion ── */
  --ease-soft: cubic-bezier(0.4, 0, 0.2, 1);
  --duration-fast: 200ms;
  --duration-base: 400ms;
  --duration-slow: 600ms;
  
  /* ── Shadows (warm-tinted) ── */
  --shadow-warm-sm: 0 2px 8px hsl(340 28% 52% / 0.08);
  --shadow-warm:    0 4px 24px hsl(340 28% 52% / 0.12);
  --shadow-warm-lg: 0 8px 48px hsl(340 28% 52% / 0.16);
}
```

### Glassmorphism Pattern

```html
<!-- Glass card -->
<div class="bg-white/30 backdrop-blur-md border border-white/20 rounded-2xl shadow-lg">
  Content
</div>

<!-- With warm tint -->
<div class="bg-primary/10 backdrop-blur-md border border-primary/20 rounded-2xl">
  Content
</div>
```

---

## Scroll Reveal Pattern

### Recommended: Motion whileInView with FadeIn wrapper

```tsx
// src/components/ui/FadeIn.tsx
"use client"

import { m } from 'motion/react'

interface FadeInProps {
  children: React.ReactNode
  delay?: number
  direction?: 'up' | 'down' | 'left' | 'right'
  className?: string
}

const directionMap = {
  up: { y: 20 },
  down: { y: -20 },
  left: { x: 20 },
  right: { x: -20 },
}

export function FadeIn({ 
  children, 
  delay = 0, 
  direction = 'up',
  className 
}: FadeInProps) {
  return (
    <m.div
      initial={{ opacity: 0, ...directionMap[direction] }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{
        duration: 0.5,
        delay,
        ease: [0.4, 0, 0.2, 1],
      }}
      className={className}
    >
      {children}
    </m.div>
  )
}
```

**Usage:**
```tsx
<FadeIn delay={0.1}>
  <Card />
</FadeIn>
```

**Why `once: true`:** Prevents re-animating on scroll back — better UX for emotional content.

**`margin: '-50px'`:** Triggers slightly before element reaches viewport edge — feels more natural.

---

## Mobile-First Patterns

### Tailwind v4 Breakpoints (unchanged from v3)

| Breakpoint | Min-width | Usage |
|-----------|-----------|-------|
| `sm` | 640px | Small tablets |
| `md` | 768px | Tablets |
| `lg` | 1024px | Desktops |
| `xl` | 1280px | Large desktops |
| `2xl` | 1536px | Wide screens |

**Mobile-first approach:** Write base styles for mobile, add `md:`, `lg:` etc. for larger screens.

### Touch Targets (MOBI-02: min 44×44px)

```css
/* In globals.css - utility for touch targets */
@layer utilities {
  .touch-target {
    min-height: 44px;
    min-width: 44px;
  }
}
```

Or use Tailwind: `min-h-11 min-w-11` (44px = 2.75rem ≈ `h-11`)

### Viewport Configuration

```tsx
// app/layout.tsx
export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1, // Prevents zoom on input focus (iOS)
}
```

### Responsive Hero Layout

```tsx
<section className="relative min-h-[90vh] md:min-h-screen flex items-center">
  {/* Full-bleed image */}
  <Image fill priority className="object-cover" />
  {/* Content overlay */}
  <div className="relative z-10 px-4 md:px-8 lg:px-16">
    <h1 className="text-4xl md:text-6xl lg:text-8xl font-serif">
  </div>
</section>
```

---

## Potential Pitfalls

1. **`tailwind.config.js` confusion:** `create-next-app` with `--tailwind` installs Tailwind v3 by default. Must manually upgrade to v4 and convert config to `@theme`.

2. **Motion import path:** `motion/react` (NOT `framer-motion`). Breaking change in Motion 12. Check `package.json` for correct package name (`motion` not `framer-motion`).

3. **`"use client"` required for ALL Motion components:** Server Components cannot use hooks or browser APIs. Any component with `m.*`, `whileInView`, `useInView` must have `"use client"` directive.

4. **AVIF encoding performance:** First request for a new image size generates the AVIF (slow). Subsequent requests use cache. Not an issue in production with CDN caching.

5. **`blur` placeholder for remote images:** Unlike local images, remote images need an explicit `blurDataURL`. Generate with `plaiceholder` at build time.

6. **PostCSS config conflict:** With Tailwind v4, ensure `postcss.config.mjs` uses `'@tailwindcss/postcss': {}` NOT `tailwindcss: {}`. Using the old key silently fails.

7. **`create-next-app` in existing git repo:** Add `--no-git` flag to prevent reinitializing git. Initialize in current directory with `./`.

8. **Windows path issue with `create-next-app`:** Run from `C:\Users\ryals_av\Desktop\dogFinder` with `./` target.

---

## Recommended Dependencies

Beyond the core stack (`next`, `react`, `typescript`, `tailwindcss`):

```bash
# Animation
npm install motion

# Tailwind PostCSS (v4)
npm install @tailwindcss/postcss

# Utility class merging
npm install clsx tailwind-merge

# Accessible primitives (for dialogs, dropdowns — Phase 2+)
npm install @radix-ui/react-dialog @radix-ui/react-dropdown-menu

# Image placeholder generation
npm install plaiceholder sharp

# Form validation (Phase 3 — add now for type safety)
npm install zod

# Schema validation utility
npm install @t3-oss/env-nextjs
```

### Version Pins (for stability)

```json
{
  "next": "^15.0.0",
  "react": "^19.0.0",
  "motion": "^12.0.0",
  "tailwindcss": "^4.0.0",
  "@tailwindcss/postcss": "^4.0.0"
}
```

---

## Validation Architecture

### Success Criterion 1: Responsive Layout (MOBI-01)

- **How to verify:** Run Lighthouse mobile audit (`npx lighthouse http://localhost:3000 --emulated-form-factor=mobile`)
- **Check:** No horizontal overflow (`document.documentElement.scrollWidth === window.innerWidth`)
- **Manual:** Resize browser to 375px, 768px, 1280px — layout adapts at each breakpoint

### Success Criterion 2: Core Web Vitals (MOBI-03)

- **LCP < 2.5s:** Lighthouse performance audit → LCP metric. Hero image must have `priority` prop.
- **FID < 100ms / INP < 200ms:** Lighthouse interaction metrics. App Router Server Components minimize JS.
- **CLS < 0.1:** Lighthouse layout shift metric. All images must have explicit dimensions.

### Success Criterion 3: Touch Targets (MOBI-02)

- **Verify:** Chrome DevTools → Accessibility → Touch Targets audit
- **Code check:** All interactive elements have `min-h-[44px] min-w-[44px]` or equivalent

### Success Criterion 4: Lazy-loading with Blur (MOBI-04)

- **Verify:** Chrome Network tab → throttle to "Slow 3G" → observe blur placeholder before image loads
- **Code check:** Non-hero `<Image>` components have NO `priority` prop AND have `placeholder="blur"`

### Success Criterion 5: Emotional Hero Design (DESN-01, DESN-02, DESN-04)

- **Visual QA:** Hero section displays large dog photography with serif headline and warm CTA button
- **Color check:** Palette uses soft dusk tones (mauve/lavender/amber) — no harsh reds or blues
- **Animation check:** Page scroll triggers FadeIn animations; cards lift on hover

---

## Validation Architecture

### Build Verification Commands

```bash
# TypeScript — zero errors
npx tsc --noEmit

# Production build — no errors, check bundle size
npm run build

# Lighthouse (install if needed: npm install -g lighthouse)
npx lighthouse http://localhost:3000 --output json --quiet | node -e "
  const data = JSON.parse(require('fs').readFileSync('/dev/stdin', 'utf8'))
  const lcp = data.audits['largest-contentful-paint']?.numericValue
  const cls = data.audits['cumulative-layout-shift']?.numericValue
  console.log('LCP:', lcp, lcp < 2500 ? '✓' : '✗ FAIL')
  console.log('CLS:', cls, cls < 0.1 ? '✓' : '✗ FAIL')
"

# Check hero image has priority prop
grep -r "priority" src/components/sections/Hero* src/app/page.tsx

# Check all Images have width/height or fill
grep -rn "<Image" src/ | grep -v "width\|fill"
```
