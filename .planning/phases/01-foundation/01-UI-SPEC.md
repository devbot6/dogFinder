---
phase: 1
slug: foundation
status: approved
shadcn_initialized: false
preset: none
created: 2026-04-14
---

# Phase 1 — UI Design Contract

> Visual and interaction contract for the Lost Dog Finder foundation.
> Derived from CONTEXT.md (user decisions) + RESEARCH.md (stack).
> All downstream plans and executors MUST read this before writing any UI code.

---

## Design System

| Property | Value |
|----------|-------|
| Tool | none (Tailwind v4 + custom components) |
| Preset | not applicable |
| Component library | Radix UI (for accessible primitives — Phase 2+; install now) |
| Icon library | Lucide React (`lucide-react`) |
| Font — Display/Serif | Playfair Display (Google Fonts via `next/font`) |
| Font — Body/UI | Inter (Google Fonts via `next/font`) |
| CSS Framework | Tailwind CSS v4 (`@tailwindcss/postcss`, CSS-first `@theme`) |
| Animation | Motion 12 (`motion` package, `LazyMotion` + `domAnimation`) |

---

## Spacing Scale

Declared values (multiples of 4px):

| Token | Value | Tailwind Class | Usage |
|-------|-------|----------------|-------|
| xs | 4px | `p-1` / `gap-1` | Icon gaps, inline padding |
| sm | 8px | `p-2` / `gap-2` | Compact element spacing |
| md | 16px | `p-4` / `gap-4` | Default element spacing |
| lg | 24px | `p-6` / `gap-6` | Card inner padding |
| xl | 32px | `p-8` / `gap-8` | Section padding (mobile) |
| 2xl | 48px | `p-12` / `gap-12` | Section padding (desktop) |
| 3xl | 64px | `p-16` / `gap-16` | Hero vertical padding |
| 4xl | 96px | `p-24` / `gap-24` | Major section breaks |

Section horizontal padding: `px-4 md:px-8 lg:px-16 xl:px-24`

Touch target minimum: `min-h-11 min-w-11` (44px) on ALL interactive elements

Exceptions: none

---

## Typography

| Role | Font | Size | Weight | Line Height | Tailwind |
|------|------|------|--------|-------------|---------|
| Display hero | Playfair Display | 56–96px | 700 | 1.1 | `text-5xl md:text-7xl lg:text-8xl font-serif font-bold` |
| Heading h2 | Playfair Display | 36–48px | 600 | 1.2 | `text-3xl md:text-4xl font-serif font-semibold` |
| Heading h3 | Playfair Display | 24–30px | 600 | 1.3 | `text-2xl md:text-3xl font-serif font-semibold` |
| Subheading | Inter | 18–20px | 500 | 1.4 | `text-lg md:text-xl font-sans font-medium` |
| Body | Inter | 16px | 400 | 1.6 | `text-base font-sans` |
| Body large | Inter | 18px | 400 | 1.6 | `text-lg font-sans` |
| Label/Caption | Inter | 14px | 500 | 1.4 | `text-sm font-sans font-medium` |
| Micro/Tag | Inter | 12px | 600 | 1.3 | `text-xs font-sans font-semibold uppercase tracking-wide` |
| Italic callout | Playfair Display (italic) | 20–24px | 400 | 1.5 | `text-xl font-serif italic` |

**Key rule:** Serif (Playfair) for display/editorial; Sans (Inter) for all UI, body, and labels. Never mix at same hierarchy level.

---

## Color

### Soft Dusk Palette — Complete Token Map

Defined in `globals.css` `@theme` block. See RESEARCH.md for full CSS.

