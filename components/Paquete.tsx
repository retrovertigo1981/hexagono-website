'use client'

import Link from 'next/link'
import { ArrowUpRight, Boxes, MonitorSmartphone, RefreshCw, ShieldCheck, Workflow } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

// ─── Types ───────────────────────────────────────────────────────────────────

interface Solution {
    id: string
    index: string
    tag: string
    name: string
    pitch: string
    points: string[]
    accent: 'amber' | 'cyan'
    span: 'wide' | 'narrow' | 'full'
    icon: LucideIcon
}

// ─── Data ────────────────────────────────────────────────────────────────────

const SOLUTIONS: Solution[] = [
    {
        id: 'sistemas',
        index: '01',
        tag: 'Para operar',
        name: 'Sistemas a Medida',
        pitch: 'El software que tu operación necesita, hecho desde cero.',
        points: [
            'Ventas, stock y clientes en un solo lugar.',
            'Accesos por rol para cada persona del equipo.',
            'Sin licencias por usuario ni límites de asientos.',
        ],
        accent: 'amber',
        span: 'wide',
        icon: Boxes,
    },
    {
        id: 'integraciones',
        index: '02',
        tag: 'Para conectar',
        name: 'Integraciones e IA',
        pitch: 'Conectamos tus sistemas y automatizamos el caos.',
        points: [
            'WhatsApp, correo y documentos tributarios trabajando juntos.',
            'El dato se escribe una vez y llega a todas partes.',
            'Menos copiar y pegar para tu equipo.',
        ],
        accent: 'cyan',
        span: 'narrow',
        icon: Workflow,
    },
    {
        id: 'webs',
        index: '03',
        tag: 'Para vender',
        name: 'Webs y Plataformas',
        pitch: 'Landings y e-commerce con estándares de ingeniería.',
        points: [
            'Landings que convierten visitas en consultas.',
            'Pagos y stock conectados en la misma tienda.',
            'Rápido en móvil, sin plantillas genéricas.',
        ],
        accent: 'amber',
        span: 'narrow',
        icon: MonitorSmartphone,
    },
    {
        id: 'auditoria',
        index: '04',
        tag: 'Para diagnosticar',
        name: 'Auditoría y plan de mejoras',
        pitch: 'Revisamos el sistema, priorizamos riesgos y armamos un plan de mejoras.',
        points: [
            'Diagnóstico de código, datos, accesos y respaldos.',
            'Prioridades por riesgo e impacto, no por moda.',
            'Plan de trabajo con estimaciones y próximos pasos.',
        ],
        accent: 'cyan',
        span: 'wide',
        icon: ShieldCheck,
    },
    {
        id: 'evolucion',
        index: '05',
        tag: 'Para mantener',
        name: 'Evolución y Mantenimiento',
        pitch: 'Tu sistema sigue creciendo después de la entrega, no queda congelado.',
        points: [
            'Mejoras continuas sobre código que ya conoces.',
            'Monitoreo, parches y respaldos sin contratar un equipo interno.',
            'Prioridad para tus requerimientos frente a clientes nuevos.',
        ],
        accent: 'amber',
        span: 'full',
        icon: RefreshCw,
    },
]

// ─── Sub-components ───────────────────────────────────────────────────────────

const GLOW_STYLES: Record<Solution['accent'], string> = {
    amber: 'bg-[radial-gradient(circle_at_top_left,rgba(255,107,53,0.13),transparent_62%)]',
    cyan: 'bg-[radial-gradient(circle_at_top_right,rgba(0,240,255,0.11),transparent_62%)]',
}

const ICON_STYLES: Record<Solution['accent'], string> = {
    amber: 'border-primary/25 bg-primary/10 text-primary',
    cyan: 'border-accent/25 bg-accent/10 text-accent',
}

const TAG_STYLES: Record<Solution['accent'], string> = {
    amber: 'text-primary',
    cyan: 'text-accent',
}

const CTA_STYLES: Record<Solution['accent'], string> = {
    amber: 'text-white/70 hover:text-primary',
    cyan: 'text-white/70 hover:text-accent',
}

