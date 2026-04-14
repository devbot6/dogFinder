---
plan: "01"
phase: "01"
wave: 1
title: "Project Setup & Configuration"
objective: "Initialize Next.js 15 App Router project with TypeScript, configure Tailwind v4 PostCSS pipeline, install all required dependencies, and set up next.config.ts for AVIF image optimization."
depends_on: []
files_modified:
  - "package.json"
  - "postcss.config.mjs"
  - "next.config.ts"
  - "tsconfig.json"
  - ".eslintrc.json"
  - ".gitignore"
autonomous: true
requirements_addressed: [MOBI-01, MOBI-02, MOBI-03, MOBI-04, DESN-01, DESN-02, DESN-04]
---

# Plan 01 — Project Setup & Configuration

## Objective

Initialize the Next.js 15 App Router project in the existing repo directory, install all required dependencies from RESEARCH.md, configure Tailwind v4's PostCSS pipeline, and enable AVIF image optimization. This plan creates the technical foundation that all subsequent plans build on.

## Context

**Project root:** `C:\Users\ryals_av\Desktop\dogFinder`
**Stack:** Next.js 15, React 19, TypeScript 5, Tailwind CSS v4, Motion 12
**Critical:** create-next-app installs Tailwind v3 by default — must upgrade to v4 and convert PostCSS config.

---

## Tasks

<task id="1.1" title="Initialize Next.js 15 project">
<action>
Run create-next-app in the existing repo directory. Use `./` as the target to initialize in the current directory. Accept defaults for all prompts.

```powershell
cd C:\Users\ryals_av\Desktop\dogFinder
npx create-next-app@latest ./ --typescript --eslint --tailwind --src-dir --app --turbopack --no-import-alias --no-git
```

If prompted about existing files (README, package.json), respond YES to overwrite. The project is new — no source files to preserve.

Expected output: Creates `src/app/`, `src/app/layout.tsx`, `src/app/page.tsx`, `src/app/globals.css`, `package.json`, `tsconfig.json`, `postcss.config.mjs`, `next.config.ts`.
</action>
<read_first>
- `.planning/phases/01-foundation/01-RESEARCH.md` (stack setup section)
- `.planning/phases/01-foundation/01-CONTEXT.md` (tech decisions)
</read_first>
<acceptance_criteria>
- `package.json` exists and contains `"next"` dependency with version `^15`
- `src/app/layout.tsx` exists
- `src/app/page.tsx` exists
- `src/app/globals.css` exists
- `tsconfig.json` exists with `"paths": { "@/*": ["./src/*"] }`
- `postcss.config.mjs` exists
- `next.config.ts` exists
- `npx tsc --noEmit` exits with code 0
</acceptance_criteria>
</task>

<task id="1.2" title="Upgrade to Tailwind CSS v4 and configure PostCSS">
<action>
create-next-app installs Tailwind v3. Upgrade to v4 and switch to the CSS-first pipeline.

Step 1 — Install Tailwind v4 packages:
```bash
npm install tailwindcss@latest @tailwindcss/postcss@latest
```

Step 2 — Update `postcss.config.mjs` to use v4 plugin. Replace entire file content with:
```javascript
/** @type {import('postcss').Config} */
const config = {
  plugins: {
    '@tailwindcss/postcss': {},
  },
}

export default config
```

Step 3 — Remove `tailwind.config.ts` (or `tailwind.config.js`) if it was created by create-next-app. In Tailwind v4, config moves to CSS — the file is no longer needed:
```bash
del tailwind.config.ts 2>nul || del tailwind.config.js 2>nul || true
```

Step 4 — Verify `src/app/globals.css` starts with `@import "tailwindcss";` (create-next-app may have written `@tailwind base/components/utilities` directives). Replace if needed:
</action>
<read_first>
- `postcss.config.mjs` (current content from create-next-app)
- `src/app/globals.css` (current content to verify import style)
- `.planning/phases/01-foundation/01-RESEARCH.md` (Tailwind v4 configuration section)
</read_first>
<acceptance_criteria>
- `package.json` contains `"tailwindcss"` at version `^4` (not `^3`)
- `package.json` contains `"@tailwindcss/postcss"` at version `^4`
- `postcss.config.mjs` contains `'@tailwindcss/postcss': {}` (NOT `tailwindcss: {}`)
- No `tailwind.config.ts` or `tailwind.config.js` file exists in project root
- `src/app/globals.css` line 1 is `@import "tailwindcss";`
- `npm run build` exits with code 0 (validates PostCSS pipeline works)
</acceptance_criteria>
</task>