| Role | HSL Value | Hex Approx | Usage |
|------|-----------|------------|-------|
| **Dominant (60%) — Backgrounds** | | | |
| `bg` | `hsl(30 18% 97%)` | #F9F7F4 | Page background |
| `bg-subtle` | `hsl(28 16% 94%)` | #F3EFE9 | Alternate section bg |
| `surface` | `hsl(0 0% 100%)` | #FFFFFF | Card surfaces |
| `surface-raised` | `hsl(28 14% 98%)` | #FAF8F6 | Elevated cards |
| **Secondary (30%) — Structure** | | | |
| `border` | `hsl(28 14% 88%)` | #E5DDD4 | Card borders, dividers |
| `border-subtle` | `hsl(28 12% 92%)` | #EDE8E2 | Light separators |
| `text` | `hsl(220 20% 14%)` | #1C2033 | Primary text |
| `text-muted` | `hsl(220 12% 46%)` | #6B7185 | Secondary text |
| `text-subtle` | `hsl(220 10% 64%)` | #9CA3B0 | Placeholder, hints |
| **Accent (10%) — Brand & CTA** | | | |
| `primary` | `hsl(340 28% 52%)` | #A0546A | Primary brand (dusty rose/mauve) |
| `primary-light` | `hsl(340 30% 70%)` | #C2849A | Hover states, glow |
| `primary-dark` | `hsl(340 28% 38%)` | #783D4F | Active/pressed states |
| `secondary` | `hsl(262 22% 58%)` | #8B78C2 | Secondary brand (lavender) |
| `secondary-light`| `hsl(262 25% 74%)` | #B4A8DC | Soft accents |
| `accent` | `hsl(38 68% 58%)` | #DBA84A | Amber — urgent CTAs only |
| `accent-light` | `hsl(38 70% 74%)` | #E8C97A | Warm highlights |
| **Functional** | | | |
| `success` | `hsl(152 40% 42%)` | #3F9163 | Reunited confirmations |
| `warning` | `hsl(38 80% 52%)` | #E5961F | Expiry warnings |
| `error` | `hsl(0 60% 52%)` | #CC3333 | Error states |

### Color Usage Rules

**Accent (`primary` mauve) reserved for:**
- Primary CTA buttons (Search, Report)
- Active navigation state
- Focus rings
- Hero headline accent word
- Card hover glow (`box-shadow` bloom)

**Amber accent reserved for:**
- "Report found dog" secondary CTA only (urgency signal)
- Countdown/expiry badges

**Lavender reserved for:**
- Category badges/tags
- Illustration accents
- Hover overlays on dog cards

**60/30/10 enforcement:**
- 60%: `bg`, `bg-subtle`, `surface` — page backgrounds
- 30%: `text`, `border`, `text-muted` — structural
- 10%: `primary`, `accent` — interactive and brand only

---

## Glassmorphism Pattern

Used for hero overlay, floating nav, content cards on image backgrounds:

```css
/* Standard glass card */
bg-white/30 backdrop-blur-md border border-white/20 rounded-2xl shadow-lg

/* Warm-tinted glass (hero overlay) */
bg-primary/5 backdrop-blur-sm border border-primary/10 rounded-2xl

/* Heavy glass (modal, overlay) */
bg-white/80 backdrop-blur-xl border border-border rounded-2xl shadow-xl
```

---

## Shadows (Warm-Tinted)

| Token | CSS Value | Usage |
|-------|-----------|-------|
| `shadow-warm-sm` | `0 2px 8px hsl(340 28% 52% / 0.08)` | Subtle card resting |
| `shadow-warm` | `0 4px 24px hsl(340 28% 52% / 0.12)` | Card default |
| `shadow-warm-lg` | `0 8px 48px hsl(340 28% 52% / 0.16)` | Card hover elevated |
| `shadow-warm-glow` | `0 0 32px hsl(340 28% 52% / 0.25)` | Button hover bloom |

Define in `globals.css` under `@theme` as custom utilities.

---

## Motion Contract

All animations MUST:
1. Live in `"use client"` components
2. Use `m.*` elements (NOT `motion.*`) inside `LazyMotion`
3. Use `viewport={{ once: true }}` for scroll reveals (no re-animation)
4. Respect `prefers-reduced-motion` (Motion 12 handles automatically)

### Timing Scale

| Token | Value | Usage |
|-------|-------|-------|
| `duration-fast` | 200ms | Hover transitions, button states |
| `duration-base` | 400ms | Scroll reveals, route transitions |
| `duration-slow` | 600ms | Hero entrance, major transitions |

### Easing

All animations use `ease: [0.4, 0, 0.2, 1]` (Material easeInOut) or `'easeOut'` for reveals.
Never use bounce/spring on emotional content — "gentle and unhurried."

### Animation Inventory

