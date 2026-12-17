import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  experimental: {
    agentUpgrade: 'security',
  },
  async headers() {
    return [
      {
        // Los nombres son versionados; se pueden cachear de forma agresiva.
        source: '/videos/menu/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
    ]
  },
  async redirects() {
    return [
      // Slugs anteriores que ya no existen en la fuente de datos.
      {
        source: '/work/aura-tcg-torneos',
        destination: '/work/aura-torneos',
        permanent: true,
      },
      {
        source: '/work/cecilia-porta',
        destination: '/work',
        permanent: true,
      },
      {
        source: '/work/cuchadoras',
        destination: '/work',
        permanent: true,
      },
    ]
  },
}

export default nextConfig
