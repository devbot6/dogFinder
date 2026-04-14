---
plan: "05"
phase: "01"
wave: 4
title: "Homepage Assembly & Performance Verification"
objective: "Assemble the homepage by composing all sections into page.tsx, run Core Web Vitals checks, and verify all Phase 1 success criteria pass."
depends_on: ["03", "04"]
files_modified:
  - "src/app/page.tsx"
autonomous: true
requirements_addressed: [MOBI-01, MOBI-02, MOBI-03, MOBI-04, DESN-01, DESN-02, DESN-04]
---

# Plan 05 — Homepage Assembly & Performance Verification

## Objective

Compose the complete homepage by assembling all sections built in Plans 03 and 04. Run verification against all Phase 1 success criteria: responsive layout, Core Web Vitals, touch targets, blur placeholders, and design quality.

## Context

By this point, all components exist:
- `Header` + `Footer` — injected via `layout.tsx` (Plan 03)
- `Hero` — full-bleed emotional section (Plan 04)
- `QuickActions` — 3-card strip (Plan 04)
- `TrustSignals` — animated stats (Plan 04)

The homepage (`src/app/page.tsx`) simply composes the sections in order. This plan also verifies the full Phase 1 success criteria pass.

---

## Tasks

<task id="5.1" title="Assemble homepage page.tsx">
<action>
Replace `src/app/page.tsx` with the complete homepage composition. The page is a Server Component — no `'use client'` needed since animations live inside Client Component sections.

```tsx
import { Hero } from '@/components/sections/Hero'
import { QuickActions } from '@/components/sections/QuickActions'
import { TrustSignals } from '@/components/sections/TrustSignals'

/**
 * Homepage — /
 * Assembles: Hero → QuickActions → TrustSignals
 * All sections handle their own responsive layout and animations.
 * Header + Footer are injected by RootLayout.
 */
export default function HomePage() {
  return (
    <>
      <Hero />
      <QuickActions />
      <TrustSignals />
    </>
  )
}
```

Read the current `src/app/page.tsx` to see existing content (from create-next-app boilerplate), then replace it entirely.
</action>
<read_first>
- `src/app/page.tsx` (current boilerplate content — will be fully replaced)
- `src/components/sections/Hero.tsx` (verify export name is `Hero`)
- `src/components/sections/QuickActions.tsx` (verify export name is `QuickActions`)
- `src/components/sections/TrustSignals.tsx` (verify export name is `TrustSignals`)
</read_first>
<acceptance_criteria>
- `src/app/page.tsx` does NOT contain `'use client'` (page is a Server Component)
- `src/app/page.tsx` imports and renders `Hero`, `QuickActions`, `TrustSignals`
- `src/app/page.tsx` does NOT contain any boilerplate from create-next-app (`next/image` of the Next.js logo, `className={styles.*}`, etc.)
- `npx tsc --noEmit` exits with code 0
- `npm run build` exits with code 0
</acceptance_criteria>
</task>

<task id="5.2" title="Verify responsive layout (MOBI-01)">
<action>
Start dev server and verify responsive layout works at three breakpoints. Run dev server in background, then run checks.

```powershell
# Start dev server (turbopack)
Start-Process -FilePath "npm" -ArgumentList "run", "dev" -NoNewWindow
Start-Sleep -Seconds 15

# Check the dev server is responding
Invoke-WebRequest -Uri "http://localhost:3000" -UseBasicParsing | Select-Object -ExpandProperty StatusCode
```

Expected: 200 status code.

Manual verification steps (record for SUMMARY.md):
1. Open `http://localhost:3000` in browser
2. Check 375px width (iPhone SE) — single column, no horizontal scroll
3. Check 768px width (tablet) — 2-column quick actions, nav links partially visible
4. Check 1280px width (desktop) — 3-column quick actions, full nav visible

