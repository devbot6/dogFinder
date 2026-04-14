import type { Metadata, Viewport } from 'next'
import { inter, playfairDisplay } from '@/lib/fonts'
import { MotionProvider } from '@/components/providers/MotionProvider'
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
        <MotionProvider>
          {children}
        </MotionProvider>
      </body>
    </html>
  )
}
