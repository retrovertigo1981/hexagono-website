'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowRight, ArrowUpRight, Radio } from 'lucide-react'
import { getProjects } from '@/data/projects'
import { ProjectMedia } from '@/components/project-media'

const projects = getProjects()

const stats = [
  { value: String(projects.length).padStart(2, '0'), label: 'casos' },
  {
    value: String(projects.filter(project => project.liveUrl).length).padStart(2, '0'),
    label: 'en vivo',
  },
  { value: '00', label: 'plantillas' },
]

export function WorkSection() {
  const [active, setActive] = useState(0)
  const activeProject = projects[active]

  return (
    <section
      id="work"
      className="relative border-t border-white/[0.07] bg-background px-6 py-20 md:px-12 md:py-28"
    >
      <div className="mx-auto max-w-[1300px]">
        {/* ── Header ─────────────────────────────────────────────────────── */}
        <div className="rv flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-primary">
              01 — Proyectos en producción
            </p>
            <h2 className="mt-4 text-[clamp(2.8rem,5vw,4.5rem)] font-extrabold leading-[0.98] tracking-[-0.05em]">
              Trabajo real.
              <br />
              <span className="text-primary">Resultados concretos.</span>
            </h2>
          </div>

          <div className="max-w-md md:text-right">
            <p className="text-[14px] leading-[1.8] text-white/40">
              Cinco proyectos, cinco problemas distintos. No son maquetas:
              son sitios que puedes abrir, comprar y usar hoy.
            </p>
            <div className="mt-6 flex flex-wrap gap-5 md:justify-end">
              {stats.map(stat => (
                <div key={stat.label} className="flex items-baseline gap-2">
                  <span className="text-[1.35rem] font-extrabold tracking-[-0.03em] text-primary">
                    {stat.value}
                  </span>
                  <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-white/25">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── Desktop: preview sticky + índice ───────────────────────────── */}
        <div className="mt-12 hidden gap-12 lg:grid lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] xl:gap-16">
          {/* Preview */}
          <div className="hidden lg:block">
            <div className="sticky top-28">
              <div className="relative aspect-[16/10] overflow-hidden rounded-sm border border-white/[0.07] bg-[#141414]">
                {projects.map((project, index) => (
                  <div
                    key={project.slug}
                    className={`absolute inset-0 transition-opacity duration-500 ${
                      index === active ? 'opacity-100' : 'opacity-0'
                    }`}
                    aria-hidden={index !== active}
                  >
                    <ProjectMedia
                      image={project.cover}
                      projectName={project.name}
                      className="h-full w-full"
                      sizes="(max-width: 1280px) 44vw, 560px"
                      tone={index % 2 === 0 ? 'amber' : 'cyan'}
                    />
                  </div>
                ))}

                {/* Overlay inferior */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/30 to-transparent" />

                <div className="absolute inset-x-0 bottom-0 p-6 xl:p-8">
                  <div className="flex items-end justify-between gap-6">
                    <div className="min-w-0">
                      <p className="font-mono text-[9px] uppercase tracking-[0.22em] text-white/40">
                        {activeProject.type}
                      </p>
                      <h3 className="mt-2 truncate text-[clamp(1.4rem,2.4vw,2.1rem)] font-extrabold tracking-[-0.04em] text-white">
                        {activeProject.name}
                      </h3>
                      <p className="mt-2 max-w-md text-[13px] leading-[1.6] text-white/50">
                        {activeProject.outcome}
                      </p>
                    </div>
                    <span className="shrink-0 font-mono text-[10px] tracking-[0.15em] text-white/25">
                      {String(active + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
                    </span>
                  </div>

                  {activeProject.liveUrl && (
                    <a
                      href={activeProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-5 inline-flex items-center gap-2 rounded-sm border border-primary/30 bg-primary/[0.08] px-3.5 py-2 font-mono text-[9px] font-bold uppercase tracking-[0.16em] text-primary transition-colors duration-200 hover:bg-primary hover:text-[#0A0A0A]"
                    >
                      <Radio size={11} />
                      Ver sitio en vivo
                      <ArrowUpRight size={11} />
                    </a>
                  )}
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.18em] text-white/20">
                <span>Vista previa</span>
                <span>Hover o tab para cambiar</span>
              </div>
            </div>
          </div>

          {/* Índice */}
          <div className="flex flex-col">
            {projects.map((project, index) => {
              const isActive = index === active

              return (
                <article
                  key={project.slug}
                  className={`group relative border-t border-white/[0.07] transition-colors duration-300 ${
                    isActive ? 'bg-primary/[0.035]' : 'hover:bg-white/[0.015]'
                  }`}
                  onMouseEnter={() => setActive(index)}
                >
                  {/* Link principal: cubre la fila */}
                  <Link
                    href={`/work/${project.slug}`}
                    aria-label={`Ver caso ${project.name}`}
                    className="absolute inset-0 z-10"
                    onFocus={() => setActive(index)}
                  />

                  {/* Acento activo */}
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 top-0 h-full w-px bg-primary transition-opacity duration-300 ${
                      isActive ? 'opacity-100' : 'opacity-0'
                    }`}
                  />

                  <div className="relative px-5 py-7 md:px-6 md:py-8">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-center gap-4">
                        <span
                          className={`font-mono text-[10px] tracking-[0.18em] transition-colors duration-300 ${
                            isActive ? 'text-primary' : 'text-white/25'
                          }`}
                        >
                          {String(index + 1).padStart(2, '0')}
                        </span>
                        <span className="font-mono text-[9px] uppercase tracking-[0.22em] text-white/30">
                          {project.type}
                        </span>
                      </div>
                      <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-white/20">
                        {project.year}
                      </span>
                    </div>

                    <h3
                      className={`mt-4 text-[clamp(1.5rem,2.2vw,2.1rem)] font-extrabold tracking-[-0.04em] transition-colors duration-300 ${
                        isActive ? 'text-white' : 'text-white/55 group-hover:text-white'
                      }`}
                    >
                      {project.name}
                    </h3>

                    <p
                      className={`mt-2 max-w-2xl text-[14px] leading-[1.65] transition-colors duration-300 ${
                        isActive ? 'text-white/70' : 'text-white/35'
                      }`}
                    >
                      {project.outcome}
                    </p>
                    <p className="mt-1.5 max-w-2xl text-[12.5px] leading-[1.65] text-white/25">
                      {project.summary}
                    </p>

                    <div className="mt-4 flex flex-wrap items-center gap-2">
                      {project.tech.slice(0, 4).map(tech => (
                        <span
                          key={tech.name}
                          className="inline-flex items-center gap-1.5 rounded-[2px] border border-white/[0.07] px-2 py-1 font-mono text-[9px] tracking-[0.08em] text-white/35"
                        >
                          <span
                            className="h-1 w-1 rounded-full"
                            style={{ backgroundColor: tech.color }}
                          />
                          {tech.name}
                        </span>
                      ))}
                    </div>

                    <div className="mt-5 flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-primary">
                      Ver caso
                      <ArrowRight
                        size={13}
                        className={`transition-transform duration-300 ${
                          isActive ? 'translate-x-1' : ''
                        }`}
                      />
                    </div>
                  </div>

                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Abrir ${project.name} en producción`}
                      className="absolute bottom-7 right-5 z-20 hidden items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.14em] text-white/25 transition-colors duration-200 hover:text-accent md:inline-flex"
                      onFocus={() => setActive(index)}
                    >
                      Sitio en vivo
                      <ArrowUpRight size={11} />
                    </a>
                  )}
                </article>
              )
            })}

            <div className="mt-6 flex items-center justify-between border-t border-white/[0.07] pt-5">
              <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-white/25">
                {String(projects.length).padStart(2, '0')} casos · Todos en producción
              </p>
              <Link
                href="/work"
                className="group inline-flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-white/50 transition-colors hover:text-primary"
              >
                Ver todos los casos
                <ArrowRight size={13} className="transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>

        {/* ── Móvil: cards apiladas ──────────────────────────────────────── */}
        <div className="mt-10 grid gap-4 lg:hidden">
          {projects.map((project, index) => (
            <article
              key={project.slug}
              className="overflow-hidden rounded-sm border border-white/[0.07] bg-[#141414]"
            >
              <div className="relative aspect-[16/10]">
                <ProjectMedia
                  image={project.cover}
                  projectName={project.name}
                  className="h-full w-full"
                  sizes="100vw"
                  tone={index % 2 === 0 ? 'amber' : 'cyan'}
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-transparent to-transparent" />
                <span className="absolute left-4 top-4 rounded-full border border-white/15 bg-black/40 px-2.5 py-1 font-mono text-[9px] tracking-[0.16em] text-white/60 backdrop-blur-sm">
                  {String(index + 1).padStart(2, '0')}
                </span>
              </div>

              <div className="p-5">
                <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-primary">
                  {project.type}
                </p>
                <h3 className="mt-2 text-[1.45rem] font-extrabold tracking-[-0.04em] text-white">
                  {project.name}
                </h3>
                <p className="mt-2 text-[14px] leading-[1.6] text-white/65">
                  {project.outcome}
                </p>
                <p className="mt-1.5 text-[12.5px] leading-[1.6] text-white/30">
                  {project.summary}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {project.tech.slice(0, 4).map(tech => (
                    <span
                      key={tech.name}
                      className="inline-flex items-center gap-1.5 rounded-[2px] border border-white/[0.07] px-2 py-1 font-mono text-[9px] tracking-[0.08em] text-white/35"
                    >
                      <span
                        className="h-1 w-1 rounded-full"
                        style={{ backgroundColor: tech.color }}
                      />
                      {tech.name}
                    </span>
                  ))}
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-white/[0.07] pt-4">
                  <Link
                    href={`/work/${project.slug}`}
                    className="inline-flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-primary"
                  >
                    Ver caso
                    <ArrowRight size={13} />
                  </Link>

                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.14em] text-white/35"
                    >
                      Sitio en vivo
                      <ArrowUpRight size={11} />
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Enlace al índice en móvil */}
        <div className="mt-6 flex justify-center lg:hidden">
          <Link
            href="/work"
            className="group inline-flex items-center gap-2 rounded-sm border border-white/[0.07] px-5 py-3 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-white/50 transition-colors hover:border-primary/30 hover:text-primary"
          >
            Ver todos los casos
            <ArrowRight size={13} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        {/* ── CTA ────────────────────────────────────────────────────────── */}
        <div className="rv mt-14 flex flex-col gap-6 border-t border-white/[0.07] pt-8 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="font-mono text-[9px] uppercase tracking-[0.24em] text-primary">
              ¿El próximo caso es el tuyo?
            </p>
            <p className="mt-2 max-w-2xl text-[clamp(1.35rem,2.4vw,2rem)] font-extrabold leading-[1.05] tracking-[-0.04em]">
              Cuéntame qué se está rompiendo en tu operación.
            </p>
          </div>

          <Link
            href="#contacto"
            className="inline-flex shrink-0 items-center justify-center gap-2.5 rounded-sm bg-primary px-6 py-3.5 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#0A0A0A] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#ff825a]"
          >
            Hablemos
            <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </section>
  )
}
