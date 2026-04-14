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