<task id="1.3" title="Install all required dependencies">
<action>
Install the full dependency set from RESEARCH.md in one command:

```bash
npm install motion clsx tailwind-merge lucide-react plaiceholder sharp
npm install --save-dev @types/node
```

Also install Radix UI primitives for Phase 2+ (install now to avoid dependency churn):
```bash
npm install @radix-ui/react-dialog @radix-ui/react-dropdown-menu @radix-ui/react-slot
```

Pin versions by checking what installed:
```bash
npm list motion tailwindcss @tailwindcss/postcss clsx tailwind-merge lucide-react
```

Expected: motion@^12, tailwindcss@^4, clsx@latest, tailwind-merge@latest, lucide-react@latest
</action>
<read_first>
- `package.json` (current dependencies)
- `.planning/phases/01-foundation/01-RESEARCH.md` (recommended dependencies section)
</read_first>
<acceptance_criteria>
- `package.json` contains `"motion"` dependency (version ^12 or later)
- `package.json` contains `"clsx"` dependency
- `package.json` contains `"tailwind-merge"` dependency
- `package.json` contains `"lucide-react"` dependency
- `package.json` contains `"plaiceholder"` dependency
- `package.json` contains `"sharp"` dependency
- `package.json` contains `"@radix-ui/react-dialog"` dependency
- `npm install` exits with code 0 (no peer dependency errors)
</acceptance_criteria>
</task>

<task id="1.4" title="Configure next.config.ts for AVIF and image optimization">
<action>
Update `next.config.ts` to enable AVIF format and configure image optimization. Replace entire file with:

```typescript
import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  images: {
    // Serve AVIF to supporting browsers, WebP as fallback
    formats: ['image/avif', 'image/webp'],
    // Remote image domains (will be needed once real dog photos are sourced)
    // remotePatterns: [],
  },
  // Turbopack is enabled via --turbopack flag in dev script
}

export default nextConfig
```

Verify the dev script in package.json uses turbopack:
- `package.json` scripts.dev should be `"next dev --turbopack"` (create-next-app with --turbopack sets this)
</action>
<read_first>
- `next.config.ts` (current content)
- `package.json` (verify dev script)
- `.planning/phases/01-foundation/01-RESEARCH.md` (Core Web Vitals Strategy section)
</read_first>
<acceptance_criteria>
- `next.config.ts` contains `formats: ['image/avif', 'image/webp']`
- `next.config.ts` contains `import type { NextConfig } from 'next'`
- `package.json` scripts.dev contains `--turbopack`
- `npx tsc --noEmit` exits with code 0
</acceptance_criteria>
</task>

<task id="1.5" title="Create src/lib/utils.ts utility helper">
<action>
Create the `cn()` class merging helper that all components will use. Create file `src/lib/utils.ts`:

```typescript
import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

/**
 * Merge Tailwind CSS classes conditionally.
 * Uses clsx for conditional logic + tailwind-merge to resolve conflicts.
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
```
</action>
<read_first>
- `.planning/phases/01-foundation/01-RESEARCH.md` (Utility Composition section)
</read_first>
<acceptance_criteria>
- `src/lib/utils.ts` exists
- `src/lib/utils.ts` contains `export function cn(`
- `src/lib/utils.ts` contains `twMerge(clsx(inputs))`
- `npx tsc --noEmit` exits with code 0
</acceptance_criteria>
</task>

---

## Verification

```bash
# TypeScript clean
npx tsc --noEmit

# Production build compiles
npm run build

# Key dependencies present
node -e "const pkg = require('./package.json'); ['next','motion','tailwindcss','clsx','tailwind-merge','lucide-react'].forEach(d => { if (!pkg.dependencies[d]) throw new Error('Missing: ' + d) }); console.log('All dependencies present')"

# PostCSS uses v4 plugin
node -e "const cfg = require('./postcss.config.mjs'); if (!cfg.default?.plugins?.['@tailwindcss/postcss']) throw new Error('Wrong PostCSS plugin'); console.log('PostCSS v4 configured')"
```

## must_haves

- [ ] Next.js 15 App Router project exists with TypeScript
- [ ] Tailwind CSS v4 fully configured (PostCSS pipeline, no tailwind.config.js)
- [ ] AVIF image format enabled in next.config.ts
- [ ] Motion 12, clsx, tailwind-merge, lucide-react installed
- [ ] `src/lib/utils.ts` with `cn()` helper exists
- [ ] `npm run build` passes without errors
