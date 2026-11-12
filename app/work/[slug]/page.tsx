// app/work/[slug]/page.tsx
// Server Component — sin 'use client'

import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getProjectBySlug, getAllProjectSlugs } from '@/data/projects'
import ProjectDetail from '@/components/ProjectDetail'
import { Navbar } from '@/components/Navbar'
import { Footer } from '@/components/Footer'
import { SmoothScroll } from '@/components/Smooth-scroll'
import { CustomCursor } from '@/components/custom-cursor'
import { GsapAnimations } from '@/components/gsap-animations'

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://hexagono8.vercel.app'

// ── Static generation ──────────────────────────────────────────────────────

export async function generateStaticParams() {
  return getAllProjectSlugs().map(slug => ({ slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const project = getProjectBySlug(slug)
  if (!project) return {}

  const url = `${SITE_URL}/work/${project.slug}`
  const title = `${project.name} — Caso de estudio · HEXAGONO 8`
  const description = `${project.outcome} ${project.summary}`

  return {
    title,
    description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title,
      description,
      url,
      siteName: 'HEXAGONO 8',
      locale: 'es_CL',
      type: 'article',
      images: project.cover.src
        ? [{ url: `${SITE_URL}${project.cover.src}`, alt: project.cover.alt }]
        : undefined,
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
    },
  }
}

// ── Page ───────────────────────────────────────────────────────────────────

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const project = getProjectBySlug(slug)

  if (!project) notFound()

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: project.name,
    description: project.summary,
    about: project.category,
    url: `${SITE_URL}/work/${project.slug}`,
    creator: {
      '@type': 'Organization',
      name: 'HEXAGONO 8',
      url: SITE_URL,
    },
    keywords: project.tech.map(tech => tech.name).join(', '),
    ...(project.cover.src ? { image: `${SITE_URL}${project.cover.src}` } : {}),
    ...(/^\d{4}$/.test(project.year) ? { dateCreated: `${project.year}-01-01` } : {}),
  }

  return (
    <>
      <SmoothScroll>
        <CustomCursor />
        <GsapAnimations />
        <Navbar />
        <main>
          <ProjectDetail project={project} />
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
