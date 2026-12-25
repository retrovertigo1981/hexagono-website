"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from "lucide-react";
import type { Project, ProjectImage } from "@/data/projects";
import { getAdjacentProjects } from "@/data/projects";
import { ProjectMedia } from "@/components/project-media";
import { TechIcon } from "@/components/tech-icon";

// ─────────────────────────────────────────────────────────────────────────────
// Sub-components
// ─────────────────────────────────────────────────────────────────────────────

function StatusBadge({ status }: { status: Project["status"] }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-accent/25 px-3.5 py-1.5 font-mono text-[9px] uppercase tracking-[0.2em] text-accent">
      <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse motion-reduce:animate-none" />
      {status}
    </span>
  );
}

function SectionTag({ children }: { children: React.ReactNode }) {
  return (
    <p className="mb-5 flex items-center gap-2.5 font-mono text-[9px] uppercase tracking-[0.3em] text-primary before:h-px before:w-5 before:bg-primary before:opacity-50 before:content-['']">
      {children}
    </p>
  );
}

function Callout({
  label,
  text,
  variant = "amber",
}: {
  label: string;
  text: string;
  variant?: "amber" | "cyan";
}) {
  const borderColor = variant === "cyan" ? "border-accent" : "border-primary";
  const bgColor =
    variant === "cyan" ? "bg-accent/[0.035]" : "bg-primary/[0.04]";
  const labelColor = variant === "cyan" ? "text-accent" : "text-primary";

  return (
    <div
      className={`mb-12 border-l-2 ${borderColor} ${bgColor} px-6 py-6 md:px-7`}
    >
      <p
        className={`mb-2.5 font-mono text-[8px] uppercase tracking-[0.3em] ${labelColor}`}
      >
        {label}
      </p>
      <p className="text-[15px] leading-[1.8] text-white/60">{text}</p>
    </div>
  );
}

function DetailThumb({
  img,
  index,
  projectName,
}: {
  img: ProjectImage;
  index: number;
  projectName: string;
}) {
  return (
    <figure className="group overflow-hidden rounded-md border border-white/[0.08] bg-[#0d0d0d] transition-colors duration-300 hover:border-primary/25">
      <div className="relative aspect-[16/10] overflow-hidden">
        <ProjectMedia
          image={img}
          projectName={projectName}
          compact
          className="h-full w-full"
          sizes="(max-width: 640px) 100vw, 420px"
        />
        <span className="absolute right-3 top-3 z-10 rounded-full border border-white/15 bg-black/50 px-2 py-0.5 font-mono text-[8px] tracking-[0.15em] text-white/65 backdrop-blur-sm">
          {String(index + 2).padStart(2, "0")}
        </span>
      </div>
      {(img.label || img.caption) && (
        <figcaption className="border-t border-white/[0.07] px-3 py-2.5">
          {img.label && (
            <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-primary/80">
              {img.label}
            </p>
          )}
          {img.caption && (
            <p className="mt-1 text-[11px] leading-[1.5] text-white/45">
              {img.caption}
            </p>
          )}
        </figcaption>
      )}
    </figure>
  );
}

function MetaItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-1.5">
      <span className="font-mono text-[8px] uppercase tracking-[0.3em] text-white/25">
        {label}
      </span>
      <span className="font-mono text-[11px] font-bold tracking-[0.06em] text-white">
        {value}
      </span>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Main component
// ─────────────────────────────────────────────────────────────────────────────

interface ProjectDetailProps {
  project: Project;
}

