import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: '/demo', destination: '/?request=1', permanent: false },
      { source: '/try', destination: '/?request=1', permanent: false },
      { source: '/try-demo', destination: '/?request=1', permanent: false },
    ]
  },
}

export default nextConfig