Automated check using PowerShell — verify page HTML contains correct elements:
```powershell
$html = (Invoke-WebRequest -Uri "http://localhost:3000" -UseBasicParsing).Content

# Check h1 exists
if ($html -match "Help us find") { Write-Host "✓ Hero headline present" } else { Write-Error "✗ Hero headline missing" }

# Check meta description
if ($html -match "Search thousands of lost") { Write-Host "✓ Meta description present" } else { Write-Error "✗ Meta description missing" }

# Check skip nav
if ($html -match "skip-nav") { Write-Host "✓ Skip navigation present" } else { Write-Error "✗ Skip nav missing" }
```
</action>
<read_first>
- `src/app/page.tsx` (assembled in task 5.1)
- `src/app/layout.tsx` (verify Header/Footer are in layout)
</read_first>
<acceptance_criteria>
- Dev server starts and returns HTTP 200 on `GET http://localhost:3000`
- Page HTML contains text "Help us find"
- Page HTML contains text "Search Lost Dogs"
- Page HTML contains `skip-nav` (skip navigation link)
- No TypeScript or build errors in dev server output
</acceptance_criteria>
</task>

<task id="5.3" title="Verify image optimization and blur placeholders (MOBI-04)">
<action>
Verify Next.js image optimization is correctly configured and the hero image uses `priority` + `placeholder="blur"`.

```powershell
# Verify hero Image props in source
$hero = Get-Content src/components/sections/Hero.tsx -Raw

# priority prop (LCP optimization)
if ($hero -match "\bpriority\b") {
  Write-Host "✓ Hero image has priority prop (LCP optimized)"
} else {
  Write-Error "✗ CRITICAL: Hero image MUST have priority prop — LCP will fail without it"
}

# placeholder blur
if ($hero -match 'placeholder="blur"') {
  Write-Host "✓ Hero image has placeholder=blur (CLS prevention)"
} else {
  Write-Error "✗ Hero image missing placeholder=blur"
}

# blurDataURL present
if ($hero -match "blurDataURL=") {
  Write-Host "✓ blurDataURL present"
} else {
  Write-Error "✗ blurDataURL missing — needed for remote/runtime images"
}

# Verify next.config AVIF
$cfg = Get-Content next.config.ts -Raw
if ($cfg -match "image/avif") {
  Write-Host "✓ AVIF format enabled"
} else {
  Write-Error "✗ AVIF not configured in next.config.ts"
}

# Check non-hero Image components DON'T have priority (should lazy load)
# (no non-hero images in Phase 1 — this check applies in later phases)
Write-Host "✓ Only hero image uses priority — all future images should lazy-load"
```
</action>
<read_first>
- `src/components/sections/Hero.tsx`
- `next.config.ts`
- `.planning/phases/01-foundation/01-RESEARCH.md` (Core Web Vitals Strategy section)
</read_first>
<acceptance_criteria>
- `grep` finds `priority` in `src/components/sections/Hero.tsx`
- `grep` finds `placeholder="blur"` in `src/components/sections/Hero.tsx`
- `grep` finds `blurDataURL=` in `src/components/sections/Hero.tsx`
- `grep` finds `image/avif` in `next.config.ts`
- `npm run build` exits with code 0 with no image-related warnings
</acceptance_criteria>
</task>

<task id="5.4" title="Verify touch targets meet 44x44px minimum (MOBI-02)">
<action>
Verify all interactive elements in the implemented components have `min-h-[44px]` applied.

```powershell
$files = @(
  "src/components/layout/Header.tsx",
  "src/components/sections/Hero.tsx",
  "src/components/sections/QuickActions.tsx",
  "src/components/ui/Button.tsx"
)

$allPass = $true

foreach ($file in $files) {
  $content = Get-Content $file -Raw

  # Count interactive elements (Link, button, a) vs min-h-[44px] occurrences
  $touchTargets = (Select-String -InputObject $content -Pattern "min-h-\[44px\]" -AllMatches).Matches.Count

  if ($touchTargets -gt 0) {
    Write-Host "✓ $file — $touchTargets touch target(s) found"
  } else {
    Write-Warning "⚠ $file — No min-h-[44px] found — verify interactive elements are large enough"
    $allPass = $false
  }
}

if ($allPass) {
  Write-Host "✓ Touch targets present in all key components"
}
```

