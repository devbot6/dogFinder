# Stack Research

**Domain:** Lost Pet Finder Website
**Researched:** 2026-04-14
**Confidence:** HIGH

## Recommended Stack

### Core Technologies

| Technology | Version | Purpose | Why Recommended |
|------------|--------|---------|-----------------|
| Next.js | 15.x | React framework with App Router | Industry standard for React apps in 2025/2026. App Router with React Server Components reduces JS bundle size, improves SEO, and provides built-in image optimization. Turbopack (now stable) delivers 700x faster cold starts. |
| React | 19.x | UI library | Ships with Next.js 15. Full React Server Components support. |
| TypeScript | 5.x | Type safety | Non-negotiable for maintainability. Next.js has first-class TS support. |
| Tailwind CSS | 4.x | Utility-first CSS | CSS-first configuration (`@theme`), 5x faster builds via Lightning CSS, built-in mobile-first breakpoints, excellent animation utilities. Best DX for responsive design. |
| Motion | 12.x | Animation library | Formerly Framer Motion. 3.6M weekly downloads. Declarative API perfect for React. Handles gestures, page transitions, scroll animations. Tree-shakeable for bundle optimization. |

### Supporting Libraries

| Library | Version | Purpose | When to Use |
|---------|---------|---------|-------------|
| `@tanstack/react-query` | 5.x | Server state management | Client-side data fetching, caching, optimistic updates, infinite scroll for pet listings. Pairs well with Next.js Server Components. |
| `clsx` + `tailwind-merge` | latest | Conditional class merging | Compose Tailwind classes conditionally. Essential pattern with Tailwind v4. |
| `@radix-ui/*` | latest | Accessible primitives | Dialogs, dropdowns, accordions — accessible, unstyled components. Works with any design system. |
| `@formkit/auto-animate` | latest | Simple animations | Drop-in smooth DOM transitions. 3KB footprint. Perfect for list reordering, conditional rendering. |
| `zod` | latest | Schema validation | Validate API responses, form data, environment variables. |

### Development Tools

| Tool | Purpose | Notes |
|------|---------|-------|
| Turbopack | Next.js bundler (default in v15) | 700x faster cold starts, 10x faster rebuilds. Use in dev only; Webpack for production builds. |
| ESLint 9 | Linting | Next.js 15 supports ESLint 9. Use with `typescript-eslint`. |
| Prettier | Code formatting | Pair with ESLint for consistent style. |

## Installation

```bash
# Core
npm install next@15 react@19 react-dom@19

# TypeScript
npm install -D typescript @types/react @types/node

# Styling
npm install tailwindcss@4 @tailwindcss/postcss

# Animation & Interaction
npm install motion @formkit/auto-animate

# Data Fetching
npm install @tanstack/react-query

# Utilities
npm install clsx tailwind-merge zod

# Accessible Components
npm install @radix-ui/react-dialog @radix-ui/react-dropdown-menu

# Image Optimization (built into Next.js, but for self-hosting)
npm install sharp
```

## Alternatives Considered

