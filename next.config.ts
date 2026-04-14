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
