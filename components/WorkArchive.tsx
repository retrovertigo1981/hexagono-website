import Link from 'next/link'
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import { getProjects } from '@/data/projects'
import { ProjectMedia } from '@/components/project-media'

const projects = getProjects()
const liveCount = projects.filter(project => project.liveUrl).length

export function WorkArchive() {
  return (
    <div className="bg-background text-foreground">
      {/* ── Header ────────────────────────────────────────────────────────── */}
      <section className="border-t border-white/[0.07] px-6 pb-14 pt-[130px] md:px-12 md:pb-20 md:pt-[150px]">
        <div className="mx-auto max-w-[1300px]">
          <Link
            href="/#work"
            className="rv inline-flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.22em] text-white/35 transition-colors hover:text-primary"
          >
            <ArrowLeft size={12} />
            Volver al inicio
          </Link>

          <div className="rv mt-10 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-primary">
                01 — Proyectos en producción
              </p>
              <h1 className="mt-4 text-[clamp(2.8rem,6vw,5rem)] font-extrabold leading-[0.96] tracking-[-0.055em]">
                Trabajo real.
                <br />
                <span className="text-primary">Resultados concretos.</span>
              </h1>
            </div>

            <div className="max-w-md md:text-right">
              <p className="text-[14px] leading-[1.8] text-white/40">
                Cinco proyectos, cinco problemas distintos. Todos los sitios están en
                producción: puedes abrirlos, comprarlos y usarlos hoy.
              </p>
              <div className="mt-6 flex flex-wrap gap-5 md:justify-end">
                <div className="flex items-baseline gap-2">
                  <span className="text-[1.35rem] font-extrabold tracking-[-0.03em] text-primary">
                    {String(projects.length).padStart(2, '0')}
                  </span>
                  <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-white/25">
                    casos
                  </span>
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="text-[1.35rem] font-extrabold tracking-[-0.03em] text-primary">
                    {String(liveCount).padStart(2, '0')}
                  </span>
                  <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-white/25">
                    en vivo
                  </span>
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="text-[1.35rem] font-extrabold tracking-[-0.03em] text-primary">
                    00
                  </span>
                  <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-white/25">
                    plantillas
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Grid ──────────────────────────────────────────────────────────── */}
      <section className="px-6 pb-20 md:px-12 md:pb-28">
        <div className="mx-auto grid max-w-[1300px] grid-cols-1 gap-4 md:grid-cols-2 md:gap-5">
          {projects.map((project, index) => (
            <article
              key={project.slug}
              className="rv group relative overflow-hidden rounded-sm border border-white/[0.07] bg-card transition-colors duration-300 hover:border-white/[0.16]"
            >
              <Link
                href={`/work/${project.slug}`}
                aria-label={`Ver caso ${project.name}`}
                className="absolute inset-0 z-10"
              />

              <div className="relative aspect-[16/10] overflow-hidden bg-[#0d0d0d]">
                <ProjectMedia
                  image={project.cover}
                  projectName={project.name}
                  className="h-full w-full"
                  sizes="(max-width: 768px) 100vw, 50vw"
                  tone={index % 2 === 0 ? 'amber' : 'cyan'}
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-transparent to-transparent" />

                <div className="absolute left-4 top-4 z-20 flex items-center gap-2">
                  <span className="rounded-full border border-white/15 bg-black/40 px-2.5 py-1 font-mono text-[9px] tracking-[0.16em] text-white/60 backdrop-blur-sm">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="rounded-full border border-primary/25 bg-primary/[0.08] px-2.5 py-1 font-mono text-[8px] uppercase tracking-[0.14em] text-primary">
                    {project.status}
                  </span>
                </div>

                <span className="absolute bottom-4 right-4 z-20 font-mono text-[9px] uppercase tracking-[0.16em] text-white/25">
                  {project.year}
                </span>
              </div>

              <div className="relative p-6 md:p-7">
                <p className="font-mono text-[9px] uppercase tracking-[0.22em] text-white/30">
                  {project.type}
                </p>
                <h2 className="mt-2 text-[clamp(1.5rem,2.4vw,2.2rem)] font-extrabold tracking-[-0.04em] text-white">
                  {project.name}
                </h2>
                <p className="mt-2 text-[15px] leading-[1.6] text-white/70">
                  {project.outcome}
                </p>
                <p className="mt-1.5 max-w-xl text-[12.5px] leading-[1.65] text-white/30">
                  {project.summary}
                </p>

                <div className="mt-5 flex flex-wrap items-center gap-2">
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

                <div className="mt-6 flex items-center justify-between border-t border-white/[0.07] pt-4">
                  <span className="inline-flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-primary">
                    Ver caso
                    <ArrowRight
                      size={13}
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </span>

                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="relative z-20 inline-flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.14em] text-white/30 transition-colors hover:text-accent"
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
      </section>

      {/* ── CTA ───────────────────────────────────────────────────────────── */}
      <section className="border-t border-white/[0.07] px-6 py-16 md:px-12 md:py-20">
        <div className="mx-auto flex max-w-[1300px] flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="font-mono text-[9px] uppercase tracking-[0.24em] text-primary">
              ¿El próximo caso es el tuyo?
            </p>
            <p className="mt-2 max-w-2xl text-[clamp(1.35rem,2.4vw,2rem)] font-extrabold leading-[1.05] tracking-[-0.04em]">
              Cuéntame qué se está rompiendo en tu operación.
            </p>
          </div>
          <Link
            href="/#contacto"
            className="inline-flex shrink-0 items-center justify-center gap-2.5 rounded-sm bg-primary px-6 py-3.5 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#0A0A0A] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#ff825a]"
          >
            Hablemos
            <ArrowRight size={14} />
          </Link>
        </div>
      </section>
    </div>
  )
}
