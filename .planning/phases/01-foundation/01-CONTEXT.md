# Phase 1: Foundation — Discussion Context

Generated: 2026-04-14
Status: Complete

## Summary

The foundation for Lost Dog Finder should feel like a premium emotional editorial — hopeful, heartfelt, and unhurried. Every design decision reinforces the mission: helping people find their lost dogs feels important, human, and worth trusting.

---

## Visual Direction

| Question | Decision |
|----------|----------|
| Overall visual mood | **Hopeful editorial** — evokes optimism, care, and emotional depth |
| Brand personality | **Elegant and heartfelt** — premium feel without being cold |
| Color direction | **Soft dusk palette** — warm mauves, dusty lavenders, golden ambers |
| Visual emphasis in hero | **Large emotional dog imagery** — photography takes center stage |
| Typography style | **Elegant editorial mix** — serif display + clean sans body |
| Surface / card feel | **Layered premium surfaces** — depth via glassmorphism, soft shadows |
| Photography vs illustration | **Mostly real photography** — authentic, trustworthy, emotional |

---

## Homepage Structure

| Question | Decision |
|----------|----------|
| Above-the-fold priority | **Emotional story first** — connect emotionally before asking for action |
| Primary CTA | **Start searching** — search is the primary user intent |
| Content after hero | **Quick actions + trust signals** — report/found buttons + stats/testimonials |

---

## Interaction Feel

| Question | Decision |
|----------|----------|
| Animation style | **Gentle and unhurried** — soft fades, smooth slides; nothing jarring |
| Scroll behavior | **Subtle reveal animations** — elements fade/slide in as they enter viewport |
| Hover & touch feedback | **Soft lift + glow** — cards elevate with warm shadow, buttons bloom with subtle glow |

---

## Design System Implications

### Color Palette (Soft Dusk)
- **Primary warm:** Dusty rose / mauve tones (`hsl(340, 30%, 55%)`)
- **Primary cool:** Dusty lavender (`hsl(260, 25%, 60%)`)
- **Accent gold:** Warm amber (`hsl(38, 70%, 60%)`)
- **Backgrounds:** Near-white warm (`hsl(30, 20%, 97%)`) + deep charcoal (`hsl(220, 20%, 12%)`)
- **Surface glass:** White/10–20% opacity with backdrop blur

### Typography
- **Display/Hero:** Serif (e.g., Playfair Display, Lora) — editorial authority
- **UI/Body:** Clean humanist sans (e.g., Inter, DM Sans) — readability
- **Accent:** Italic serif for emotional callouts

### Motion
- **Duration:** 400–600ms for reveals, 200ms for micro-interactions
- **Easing:** `ease-out` or custom cubic-bezier — nothing bouncy
- **Scroll reveals:** `IntersectionObserver` with `opacity + translateY(20px)` → `opacity:1 + translateY(0)`
- **Card hover:** `translateY(-4px)` + `box-shadow` warm glow
- **Button hover:** Subtle `glow` via `box-shadow` bloom, no scale

### Hero Section
- Full-bleed emotionally resonant dog photo
- Headline: Large serif with editorial weight
- Subhead: Soft, hopeful copy
- Single primary CTA: "Search for a lost dog"
- Secondary link: "Report a dog you found"

### After Hero
1. **Quick actions strip:** Report Lost | Report Found | Browse All
2. **Trust signals:** Dogs reunited count, community stats, how it works

---

## Notes for Planning Agent

- Prioritize LCP: hero image needs `priority` prop + AVIF format
- Motion lib: Use Motion (Framer Motion) with `LazyMotion` for deferred loading
- Scroll reveals: Consider `@formkit/auto-animate` or custom hook
- Tailwind v4 `@theme` should encode all color tokens from soft dusk palette
- Font loading: Use `next/font` with `display: swap` to avoid FOUT
- Dark mode: Not required for Phase 1 — focus on warm light theme
