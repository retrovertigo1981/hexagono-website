import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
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
