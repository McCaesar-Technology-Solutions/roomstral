import type { NextConfig } from 'next'

const demoUrl =
  process.env.NEXT_PUBLIC_DEMO_URL?.trim() ||
  'https://roomstral-demo.vercel.app/?fresh=1'

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: '/demo', destination: demoUrl, permanent: false },
      { source: '/try', destination: demoUrl, permanent: false },
      { source: '/try-demo', destination: demoUrl, permanent: false },
    ]
  },
}

export default nextConfig