| Element | Animation | Spec |
|---------|-----------|------|
| Hero section | Fade in on mount | `opacity: 0→1`, `y: 30→0`, 600ms, `easeOut` |
| Hero headline | Staggered word reveal | Each word: `opacity: 0→1`, `y: 20→0`, stagger 80ms |
| Hero image | Subtle scale in | `scale: 1.05→1.0`, 800ms, `easeOut` |
| Content sections | Scroll reveal | `opacity: 0→1`, `y: 20→0`, 500ms, `once: true` |
| Quick action cards | Staggered reveal | Each card 100ms stagger, `y: 16→0` |
| Trust signal numbers | Count-up on reveal | Animate from 0 to value when in viewport |
| Card hover | Soft lift | `y: 0→-4px`, 200ms `easeOut` |
| Card hover shadow | Warm glow | `box-shadow` → `shadow-warm-lg`, 200ms |
| Button hover | Glow bloom | `box-shadow` → `shadow-warm-glow`, 200ms |
| Button active | Slight press | `scale: 0.98`, 100ms |
| Nav on scroll | Glass morph | `backdrop-blur` appears after 80px scroll |

---

## Component Specifications

### Hero Section

**Layout:**
```
[FULL BLEED IMAGE — min-h-[90vh] md:min-h-screen]
  [Overlay gradient — left-to-right warm dark to transparent]
    [Content — left-aligned, vertical center]
      [Eyebrow tag — "🐾 Lost & Found"]
      [H1 Display — serif, 56–96px]
      [Subhead — sans, 18–20px, text-muted on dark]
      [CTA group — primary button + ghost link]
      [Trust micro-stat — "X dogs reunited this month"]
```

**Image treatment:**
- `next/image` with `priority`, `fill`, `object-cover`
- `placeholder="blur"` with generated blurDataURL
- AVIF format via `next.config.ts`

**Overlay:** `bg-gradient-to-r from-text/70 via-text/30 to-transparent`

**H1 copy:** `"Help us find [accent word: them]"` — serif italic on accent word

**Primary CTA:** `Search Lost Dogs` — `bg-primary`, `text-white`, `rounded-full`, `px-8 py-4`, `min-h-11`

**Secondary CTA:** `Report a Dog You Found →` — ghost style, underline on hover

### Navigation

**Style:** Transparent on hero, transitions to glass on scroll (80px threshold)
- Transparent: `bg-transparent text-white`
- Scrolled: `bg-white/80 backdrop-blur-xl border-b border-border text-text`

**Logo:** Dog paw icon (Lucide `Dog` or custom SVG) + wordmark "FindMyDog" in Playfair Display

**Links:** `text-sm font-sans font-medium`, `min-h-11` touch target, active state `text-primary`

**CTA in nav:** `Report Lost Dog` — pill button, `bg-primary`, `text-white`, `rounded-full`, `px-4 py-2`

### Quick Actions Strip (After Hero)

3-column on desktop, vertical stack on mobile.

Cards:
- `bg-surface rounded-2xl p-8 shadow-warm border border-border`
- Hover: `shadow-warm-lg`, `y: -4px` reveal
- Icon: 48px Lucide icon in `text-primary` or `text-secondary`
- Headline: h3 serif
- Body: body sans, `text-muted`
- Action link: `text-primary font-medium`

Card copy:
| Card | Icon | Headline | Body | CTA |
|------|------|----------|------|-----|
| Search | `Search` | "Find a Lost Dog" | "Search our database of reported missing dogs near you" | "Start searching →" |
| Report Lost | `Heart` | "Report Your Dog Lost" | "Create a listing so your community can help find them" | "Report lost dog →" |
| Report Found | `Dog` (amber) | "Found a Dog?" | "Report a found dog and help reunite them with their family" | "Report found dog →" |

### Trust Signals Strip

Background: `bg-bg-subtle`

4 horizontal stats (mobile: 2×2 grid):
| Stat | Value | Label |
|------|-------|-------|
| Dogs listed | 12,400+ | "dogs in our database" |
| Reunited | 3,200+ | "reunited with families" |
| Active searches | 840 | "active searches today" |
| Communities | 280+ | "cities and towns covered" |

Count-up animation on viewport entry.

### Footer

Light background `bg-bg-subtle`, top border `border-border`.
- Logo + tagline
- 3 column nav links
- "Made with ❤️ for dogs and their families"

---

## Copywriting Contract