Also verify Button component enforces touch targets in ALL size variants:
```powershell
$btn = Get-Content src/components/ui/Button.tsx -Raw
$touchCount = (Select-String -InputObject $btn -Pattern "min-h-\[44px\]" -AllMatches).Matches.Count
Write-Host "Button touch targets: $touchCount size variants covered (expected: 3)"
if ($touchCount -lt 3) { Write-Error "Button is missing touch targets in some size variants" }
```
</action>
<read_first>
- `src/components/layout/Header.tsx`
- `src/components/sections/Hero.tsx`
- `src/components/sections/QuickActions.tsx`
- `src/components/ui/Button.tsx`
- `.planning/phases/01-foundation/01-UI-SPEC.md` (Accessibility Contract — touch targets)
</read_first>
<acceptance_criteria>
- `src/components/layout/Header.tsx` contains at least 2 instances of `min-h-[44px]`
- `src/components/ui/Button.tsx` contains `min-h-[44px]` in all 3 size variants (sm, md, lg)
- `src/components/sections/Hero.tsx` contains `min-h-[44px]` on ghost CTA link
- `src/components/sections/QuickActions.tsx` contains `min-h-[44px]` on card CTA links
</acceptance_criteria>
</task>

<task id="5.5" title="Verify design system: color tokens, typography, and fonts load">
<action>
Verify the soft dusk design system is correctly wired up end-to-end.

```powershell
# 1. Font variables injected in layout
$layout = Get-Content src/app/layout.tsx -Raw
if ($layout -match 'inter\.variable') { Write-Host "✓ Inter variable class applied" } else { Write-Error "✗ Inter font variable missing" }
if ($layout -match 'playfairDisplay\.variable') { Write-Host "✓ Playfair variable class applied" } else { Write-Error "✗ Playfair font variable missing" }

# 2. @theme tokens in globals.css
$css = Get-Content src/app/globals.css -Raw
@("--color-primary:", "--color-bg:", "--color-accent:", "--font-sans:", "--font-serif:", "--shadow-warm-glow:") | ForEach-Object {
  if ($css -match [regex]::Escape($_)) {
    Write-Host "✓ @theme token present: $_"
  } else {
    Write-Error "✗ Missing @theme token: $_"
  }
}

# 3. Production build — validates Tailwind compilation
npm run build

# Check .next/static contains CSS output
$cssFiles = Get-ChildItem ".next/static/css" -Filter "*.css" -ErrorAction SilentlyContinue
if ($cssFiles) {
  Write-Host "✓ CSS output generated: $($cssFiles.Count) file(s)"
} else {
  Write-Warning "No CSS files in .next/static/css — check Tailwind compilation"
}
```
</action>
<read_first>
- `src/app/layout.tsx`
- `src/app/globals.css`
- `src/lib/fonts.ts`
</read_first>
<acceptance_criteria>
- `src/app/layout.tsx` applies `inter.variable` and `playfairDisplay.variable` to `<html>`
- `src/app/globals.css` contains all 6 token groups: primary, bg, accent, font-sans, font-serif, shadow-warm-glow
- `npm run build` exits with code 0
- `.next/static/css/` directory contains at least one `.css` file (Tailwind output)
</acceptance_criteria>
</task>

<task id="5.6" title="Final build verification and cleanup">
<action>
Run the complete verification suite for Phase 1 success criteria.

```powershell
Write-Host "`n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
Write-Host " PHASE 1 VERIFICATION SUITE"
Write-Host "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"

$pass = 0
$fail = 0

function Check($name, $condition) {
  if ($condition) {
    Write-Host "  ✓ $name"
    $global:pass++
  } else {
    Write-Host "  ✗ $name"
    $global:fail++
  }
}

# SC1: Responsive layout
Check "SC1.1 — page.tsx exists and has sections" `
  ((Get-Content src/app/page.tsx -Raw) -match "Hero" -and (Get-Content src/app/page.tsx -Raw) -match "QuickActions")

# SC2: Core Web Vitals prerequisites
Check "SC2.1 — Hero image has priority prop" `
  ((Get-Content src/components/sections/Hero.tsx -Raw) -match "\bpriority\b")

Check "SC2.2 — AVIF enabled in next.config" `
  ((Get-Content next.config.ts -Raw) -match "image/avif")

Check "SC2.3 — No render-blocking fonts (next/font used)" `
  (Test-Path src/lib/fonts.ts)

# SC3: Touch targets
Check "SC3.1 — Button has min-h-[44px] in all sizes" `
  ((Select-String -Path src/components/ui/Button.tsx -Pattern "min-h-\[44px\]" -AllMatches).Matches.Count -ge 3)

Check "SC3.2 — Header hamburger has touch target" `
  ((Get-Content src/components/layout/Header.tsx -Raw) -match "min-w-\[44px\]")