function SistemasVisual() {
    const rows = [
        { label: 'Ventas', value: '$1.240.000' },
        { label: 'Stock', value: '84 unidades' },
        { label: 'Clientes', value: '12 nuevos' },
    ]

    return (
        <div className="relative flex flex-col justify-center rounded-xl border border-white/10 bg-[#0E0E0E]/80 p-5">
            <div className="mb-4 flex items-center justify-between">
                <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-white/30">
                    Operación
                </span>
                <span className="flex items-center gap-1.5 font-mono text-[9px] text-accent">
                    <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                    En línea
                </span>
            </div>
            <div className="flex flex-col">
                {rows.map((row) => (
                    <div
                        key={row.label}
                        className="flex items-center justify-between border-b border-white/[0.06] py-3 last:border-b-0"
                    >
                        <span className="flex items-center gap-2.5 text-[12px] text-white/45">
                            <span className="flex h-5 w-5 items-center justify-center rounded-md border border-white/10 bg-white/[0.03] font-mono text-[8px] text-white/30">
                                {row.label.charAt(0)}
                            </span>
                            {row.label}
                        </span>
                        <span className="font-mono text-[11px] font-bold text-white/80">{row.value}</span>
                    </div>
                ))}
            </div>
            <div className="mt-4 flex items-center justify-between gap-4 rounded-lg border border-primary/20 bg-primary/[0.06] px-4 py-3">
                <span className="text-[10px] leading-tight text-white/40">Dato compartido</span>
                <span className="shrink-0 font-mono text-[9px] uppercase tracking-[0.14em] text-primary">Sincronizado</span>
            </div>
        </div>
    )
}

function AuditoriaVisual() {
    return (
        <div className="relative flex flex-col justify-center rounded-xl border border-white/10 bg-[#0E0E0E]/80 p-5">
            <div className="flex items-center justify-between">
                <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-white/30">
                    Diagnóstico
                </span>
                <span className="rounded-full border border-accent/25 bg-accent/[0.08] px-2 py-0.5 font-mono text-[8px] uppercase tracking-[0.12em] text-accent">
                    Revisado
                </span>
            </div>
            <svg viewBox="0 0 220 78" fill="none" className="mt-5 w-full">
                <defs>
                    <linearGradient id="evo-area" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#00F0FF" stopOpacity=".18" />
                        <stop offset="100%" stopColor="#00F0FF" stopOpacity="0" />
                    </linearGradient>
                </defs>
                <path d="M2 66 L36 60 L70 63 L104 46 L138 50 L172 30 L218 18 L218 78 L2 78 Z" fill="url(#evo-area)" />
                <path
                    d="M2 66 L36 60 L70 63 L104 46 L138 50 L172 30 L218 18"
                    stroke="#00F0FF"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
                <circle cx="218" cy="18" r="3" fill="#00F0FF" />
            </svg>
            <div className="mt-4 flex items-center justify-between border-t border-white/[0.06] pt-3">
                <span className="text-[10px] text-white/40">Respaldos</span>
                <span className="font-mono text-[10px] font-bold text-white/75">Verificados</span>
            </div>
            <div className="mt-2 flex items-center justify-between">
                <span className="text-[10px] text-white/40">Accesos</span>
                <span className="font-mono text-[10px] font-bold text-white/75">Revisados</span>
            </div>
        </div>
    )
}