export default function ProjectDetail({ project }: ProjectDetailProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { prev, next } = getAdjacentProjects(project.slug);

  // ── GSAP animations ───────────────────────────────────────────────────────
  useLayoutEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let mounted = true;
    let ctx: { revert: () => void } | undefined;

    const init = async () => {
      const { gsap } = await import("gsap");
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      if (!mounted) return;

      gsap.registerPlugin(ScrollTrigger);

      ctx = gsap.context(() => {
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
        tl.fromTo(
          ".pd-hero-tag",
          { y: 24, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.7, stagger: 0.08, delay: 0.15 },
        )
          .fromTo(
            ".pd-hero-title",
            { y: 50, opacity: 0 },
            { y: 0, opacity: 1, duration: 1 },
            "-=.35",
          )
          .fromTo(
            ".pd-hero-outcome",
            { y: 24, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.8, stagger: 0.08 },
            "-=.55",
          )
          .fromTo(
            ".pd-hero-meta",
            { y: 20, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.7 },
            "-=.5",
          );

        gsap.utils.toArray<HTMLElement>(".pd-rv").forEach((el, index) => {
          gsap.fromTo(
            el,
            { y: 30, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.7,
              ease: "power3.out",
              delay: (index % 4) * 0.06,
              scrollTrigger: {
                trigger: el,
                start: "top 90%",
                toggleActions: "play none none none",
              },
            },
          );
        });
      });
    };

    init();

    return () => {
      mounted = false;
      ctx?.revert();
    };
  }, []);

  // ── Hex canvas ────────────────────────────────────────────────────────────
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const maybeCtx = canvas.getContext("2d");
    if (!maybeCtx) return;
    const ctx: CanvasRenderingContext2D = maybeCtx;

    let animId: number;
    let hexes: {
      x: number;
      y: number;
      r: number;
      pulse: number;
      speed: number;
      g: number;
    }[] = [];
    let mhx = -9999;
    let mhy = -9999;

    const handleMouse = (event: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mhx = event.clientX - rect.left;
      mhy = event.clientY - rect.top;
    };

    function hexPath(x: number, y: number, r: number) {
      ctx.beginPath();
      for (let i = 0; i < 6; i++) {
        const angle = (Math.PI / 180) * (60 * i - 30);
        if (i === 0) {
          ctx.moveTo(x + r * Math.cos(angle), y + r * Math.sin(angle));
        } else {
          ctx.lineTo(x + r * Math.cos(angle), y + r * Math.sin(angle));
        }
      }
      ctx.closePath();
    }

    function buildHexes(width: number, height: number) {
      hexes = [];
      const r = 36;
      const rw = r * Math.sqrt(3);
      const rh = r * 1.5;
      for (let row = -1; row < height / rh + 2; row++) {
        for (let col = -1; col < width / rw + 2; col++) {
          hexes.push({
            x: col * rw + (row % 2 === 0 ? 0 : rw / 2),
            y: row * rh,
            r,
            pulse: Math.random() * Math.PI * 2,
            speed: 0.003 + Math.random() * 0.004,
            g: 0,
          });
        }
      }
    }

    function resize() {
      if (!canvas) return;
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
      if (canvas.width === 0 || canvas.height === 0) return;
      buildHexes(canvas.width, canvas.height);
    }

    function draw(time = 0) {
      if (!canvas || !ctx) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      hexes.forEach((hex) => {
        const distance = Math.hypot(hex.x + hex.r - mhx, hex.y - mhy);
        const target = distance < 200 ? 1 - distance / 200 : 0;
        hex.g += (target - hex.g) * 0.07;
        const pulse = 0.1 + Math.sin(time * 0.0008 + hex.pulse) * 0.1;
        hexPath(hex.x, hex.y, hex.r);
        ctx.strokeStyle =
          hex.g > 0.05
            ? `rgba(255,107,53,${pulse + hex.g * 0.9})`
            : `rgba(0,240,255,${pulse})`;
        ctx.lineWidth = 0.5 + hex.g * 0.8;
        ctx.stroke();
        if (hex.g > 0.12) {
          ctx.fillStyle = `rgba(255,107,53,${hex.g * 0.2})`;
          ctx.fill();
        }
      });
      animId = requestAnimationFrame(draw);
    }

    resize();
    draw();
    window.addEventListener("resize", resize);
    document.addEventListener("mousemove", handleMouse);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
      document.removeEventListener("mousemove", handleMouse);
    };
  }, []);

  return (
    <div className="overflow-x-hidden bg-background font-sans text-foreground">
      {/* ── HERO ──────────────────────────────────────────────────────────── */}
      <section className="relative flex min-h-[88vh] flex-col justify-end overflow-hidden px-6 pb-16 pt-[120px] md:px-12 md:pb-20">
        <canvas
          ref={canvasRef}
          className="absolute inset-0 h-full w-full opacity-[0.30]"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[rgba(10,10,10,.65)] via-[rgba(10,10,10,.35)] to-[rgba(255,107,53,.04)]" />

        <div className="relative z-10 mx-auto w-full max-w-[1300px]">
          <div className="pd-hero-tag flex flex-wrap items-center justify-between gap-4">
            <Link
              href="/work"
              className="inline-flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.22em] text-white/35 transition-colors hover:text-primary"
            >
              <ArrowLeft size={12} />
              Todos los proyectos
            </Link>
            <StatusBadge status={project.status} />
          </div>

          <p className="pd-hero-tag mt-12 flex items-center gap-3 font-mono text-[9px] uppercase tracking-[0.3em] text-primary before:h-px before:w-8 before:bg-primary before:opacity-50 before:content-['']">
            {project.category}
          </p>

          <h1 className="pd-hero-title mt-5 text-[clamp(3.5rem,8vw,7.5rem)] font-extrabold leading-[0.92] tracking-[-0.055em]">
            {project.title}
            <br />
            <em className="not-italic text-primary">{project.titleAccent}</em>
          </h1>

          <p className="pd-hero-outcome mt-7 max-w-3xl text-[clamp(1.15rem,2.2vw,1.75rem)] font-semibold leading-[1.3] tracking-[-0.02em] text-white/85">
            {project.outcome}
          </p>
          <p className="pd-hero-outcome mt-3 max-w-2xl text-[14px] leading-[1.8] text-white/40">
            {project.summary}
          </p>

          <div className="pd-hero-meta mt-10 flex flex-wrap items-center gap-x-8 gap-y-5 border-t border-white/[0.07] pt-7">
            <MetaItem label="Cliente" value={project.client} />
            <MetaItem label="Ciudad" value={project.location} />
            <MetaItem label="Alcance" value={project.projectType} />
            <MetaItem label="Año" value={project.year} />
            <MetaItem label="Plazo" value={project.deliveryTime} />

            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-0 inline-flex w-full items-center justify-center gap-2 rounded-sm bg-primary px-5 py-3 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#0A0A0A] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#ff825a] sm:ml-auto sm:mt-0 sm:w-auto"
              >
                Ver sitio en vivo
                <ArrowUpRight size={13} />
              </a>
            )}
          </div>
        </div>
      </section>

      {/* ── IMAGEN PRINCIPAL ──────────────────────────────────────────────── */}
      <div className="border-y border-white/[0.07] bg-card">
        <div className="mx-auto max-w-[1300px] px-6 py-8 md:px-12 md:py-10">
          <figure className="overflow-hidden rounded-md border border-white/[0.08] bg-[#0d0d0d]">
            <div className="relative aspect-[16/10] w-full overflow-hidden">
              <ProjectMedia
                image={project.mainImage}
                projectName={project.name}
                priority
                className="h-full w-full"
                sizes="(max-width: 768px) 100vw, 1300px"
              />
              <span className="absolute right-4 top-4 z-10 rounded-full border border-white/15 bg-black/50 px-2.5 py-1 font-mono text-[9px] tracking-[0.16em] text-white/70 backdrop-blur-sm">
                01 / {String(project.thumbnails.length + 1).padStart(2, "0")}
              </span>
            </div>
            {(project.mainImage.label || project.mainImage.caption) && (
              <figcaption className="flex flex-col gap-1 border-t border-white/[0.07] px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
                {project.mainImage.label && (
                  <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-primary/80">
                    {project.mainImage.label}
                  </p>
                )}
                {project.mainImage.caption && (
                  <p className="text-[11px] leading-[1.5] text-white/45">
                    {project.mainImage.caption}
                  </p>
                )}
              </figcaption>
            )}
          </figure>

          <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {project.thumbnails.map((img, index) => (
              <DetailThumb
                key={`${img.label}-${index}`}
                img={img}
                index={index}
                projectName={project.name}
              />
            ))}
          </div>
        </div>
      </div>

      {/* ── BODY ──────────────────────────────────────────────────────────── */}
      <div className="mx-auto grid max-w-[1300px] grid-cols-1 gap-12 px-6 py-20 lg:grid-cols-[minmax(0,1fr)_clamp(18rem,28vw,23.75rem)] lg:items-start lg:gap-16">
        {/* ─ Left column ─ */}
        <div>
          {/* Descripción */}
          <section className="pd-rv mb-10">
            <SectionTag>El proyecto</SectionTag>
            <h2 className="mb-6 text-[clamp(1.8rem,3vw,2.6rem)] font-extrabold leading-[1.05] tracking-[-0.04em]">
              {project.name}
            </h2>
            <div className="space-y-4 text-[15px] leading-[1.9] text-white/55">
              {project.description.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </section>

          {/* Problema */}
          <Callout
            label="El problema real"
            text={project.challenge}
            variant="amber"
          />
          <ul className="mb-12 grid gap-2.5">
            {project.challengePoints.map((point) => (
              <li
                key={point}
                className="flex items-start gap-3 text-[13px] leading-[1.6] text-white/45"
              >
                <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-primary" />
                {point}
              </li>
            ))}
          </ul>

          {/* Solución */}
          <section className="pd-rv mb-12">
            <SectionTag>La solución</SectionTag>
            <h2 className="mb-5 text-[clamp(1.8rem,3vw,2.6rem)] font-extrabold leading-[1.05] tracking-[-0.04em]">
              Cómo lo resolvimos
            </h2>
            <p className="mb-8 text-[15px] leading-[1.9] text-white/55">
              {project.solution}
            </p>

            <div className="flex flex-col gap-3">
              {project.decisions.map((decision, index) => (
                <div
                  key={decision.title}
                  className="group flex gap-5 rounded-sm border border-white/[0.07] bg-card p-5 transition-colors duration-300 hover:border-primary/25 md:p-6"
                >
                  <span className="font-mono text-[10px] tracking-[0.16em] text-primary">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="text-[15px] font-bold tracking-[-0.01em] text-white">
                      {decision.title}
                    </h3>
                    <p className="mt-1.5 text-[13px] leading-[1.7] text-white/45">
                      {decision.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Antes / Después */}
          <section className="pd-rv mb-12">
            <SectionTag>Antes / Después</SectionTag>
            <div className="grid gap-px overflow-hidden rounded-sm border border-white/[0.07] bg-white/[0.07] md:grid-cols-2">
              <div className="bg-background p-6">
                <p className="font-mono text-[9px] uppercase tracking-[0.24em] text-white/25">
                  Antes
                </p>
                <ul className="mt-4 space-y-2.5">
                  {project.beforeAfter.before.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-[12.5px] leading-[1.6] text-white/40"
                    >
                      <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-white/20" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-background p-6">
                <p className="font-mono text-[9px] uppercase tracking-[0.24em] text-accent">
                  Después
                </p>
                <ul className="mt-4 space-y-2.5">
                  {project.beforeAfter.after.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-[12.5px] leading-[1.6] text-white/55"
                    >
                      <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-accent" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          {/* Resultado */}
          <Callout label="Resultado" text={project.result} variant="cyan" />

          {/* Beneficio de negocio */}
          <div className="mb-12 rounded-sm border border-accent/15 bg-accent/[0.03] px-6 py-6 md:px-7">
            <p className="mb-2.5 font-mono text-[8px] uppercase tracking-[0.3em] text-accent">
              Beneficio para el negocio
            </p>
            <p className="text-[15px] leading-[1.8] text-white/65">
              {project.benefit}
            </p>
          </div>

          {/* Alcance */}
          <section className="pd-rv mb-12">
            <SectionTag>Qué quedó construido</SectionTag>
            <div className="grid gap-2 sm:grid-cols-2">
              {project.scope.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2.5 rounded-sm border border-white/[0.07] bg-card px-4 py-3"
                >
                  <Check
                    size={12}
                    className="shrink-0 text-accent"
                    strokeWidth={2.5}
                  />
                  <span className="text-[12.5px] leading-[1.5] text-white/55">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* ─ Right column (sidebar) ─ */}
        <aside className="pd-rv flex flex-col gap-3 lg:sticky lg:top-24">
          {/* Resultado en números */}
          <div className="rounded-sm border border-primary/15 bg-primary/[0.04] p-6">
            <p className="font-mono text-[9px] uppercase tracking-[0.26em] text-primary">
              Resultado en números
            </p>
            <div className="mt-5 grid grid-cols-3 gap-3">
              {project.metrics.map((metric) => (
                <div key={metric.label}>
                  <p className="text-[1.65rem] font-extrabold leading-none tracking-[-0.04em] text-primary">
                    {metric.value}
                  </p>
                  <p className="mt-1.5 font-mono text-[8px] uppercase leading-[1.3] tracking-[0.12em] text-white/45">
                    {metric.label}
                  </p>
                  {metric.note && (
                    <p className="mt-1 text-[10px] leading-[1.4] text-white/25">
                      {metric.note}
                    </p>
                  )}
                </div>
              ))}
            </div>
            <p className="mt-5 border-t border-primary/15 pt-3 text-[10px] leading-[1.5] text-white/25">
              Datos de implementación. Las métricas de negocio se actualizan con
              el cliente.
            </p>
          </div>

          {/* Ficha */}
          <div className="rounded-sm border border-white/[0.07] bg-card px-6 py-6">
            <p className="mb-4 font-mono text-[9px] uppercase tracking-[0.26em] text-white/30">
              Ficha del proyecto
            </p>
            {[
              { key: "Cliente", value: project.client },
              { key: "Ciudad", value: project.location },
              { key: "Sector", value: project.type },
              { key: "Tipo", value: project.projectType },
              { key: "Plazo", value: project.deliveryTime },
              { key: "Año", value: project.year },
              { key: "Paquete", value: project.package },
            ].map(({ key, value }, index, array) => (
              <div
                key={key}
                className={`flex items-center justify-between gap-4 py-2.5 text-[12px] ${
                  index < array.length - 1 ? "border-b border-white/[0.07]" : ""
                }`}
              >
                <span className="text-white/30">{key}</span>
                <span className="text-right font-mono text-[10.5px] font-bold tracking-[0.04em] text-white">
                  {value}
                </span>
              </div>
            ))}
          </div>

          {/* Stack */}
          <div className="rounded-sm border border-white/[0.07] bg-card px-6 py-6">
            <p className="mb-4 font-mono text-[9px] uppercase tracking-[0.26em] text-white/30">
              Stack tecnológico
            </p>
            <div className="flex flex-col gap-2.5">
              {project.tech.map((tech) => (
                <div key={tech.name} className="flex items-start gap-2.5">
                  {tech.icon ? (
                    <TechIcon
                      name={tech.icon}
                      className="mt-[1px] h-5 w-5 shrink-0 text-white/55"
                    />
                  ) : (
                    <span
                      className="mt-[6px] h-1.5 w-1.5 shrink-0 rounded-full"
                      style={{ backgroundColor: tech.color }}
                    />
                  )}
                  <div>
                    <p className="font-mono text-[10.5px] font-bold tracking-[0.04em] text-white/70">
                      {tech.name}
                    </p>
                    <p className="text-[10.5px] leading-[1.4] text-white/25">
                      {tech.role}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Testimonio */}
          {project.testimonial ? (
            <div className="rounded-sm border border-white/[0.07] bg-card px-6 py-6">
              <p className="mb-4 font-mono text-[9px] uppercase tracking-[0.26em] text-white/30">
                Testimonio
              </p>
              <blockquote className="text-[13px] leading-[1.75] text-white/60">
                “{project.testimonial.quote}”
              </blockquote>
              <p className="mt-4 font-mono text-[9px] uppercase tracking-[0.14em] text-white/35">
                {project.testimonial.author}
              </p>
              <p className="text-[10px] text-white/25">
                {project.testimonial.role}
              </p>
            </div>
          ) : (
            <div className="rounded-sm border border-dashed border-white/[0.12] px-6 py-6">
              <p className="font-mono text-[9px] uppercase tracking-[0.26em] text-white/25">
                Testimonio
              </p>
              <p className="mt-3 text-[12.5px] leading-[1.7] text-white/30">
                Espacio reservado para la cita del cliente. Se agrega cuando
                esté aprobada.
              </p>
            </div>
          )}

          {/* CTA */}
          <div className="rounded-sm border border-primary/15 bg-primary/[0.04] px-6 py-6">
            <p className="mb-3 font-mono text-[9px] uppercase tracking-[0.24em] text-primary">
              ¿Te interesa algo similar?
            </p>
            <p className="mb-5 text-[13px] leading-[1.7] text-white/45">
              Conversemos sobre tu negocio — sin presión y sin compromiso.
            </p>
            <Link
              href="/#contacto"
              className="flex items-center justify-center gap-2 rounded-sm bg-primary px-4 py-3 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#0A0A0A] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#ff825a]"
            >
              Hablemos
              <ArrowRight size={13} />
            </Link>
          </div>
        </aside>
      </div>

      {/* ── GALERÍA ───────────────────────────────────────────────────────── */}
      {project.gallery.length > 0 && (
        <section className="border-t border-white/[0.07] bg-card px-6 py-20 md:px-12">
          <div className="mx-auto max-w-[1300px]">
            <div className="pd-rv mb-10 flex flex-wrap items-end justify-between gap-4">
              <div>
                <SectionTag>Capturas del proyecto</SectionTag>
                <h2 className="text-[clamp(1.4rem,2.5vw,2rem)] font-extrabold tracking-[-0.04em]">
                  Más vistas
                </h2>
              </div>
              <p className="max-w-sm text-[12px] leading-[1.6] text-white/25 md:text-right">
                Producto, operación y móvil. Una mirada al sistema completo.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-5">
              {project.gallery.map((img, index) => {
                const isPortrait = img.orientation === "portrait";

                return (
                  <figure
                    key={`${img.label}-${index}`}
                    className="pd-rv group overflow-hidden rounded-md border border-white/[0.08] bg-[#0d0d0d] transition-colors duration-300 hover:border-primary/25"
                  >
                    {isPortrait ? (
                      <div className="relative flex aspect-[16/10] items-center justify-center overflow-hidden bg-[#0b0b0b] bg-gradient-to-br from-white/[0.05] via-transparent to-transparent p-6">
                        <div className="relative aspect-[9/16] h-full max-h-full max-w-full overflow-hidden rounded-xl border border-white/15 bg-black shadow-2xl shadow-black/60">
                          <ProjectMedia
                            image={img}
                            projectName={project.name}
                            contain
                            className="h-full w-full"
                            sizes="(max-width: 768px) 45vw, 220px"
                            tone={index % 2 === 0 ? "cyan" : "amber"}
                          />
                        </div>
                      </div>
                    ) : (
                      <div className="relative aspect-[16/10] overflow-hidden">
                        <ProjectMedia
                          image={img}
                          projectName={project.name}
                          className="h-full w-full"
                          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                          tone={index % 2 === 0 ? "cyan" : "amber"}
                        />
                      </div>
                    )}

                    {(img.label || img.caption) && (
                      <figcaption className="border-t border-white/[0.07] bg-card px-4 py-3.5">
                        {img.src && img.label && (
                          <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-primary/80">
                            {img.label}
                          </p>
                        )}
                        {img.caption && (
                          <p className="mt-1 text-[11px] leading-[1.5] text-white/45">
                            {img.caption}
                          </p>
                        )}
                      </figcaption>
                    )}
                  </figure>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* ── NAVEGACIÓN PREV / NEXT ────────────────────────────────────────── */}
      <nav className="border-t border-white/[0.07] bg-background px-6 md:px-12">
        <div className="mx-auto grid max-w-[1300px] grid-cols-1 md:grid-cols-[1fr_auto_1fr]">
          {prev ? (
            <Link
              href={`/work/${prev.slug}`}
              className="pd-rv group flex flex-col justify-center py-8 transition-colors duration-200 hover:bg-white/[.02] md:py-10"
            >
              <span className="mb-2 font-mono text-[8px] uppercase tracking-[0.3em] text-white/20">
                ← Anterior
              </span>
              <span className="text-[clamp(1.1rem,2vw,1.5rem)] font-extrabold tracking-[-0.03em] text-white transition-colors duration-200 group-hover:text-primary">
                {prev.name}
              </span>
            </Link>
          ) : (
            <div />
          )}

          <Link
            href="/work"
            className="hidden items-center justify-center px-8 font-mono text-[9px] uppercase tracking-[0.18em] text-white/25 transition-colors hover:text-primary md:flex"
          >
            Todos los proyectos
          </Link>

          {next ? (
            <Link
              href={`/work/${next.slug}`}
              className="pd-rv group flex flex-col justify-center py-8 text-left transition-colors duration-200 hover:bg-white/[.02] md:items-end md:py-10 md:text-right"
            >
              <span className="mb-2 font-mono text-[8px] uppercase tracking-[0.3em] text-white/20">
                Siguiente →
              </span>
              <span className="text-[clamp(1.1rem,2vw,1.5rem)] font-extrabold tracking-[-0.03em] text-white transition-colors duration-200 group-hover:text-primary">
                {next.name}
              </span>
            </Link>
          ) : (
            <div />
          )}
        </div>
      </nav>
    </div>
  );
}