| Element | Copy |
|---------|------|
| Hero H1 | `Help us find them` (serif italic on "them") |
| Hero subhead | `Every minute matters. Search our database of lost and found dogs in your area — and help bring families back together.` |
| Primary CTA | `Search Lost Dogs` |
| Secondary CTA | `Report a Dog You Found →` |
| Nav CTA | `Report Lost Dog` |
| Page `<title>` | `FindMyDog — Help Reunite Lost Dogs with Their Families` |
| Meta description | `Search thousands of lost and found dog listings near you. Report a lost or found dog and help reunite pets with their families.` |
| Empty search state heading | `No dogs found in this area yet` |
| Empty search state body | `Be the first to report — your listing could be the one that helps.` |
| Listing not found | `This listing may have been reunited or removed.` |
| Error state | `Something went wrong loading listings. Try refreshing or search a different area.` |
| Reunited confirmation | `🎉 They're home! Thank you for helping reunite this family.` |

**Tone rules:**
- Warm, hopeful, never alarming
- Active verbs: "find," "search," "help," "report" — not "browse" or "view"
- Use "them/their family" not "its owner" — emotional framing
- Numbers over words: "3,200 dogs reunited" not "thousands"

---

## Responsive Breakpoints

| Breakpoint | Layout changes |
|-----------|---------------|
| Mobile (< 640px) | Single column, stacked hero content, 2-col stat grid |
| sm (640px) | Hero content max-width 480px, nav links hidden → hamburger |
| md (768px) | Quick actions 2-col, hero side-by-side layout option |
| lg (1024px) | Quick actions 3-col, full nav visible, hero content max-width 600px |
| xl (1280px) | Max content width 1200px, generous section padding |

Section `max-w-7xl mx-auto` container on all sections.

---

## Accessibility Contract

- All interactive elements: `min-h-[44px] min-w-[44px]`
- Focus rings: `focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2`
- Color contrast: text on `bg` surfaces must meet WCAG AA (4.5:1 for body, 3:1 for large text)
- Hero image: `alt="[Specific emotional description of the dog photo]"`
- Reduced motion: Motion 12 auto-respects `prefers-reduced-motion`
- Skip navigation link: `<a href="#main-content">` before nav
- Semantic HTML: `<nav>`, `<main>`, `<footer>`, `<section>`, `<h1>` (only one per page)

---

## Registry Safety

| Registry | Blocks Used | Safety Gate |
|----------|-------------|-------------|
| `lucide-react` | `Search`, `Heart`, `Dog`, `MapPin`, `Phone`, `Menu`, `X`, `ChevronRight` | not required |
| `motion` (official) | `LazyMotion`, `domAnimation`, `m` | not required |
| `@radix-ui/*` | None in Phase 1 (install only) | not required |
| `next/font/google` | `Inter`, `Playfair_Display` | not required |
| `next/image` | Core component | not required |
| No third-party shadcn blocks | — | not applicable |

---

## File Structure Contract

Components created in Phase 1 must follow this structure:

```
src/
  app/
    layout.tsx            # Fonts, metadata, MotionProvider
    page.tsx              # Homepage assembly
    globals.css           # @import tailwindcss + @theme tokens
  components/
    layout/
      Header.tsx          # Nav with scroll-triggered glass effect
      Footer.tsx
    sections/
      Hero.tsx            # Full-bleed hero section (client)
      QuickActions.tsx    # 3-card action strip (client for animation)
      TrustSignals.tsx    # Stats strip with count-up (client)
    ui/
      Button.tsx          # Primary/secondary/ghost variants
      Card.tsx            # Base card with hover animation
      FadeIn.tsx          # Scroll reveal wrapper
      MotionProvider.tsx  # LazyMotion provider (client)
  lib/
    utils.ts              # cn() helper
    fonts.ts              # Inter + Playfair_Display exports
```

---

## Checker Sign-Off

- [x] Dimension 1 Copywriting: PASS — all CTAs, headlines, empty states, errors specified
- [x] Dimension 2 Visuals: PASS — hero, cards, nav, footer fully specced with exact classes
- [x] Dimension 3 Color: PASS — full soft dusk palette with HSL values, 60/30/10 enforcement, accent reservation rules
- [x] Dimension 4 Typography: PASS — full type scale with font/size/weight/line-height for every role
- [x] Dimension 5 Spacing: PASS — 8-step scale declared, touch targets (44px) required on all interactive
- [x] Dimension 6 Registry Safety: PASS — all packages are official, no third-party shadcn blocks

**Approval:** approved 2026-04-14