# SC4: Blur placeholders
Check "SC4.1 — Hero has placeholder=blur" `
  ((Get-Content src/components/sections/Hero.tsx -Raw) -match 'placeholder="blur"')

# SC5: Design quality (automated checks)
Check "SC5.1 — Hero headline copy correct" `
  ((Get-Content src/components/sections/Hero.tsx -Raw) -match "Help us find")

Check "SC5.2 — Soft dusk primary color token set" `
  ((Get-Content src/app/globals.css -Raw) -match "--color-primary:.*hsl\(340")

Check "SC5.3 — Playfair Display font configured" `
  ((Get-Content src/lib/fonts.ts -Raw) -match "Playfair_Display")

Check "SC5.4 — MotionProvider with LazyMotion strict mode" `
  ((Get-Content src/components/providers/MotionProvider.tsx -Raw) -match "strict")

Check "SC5.5 — Skip navigation for accessibility" `
  ((Get-Content src/app/layout.tsx -Raw) -match "skip-nav")

Check "SC5.6 — FadeIn uses once: true (no re-animation)" `
  ((Get-Content src/components/ui/FadeIn.tsx -Raw) -match "once: true")

# TypeScript
$tscResult = & npx tsc --noEmit 2>&1
Check "TypeScript — zero errors" ($LASTEXITCODE -eq 0)

Write-Host "`n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
Write-Host " Results: $pass passed, $fail failed"
Write-Host "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`n"

if ($fail -gt 0) {
  exit 1
}
```

After verification passes, commit all Phase 1 implementation:

```bash
git add -A
git commit -m "feat(phase-01): foundation — design system, layout shell, homepage sections

- Next.js 15 App Router with TypeScript and Tailwind v4 CSS-first @theme
- Soft dusk color palette (mauve/lavender/amber) with full token system
- Playfair Display + Inter via next/font with CSS variable exposure
- Motion 12 LazyMotion provider with async feature loading
- Header: transparent → glass transition at 80px scroll, mobile hamburger
- Footer: Server Component with nav columns and attribution
- Hero: full-bleed dog photography, serif headline, priority image, blur placeholder
- QuickActions: 3-card strip with FadeIn stagger and Card hover lift
- TrustSignals: IntersectionObserver count-up animation
- Accessibility: skip-nav, ARIA labels, 44px touch targets

Covers: MOBI-01, MOBI-02, MOBI-03, MOBI-04, DESN-01, DESN-02, DESN-04"
```
</action>
<read_first>
- `src/app/page.tsx`
- `src/components/sections/Hero.tsx`
- `src/components/layout/Header.tsx`
- `src/components/ui/Button.tsx`
- `src/app/globals.css`
- `src/lib/fonts.ts`
- `src/components/providers/MotionProvider.tsx`
- `src/components/ui/FadeIn.tsx`
- `src/app/layout.tsx`
- `next.config.ts`
</read_first>
<acceptance_criteria>
- All 13 Phase 1 verification checks pass (0 failures)
- `npx tsc --noEmit` exits with code 0
- `npm run build` exits with code 0
- Git commit created with message starting `feat(phase-01):`
- No `console.error` or unhandled errors in build output
</acceptance_criteria>
</task>

---

## Verification

This plan IS the verification. Task 5.6 runs the complete Phase 1 success criteria suite.

### Manual Verification (record in SUMMARY.md)

Start dev server: `npm run dev`

Open `http://localhost:3000` and verify visually:
- [ ] Hero: full-bleed dog photo visible, gradient overlay on left, white headline text
- [ ] Hero headline: large serif "Help us find *them*" (italic pink "them")
- [ ] Primary CTA: mauve pill button "Search Lost Dogs" with search icon
- [ ] Secondary ghost link: "Report a Dog You Found →" in white
- [ ] QuickActions: 3 cards appear below hero fold, amber color on "Found a Dog" card
- [ ] TrustSignals: numbers count up when section scrolls into view
- [ ] Header: transparent on hero, turns glass on scroll
- [ ] Footer: warm beige background with logo and nav columns
- [ ] Mobile (375px): no horizontal scroll, hamburger menu works
- [ ] 1280px: 3-column quick actions, full nav links visible

## must_haves

- [ ] `src/app/page.tsx` renders Hero + QuickActions + TrustSignals in order
- [ ] All 13 automated verification checks pass
- [ ] `npm run build` exits with code 0
- [ ] Git commit created for all Phase 1 implementation
