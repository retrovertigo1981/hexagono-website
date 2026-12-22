import type { Metadata } from 'next'
import { Navbar } from '@/components/Navbar'
import { Footer } from '@/components/Footer'
import { SmoothScroll } from '@/components/Smooth-scroll'
import { CustomCursor } from '@/components/custom-cursor'
import { GsapAnimations } from '@/components/gsap-animations'
import { WorkArchive } from '@/components/WorkArchive'
import { getProjects } from '@/data/projects'

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://hexagono8.cl'

export const metadata: Metadata = {
  title: 'Proyectos — Casos de estudio · HEXAGONO 8',
  description:
    'Cinco proyectos en producción: e-commerce, plataforma de torneos, cartografía artística digital, revista musical y sitio de marca. Problema, solución y resultado de cada caso.',
  alternates: {
    canonical: `${SITE_URL}/work`,
  },
  openGraph: {
    title: 'Proyectos — Casos de estudio · HEXAGONO 8',
    description:
      'Cinco proyectos en producción: e-commerce, plataforma de torneos, cartografía artística digital, revista musical y sitio de marca.',
    url: `${SITE_URL}/work`,
    siteName: 'HEXAGONO 8',
    locale: 'es_CL',
    type: 'website',
    images: [
      {
        url: `${SITE_URL}/opengraph-image.png`,
        width: 1200,
        height: 630,
        alt: 'HEXAGONO 8 — Estudio independiente de software para pymes',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Proyectos — Casos de estudio · HEXAGONO 8',
    description:
      'Cinco proyectos en producción: e-commerce, plataforma de torneos, cartografía artística digital, revista musical y sitio de marca.',
    images: [`${SITE_URL}/opengraph-image.png`],
  },
}

export default function WorkPage() {
  const projects = getProjects()

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Proyectos — HEXAGONO 8',
    description:
      'Casos de estudio de sistemas, e-commerce, plataformas y sitios de marca construidos por HEXAGONO 8.',
    url: `${SITE_URL}/work`,
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: projects.map((project, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: project.name,
        url: `${SITE_URL}/work/${project.slug}`,
      })),
    },
  }

  return (
    <>
      <SmoothScroll>
        <CustomCursor />
        <GsapAnimations />
        <Navbar />
        <main>
          <WorkArchive />
        </main>
        <Footer />
      </SmoothScroll>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </>
  )
}