| Recommended | Alternative | When to Use Alternative |
|-------------|-------------|------------------------|
| Next.js 15 | Astro 5 | If site is purely static content with minimal interactivity. Astro ships 0KB JS by default. But lost pet finder needs search, filters, forms — Next.js is better suited. |
| Next.js 15 | React Router v7 (Remix) | If you value web standards over ecosystem. Remix has better progressive enhancement. Next.js wins on image optimization and React Server Components. |
| Tailwind CSS | CSS Modules | If team prefers scoped styles. But Tailwind v4's CSS-first config is simpler and more maintainable for responsive design. |
| Motion | GSAP | GSAP is more powerful for complex timelines but heavier (60KB vs Motion's 30KB). Motion is the React standard in 2026. |
| Motion | CSS-only animations | Fine for simple transitions. But lost pet finder needs scroll animations, gestures, page transitions — Motion handles all three elegantly. |
| TanStack Query | SWR | SWR is lighter (9KB vs 14KB). But TanStack Query has better cache invalidation, infinite queries, and DevTools. Better for data-intensive apps. |
| TanStack Query | Server Components only | For initial page load, Server Components are ideal. TanStack Query handles client-side interactions (filters, search) that require caching and optimistic updates. |

## What NOT to Use

| Avoid | Why | Use Instead |
|-------|-----|-------------|
| Create React App | Deprecated. No build optimization. | `npx create-next-app` or Vite |
| CSS-in-JS (styled-components, emotion) | Runtime CSS generation hurts performance. Conflicts with React Server Components. | Tailwind CSS or CSS Modules |
| jQuery | Irrelevant in 2026. DOM manipulation handled by React. | React components |
| Gatsby | Dying ecosystem, slow builds, replaced by Next.js App Router patterns. | Next.js |
| Bootstrap | Generic UI, jQuery-dependent. Conflicts with Tailwind's utility-first approach. | Tailwind + Radix UI |
| CSS Modules-only (no utility framework) | Slower responsive development. Can't match Tailwind's mobile-first DX. | Tailwind CSS |

## Stack Patterns by Variant

**If SEO is paramount (lost pet search must rank):**
- Use Next.js App Router (Server Components by default)
- Use `generateMetadata()` for per-listing SEO
- Implement ISR for pet listings (revalidate: 60)
- Use Next.js Image with `priority` on hero images

**If performance is paramount (mobile users in distress):**
- Use `next/image` with AVIF format enabled
- Use Motion's `LazyMotion` for deferred animation loading
- Implement skeleton loading states
- Use container queries (built into Tailwind v4) for card layouts

**If interactivity is paramount (search, filters, forms):**
- Use TanStack Query for client-side state
- Use Server Actions for form mutations
- Use Radix UI for accessible interactive components
- Use AutoAnimate for smooth filter transitions

## Version Compatibility

| Package A | Compatible With | Notes |
|-----------|-----------------|-------|
| Next.js 15 | React 18/19 | Uses React 19 RC, backward compatible with 18 |
| Tailwind v4 | Vite, Next.js, Astro | Use `@tailwindcss/postcss` for Next.js |
| Motion 12 | React 18+ | Requires React 18 for concurrent features |
| TanStack Query 5 | React 18+ | Requires React 18 for `use` hook support |
| Radix UI | Any CSS approach | Headless, no style conflicts |

## Additional Recommendations for Lost Pet Finder

### Image Handling Pattern

```typescript
// next.config.ts
const config: NextConfig = {
  images: {
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [
      // PetFBI, Petco Love Lost, shelter APIs
      { protocol: 'https', hostname: '**.petfbi.org' },
      { protocol: 'https', hostname: '**.petcolove.org' },
      { protocol: 'https', hostname: '**.shelterphotos.com' },
    ],
    deviceSizes: [640, 750, 828, 1080, 1200],
    imageSizes: [16, 32, 48, 64, 96, 128, 256],
  },
};
```

### API Integration Pattern

```typescript
// For server-side (pet listings from APIs)
async function getLostDogs(filters: SearchFilters) {
  const [petfbi, petco] = await Promise.all([
    fetchPetFBI(filters),
    fetchPetcoLoveLost(filters),
  ]);
  return mergeResults(petfbi, petco);
}

// For client-side (search, filters)
'use client'
function usePetSearch(filters: SearchFilters) {
  return useQuery({
    queryKey: ['pets', 'search', filters],
    queryFn: () => getLostDogs(filters),
    staleTime: 60 * 1000, // 1 minute
  });
}
```

### Animation Strategy

```typescript
// Simple transitions with AutoAnimate
import { useAutoAnimate } from '@formkit/auto-animate'

function PetList({ pets }) {
  const [parent] = useAutoAnimate()
  return <ul ref={parent}>{pets.map(p => <PetCard key={p.id} {...p} />)}</ul>
}

// Complex animations with Motion
import { motion } from 'motion'

function HeroSection() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
    >
      <h1>Find Your Lost Dog</h1>
    </motion.div>
  )
}
```

## Sources

- **Next.js 15**: [Official release notes](https://nextjs.org/blog/next-15) (2024-10-21) — Turbopack stable, React 19 support, caching changes
- **Next.js App Router**: [Next.js docs](https://nextjs.org/docs/15/app/) — Server/Client Components, streaming
- **Tailwind CSS v4**: [Official blog](https://tailwindcss.com/blog/tailwindcss-v4) (2025-01-22) — CSS-first config, Lightning CSS engine
- **Tailwind CSS v4 Complete Guide**: [DevToolbox](https://devtoolbox.dedyn.io/blog/tailwind-css-v4-complete-guide) (2026-02-12) — Configuration, migration from v3
- **Motion (Framer Motion)**: [Official docs](https://motion.dev/) — 3.6M weekly downloads, declarative animations
- **Motion vs AutoAnimate vs Motion One**: [PkgPulse](https://www.pkgpulse.com/blog/framer-motion-vs-motion-one-vs-autoanimate-2026) (2026-03-08) — Bundle sizes, use cases
- **TanStack Query v5**: [Official docs](https://tanstack.com/query/v5/docs/react/guides/advanced-ssr) — RSC integration, prefetching patterns
- **React Image Optimization**: [Next.js docs](https://nextjs.org/docs/app/getting-started/images) (2026-04-10) — AVIF, WebP, responsive srcset
- **Next.js vs Astro vs Remix 2026**: [AgileSoftLabs](https://www.agilesoftlabs.com/blog/2026/03/nextjs-vs-remix-vs-astro-best) — Framework comparison matrix
- **Tailwind Mobile-First Breakpoints**: [Official docs](https://tailwindcss.com/docs/breakpoints) — sm/md/lg/xl/2xl breakpoints

---
*Stack research for: Lost Pet Finder Website*
*Researched: 2026-04-14*