function SolutionCard({ solution }: { solution: Solution }) {
    const Icon = solution.icon
    const isWide = solution.span === 'wide'

    return (
        <article
            className={[
                'package-card group relative flex overflow-hidden rounded-2xl border border-white/10 bg-[#0A0A0A] p-7',
                'transition-colors duration-300 hover:border-white/20 md:p-9',
                solution.span === 'full'
                    ? 'md:col-span-3'
                    : solution.span === 'wide'
                        ? 'md:col-span-2'
                        : 'md:col-span-1',
            ].join(' ')}
        >
            {/* Resplandor al hover */}
            <div
                aria-hidden="true"
                className={[
                    'pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100',
                    GLOW_STYLES[solution.accent],
                ].join(' ')}
            />

            <div className={isWide ? 'relative grid w-full gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-stretch' : 'relative flex w-full flex-col'}>
                <div className="flex flex-col">
                    <div className="flex items-start justify-between">
                        <span className={`flex h-11 w-11 items-center justify-center rounded-xl border ${ICON_STYLES[solution.accent]}`}>
                            <Icon size={19} strokeWidth={1.6} />
                        </span>
                        <span className="font-mono text-[10px] tracking-[0.18em] text-white/15">
                            {solution.index}
                        </span>
                    </div>

                    <p className={`mt-7 font-mono text-[9px] uppercase tracking-[0.24em] ${TAG_STYLES[solution.accent]}`}>
                        {solution.tag}
                    </p>
                    <h3 className="mt-2.5 text-[clamp(1.5rem,2.4vw,2.15rem)] font-extrabold leading-[1.02] tracking-[-0.04em] text-white">
                        {solution.name}
                    </h3>
                    <p className="mt-3 max-w-md text-[14px] leading-[1.7] text-white/45">
                        {solution.pitch}
                    </p>

                    <ul className="mt-6 flex flex-col gap-3">
                        {solution.points.map((point) => (
                            <li key={point} className="flex items-start gap-3 text-[12.5px] leading-[1.6] text-white/40">
                                <span className={`mt-1.5 h-1 w-1 shrink-0 rounded-full ${solution.accent === 'amber' ? 'bg-primary' : 'bg-accent'}`} />
                                {point}
                            </li>
                        ))}
                    </ul>

                    <div className="mt-auto pt-8">
                        <Link
                            href="#contacto"
                            className={[
                                'inline-flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.18em] transition-colors duration-200',
                                CTA_STYLES[solution.accent],
                            ].join(' ')}
                        >
                            Cotizar solución
                            <ArrowUpRight size={13} className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </Link>
                    </div>
                </div>

                {isWide && (
                    <div className="hidden lg:flex lg:items-stretch">
                        {solution.id === 'sistemas' ? <SistemasVisual /> : <AuditoriaVisual />}
                    </div>
                )}
            </div>
        </article>
    )
}

// ─── Main Component ───────────────────────────────────────────────────────────

export function Paquetes() {
    return (
        <section
            id="soluciones"
            className="bg-[#141414] border-t border-white/[0.07] py-[140px] px-12 max-md:px-6 max-md:py-20"
        >
            <div className="max-w-[1300px] mx-auto">
                {/* ── Ancla de valor ── */}
                <div className="mb-14 border-l-2 border-primary bg-primary/[0.04] px-8 py-7">
                    <p className="mb-3 font-mono text-[9px] uppercase tracking-[0.25em] text-primary">
                        Antes de cotizar
                    </p>
                    <p className="max-w-4xl text-[15px] leading-[1.8] text-white/60">
                        La mayoría de los problemas de operación no se arreglan comprando otra herramienta.
                        Se arreglan ordenando la información y automatizando lo que hoy se hace a mano.
                        Eso es lo que hacemos.
                    </p>
                </div>

                {/* ── Header ── */}
                <div className="mb-14 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
                    <div>
                        <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-primary">
                            03 — Líneas de solución
                        </p>
                        <h2 className="mt-4 text-[clamp(2.5rem,5vw,4rem)] font-extrabold leading-none tracking-[-0.05em]">
                            Tecnología a la medida.{' '}
                            <br />
                            <span className="text-primary">Sin humo.</span>
                        </h2>
                    </div>
                    <p className="max-w-md text-[14px] leading-[1.8] text-white/40 md:text-right">
                        Cinco frentes de trabajo. Si tu problema no encaja exacto en uno,
                        lo conversamos y armamos el alcance que corresponde.
                    </p>
                </div>

                {/* ── Bento grid ── */}
                <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                    {SOLUTIONS.map((solution) => (
                        <SolutionCard key={solution.id} solution={solution} />
                    ))}
                </div>

                {/* ── Nota transparencia ── */}
                <div className="mt-6 flex flex-wrap items-center gap-6 rounded-xl border border-white/[0.07] bg-accent/[0.02] px-9 py-7">
                    <span className="shrink-0 font-mono text-[10px] uppercase tracking-[0.2em] text-accent">
                        Transparencia
                    </span>
                    <p className="min-w-[200px] flex-1 text-[14px] leading-[1.7] text-white/40">
                        ¿No sabes qué necesitas?{' '}
                        <strong className="text-white">Conversemos primero.</strong>{' '}
                        Revisamos tu operación y te decimos qué conviene resolver ahora y qué puede
                        esperar. Sin compromiso y sin venderte lo que no necesitas.
                    </p>
                    <Link
                        href="#contacto"
                        className="shrink-0 inline-flex items-center gap-2 rounded-lg bg-primary px-[22px] py-3 font-mono text-[11px] font-bold uppercase tracking-widest text-[#0A0A0A] transition-colors duration-200 hover:bg-[#ff825a]"
                    >
                        Hablemos →
                    </Link>
                </div>
            </div>
        </section>
    )
}
