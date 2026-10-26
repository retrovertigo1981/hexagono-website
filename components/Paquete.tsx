'use client'
import Link from 'next/link'

// ─── Types ───────────────────────────────────────────────────────────────────
interface Feature {
    text: string
    bold?: string       // texto en negrita al inicio del feature
    boldEnd?: string    // texto en negrita al final (ej: "El código es 100% tuyo.")
}

interface Solution {
    id: 'webs' | 'sistemas' | 'integraciones' | 'evolucion' | 'auditoria'
    tag: string
    name: string
    pitch: string
    features: Feature[]
    time: string
    ideal: string
    ctaVariant: 'cyan' | 'amber' | 'ghost'
}

// ─── Data ────────────────────────────────────────────────────────────────────
const SOLUTIONS: Solution[] = [
    {
        id: 'webs',
        tag: 'Para vender',
        name: 'Webs y Plataformas',
        pitch: 'Sitios corporativos, landings de alto rendimiento y portales. Código rápido, seguro y pensado para convertir visitas en clientes.',
        features: [
            { bold: 'Diseño propio.', text: ' Nada de plantillas que se vean iguales a las de tu competencia.' },
            { bold: 'Rápido en móvil.', text: ' Ahí llega la mayoría de tus visitas.' },
            { text: 'Formularios, WhatsApp y analítica conectados desde el primer día.' },
        ],
        time: '3 a 5 semanas',
        ideal: 'Para negocios que necesitan una web que venda, no solo que exista.',
        ctaVariant: 'amber',
    },
    {
        id: 'sistemas',
        tag: 'Para operar',
        name: 'Sistemas a medida',
        pitch: 'El software que tu operación necesita, hecho desde cero. Sin licencias, sin límites de usuarios, sin depender de un proveedor que desaparece.',
        features: [
            { bold: 'Una sola fuente de verdad.', text: ' Ventas, stock, clientes y documentos en el mismo lugar.' },
            { text: 'Accesos por rol: cada persona ve lo que necesita ver.' },
            { bold: 'El código es tuyo.', text: ' Puedes moverlo, modificarlo o cambiar de proveedor cuando quieras.' },
        ],
        time: '4 a 8 semanas',
        ideal: 'Para negocios que ya no pueden operar con planillas sueltas y mensajes cruzados.',
        ctaVariant: 'cyan',
    },
    {
        id: 'integraciones',
        tag: 'Para conectar',
        name: 'Integraciones y automatización',
        pitch: 'Conectamos tu CRM, tu correo, tu WhatsApp y tu facturación. Que los datos fluyan solos, no a punta de copiar y pegar.',
        features: [
            { text: 'Un cliente nuevo se crea una vez y aparece donde tiene que aparecer.' },
            { text: 'Cotizaciones, respaldos y avisos que se disparan sin intervención manual.' },
            { text: 'Menos tareas repetitivas para tu equipo. Menos errores de transcripción.' },
        ],
        time: '2 a 4 semanas',
        ideal: 'Para equipos que pasan el día moviendo datos de una herramienta a otra.',
        ctaVariant: 'ghost',
    },
    {
        id: 'evolucion',
        tag: 'Para crecer',
        name: 'Evolución de sistemas',
        pitch: 'Tu sistema actual funciona, pero ya no da para más. Lo auditamos, lo mejoramos y lo preparamos para lo que viene.',
        features: [
            { text: 'Revisamos el código, la base de datos y los puntos que hoy te frenan.' },
            { text: 'Mejoramos por etapas, sin detener la operación.' },
            { text: 'Documentamos lo que queda para que no dependas de una sola persona.' },
        ],
        time: '3 a 6 semanas',
        ideal: 'Para empresas que ya tienen un sistema y necesitan que rinda de verdad.',
        ctaVariant: 'cyan',
    },
    {
        id: 'auditoria',
        tag: 'Para dormir tranquilo',
        name: 'Auditoría y seguridad de datos',
        pitch: 'Revisamos cómo tratas la información de tus clientes y la alineamos con la normativa vigente. Sin sustos, sin multas.',
        features: [
            { text: 'Revisión de accesos, respaldos y datos personales.' },
            { text: 'Ajustes concretos y documentados, priorizados por riesgo.' },
            { text: 'Te dejamos claro qué tienes que hacer y qué ya está cubierto.' },
        ],
        time: '1 a 2 semanas',
        ideal: 'Para negocios que manejan datos de clientes y quieren hacer las cosas bien.',
        ctaVariant: 'ghost',
    },
]

// ─── Sub-components ───────────────────────────────────────────────────────────
function IconEsencia() {
    return (
        <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
            <path d="M24 4L42 14.5V33.5L24 44L6 33.5V14.5L24 4Z" stroke="#00F0FF" strokeWidth="1" fill="none" opacity=".5" />
            <circle cx="24" cy="24" r="5" stroke="#00F0FF" strokeWidth="1" opacity=".8" />
        </svg>
    )
}
function IconEstudio() {
    return (
        <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
            <path d="M24 4L42 14.5V33.5L24 44L6 33.5V14.5L24 4Z" stroke="#FF6B35" strokeWidth="1" fill="rgba(255,107,53,.06)" opacity=".8" />
            <path d="M24 14L33 19.5V30.5L24 36L15 30.5V19.5L24 14Z" stroke="#FF6B35" strokeWidth=".6" fill="none" opacity=".4" />
        </svg>
    )
}
function IconEcom() {
    return (
        <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
            <defs>
                <linearGradient id="pg" x1="6" y1="10" x2="42" y2="38" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#FF6B35" />
                    <stop offset="1" stopColor="#00F0FF" />
                </linearGradient>
            </defs>
            <rect x="6" y="10" width="36" height="28" rx="3" stroke="url(#pg)" strokeWidth="1" fill="none" opacity=".7" />
            <path d="M6 18h36" stroke="url(#pg)" strokeWidth=".6" opacity=".4" />
            <rect x="12" y="24" width="10" height="8" rx="1" fill="url(#pg)" opacity=".2" />
            <rect x="26" y="24" width="10" height="8" rx="1" fill="url(#pg)" opacity=".2" />
        </svg>
    )
}
function IconAuditoria() {
    return (
        <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
            <path d="M24 4L40 12V24C40 33 33 40 24 44C15 40 8 33 8 24V12L24 4Z" stroke="#00F0FF" strokeWidth="1" fill="none" opacity=".5" />
            <rect x="18" y="22" width="12" height="10" rx="1.5" stroke="#00F0FF" strokeWidth="1" opacity=".7" />
            <path d="M20 22V19C20 16.8 21.8 15 24 15C26.2 15 28 16.8 28 19V22" stroke="#00F0FF" strokeWidth="1" opacity=".7" />
        </svg>
    )
}
function IconEvolucion() {
    return (
        <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
            <path d="M24 4L42 14.5V33.5L24 44L6 33.5V14.5L24 4Z" stroke="#FF6B35" strokeWidth="1" fill="none" opacity=".5" />
            <path d="M15 31L21 25L25 29L33 19" stroke="#FF6B35" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" opacity=".8" />
            <path d="M28 19H33V24" stroke="#FF6B35" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" opacity=".8" />
        </svg>
    )
}

const ICONS: Record<Solution['id'], React.FC> = {
    webs: IconEcom,
    sistemas: IconEsencia,
    integraciones: IconEstudio,
    evolucion: IconEvolucion,
    auditoria: IconAuditoria,
}

// Renderiza un feature con fragmentos en negrita
function FeatureItem({ feature }: { feature: Feature }) {
    if (feature.bold) {
        return (
            <li className="flex gap-3 items-start text-[13.5px] leading-relaxed text-white/50">
                <span className="font-mono text-[11px] text-[#FF6B35] shrink-0 mt-0.75">—</span>
                <span>
                    <strong className="text-white font-semibold">{feature.bold}</strong>
                    {feature.text}
                    {feature.boldEnd && (
                        <> <strong className="text-white font-semibold">{feature.boldEnd}</strong></>
                    )}
                </span>
            </li>
        )
    }
    return (
        <li className="flex gap-3 items-start text-[13.5px] leading-relaxed text-white/50">
            <span className="font-mono text-[11px] text-[#FF6B35] shrink-0 mt-0.75">—</span>
            <span>{feature.text}</span>
        </li>
    )
}

// Estilos de CTA por variante
const CTA_STYLES: Record<Solution['ctaVariant'], string> = {
    cyan: [
        'inline-flex items-center gap-2 px-5 py-3 rounded text-[11px] tracking-widest uppercase font-mono font-bold',
        'transition-all duration-200',
        'bg-[rgba(0,240,255,0.15)] text-[#00F0FF] border border-[rgba(0,240,255,0.25)]',
        'hover:bg-[rgba(0,240,255,0.25)]',
    ].join(' '),
    amber: [
        'inline-flex items-center gap-2 px-5 py-3 rounded text-[11px] tracking-widest uppercase font-mono font-bold',
        'transition-all duration-200',
        'bg-[#FF6B35] text-[#0A0A0A]',
        'hover:bg-[#ff825a]',
    ].join(' '),
    ghost: [
        'inline-flex items-center gap-2 px-5 py-3 rounded text-[11px] tracking-widest uppercase font-mono font-bold',
        'transition-all duration-200',
        'bg-transparent text-white/80 border border-[rgba(255,107,53,0.3)]',
        'hover:border-[rgba(255,107,53,0.6)] hover:text-white',
    ].join(' '),
}

// Estilos del nombre por solución
const NAME_STYLES: Record<Solution['id'], string> = {
    webs: 'text-[#FF6B35]',
    sistemas: 'text-[#00F0FF]',
    integraciones: 'text-[#FF6B35]',
    evolucion: 'bg-gradient-to-r from-[#FF6B35] to-[#00F0FF] bg-clip-text text-transparent',
    auditoria: 'text-[#00F0FF]',
}

// Accent line top del card
const ACCENT_STYLES: Record<Solution['id'], string> = {
    webs: 'bg-[#FF6B35]',
    sistemas: 'bg-[#00F0FF]',
    integraciones: 'bg-[#FF6B35]',
    evolucion: 'bg-gradient-to-r from-[#FF6B35] to-[#00F0FF]',
    auditoria: 'bg-[#00F0FF]',
}

function SolutionCard({ solution, wide = false }: { solution: Solution; wide?: boolean }) {
    const Icon = ICONS[solution.id]
    return (
        <div className={`relative bg-[#0A0A0A] flex flex-col overflow-hidden transition-colors duration-300 hover:bg-[#0e0e0e] group px-11 py-[52px] max-md:px-8 max-md:py-10 ${wide ? 'col-span-2 max-[700px]:col-span-1' : ''}`}>
            {/* Accent top line — scale on hover */}
            <span
                className={[
                    'absolute top-0 left-0 right-0 h-[2px]',
                    'scale-x-0 origin-left transition-transform duration-500',
                    'group-hover:scale-x-100',
                    ACCENT_STYLES[solution.id],
                ].join(' ')}
            />
            {/* Icon */}
            <div className="w-12 h-12 mb-7">
                <Icon />
            </div>
            {/* Tag + Name */}
            <span className="font-mono text-[9px] tracking-[.25em] text-white/30 uppercase mb-2.5">
                {solution.tag}
            </span>
            <h3 className={`text-[2rem] font-black tracking-[-0.04em] mb-2 leading-none ${NAME_STYLES[solution.id]}`}>
                {solution.name}
            </h3>
            {/* Pitch */}
            <p className="text-[13px] leading-[1.7] text-white/40 mb-7">
                {solution.pitch}
            </p>
            {/* Divider */}
            <div className="h-px bg-white/[0.07] mb-7" />
            {/* Features */}
            <ul className={`flex flex-col gap-3 flex-1 mb-9 ${wide ? 'md:grid md:grid-cols-2 md:gap-x-8' : ''}`}>
                {solution.features.map((f, i) => (
                    <FeatureItem key={i} feature={f} />
                ))}
            </ul>
            {/* Time */}
            <div className="font-mono text-[10px] tracking-[.15em] text-white/25 uppercase mb-6 flex items-center gap-2 before:content-[''] before:w-5 before:h-px before:bg-white/15">
                ⏱ {solution.time}
            </div>
            {/* Ideal */}
            <div className="text-[12px] leading-[1.7] text-white/30 px-[18px] py-[14px] bg-white/[0.03] rounded border-l-2 border-[rgba(255,107,53,0.3)] mb-7 italic">
                {solution.ideal}
            </div>
            {/* CTA */}
            <Link href="#contacto" className={CTA_STYLES[solution.ctaVariant]}>
                Cotizar solución →
            </Link>
        </div>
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
                <div className="mb-[60px] px-10 py-8 border-l-2 border-[#FF6B35] bg-[rgba(255,107,53,0.04)]">
                    <p className="font-mono text-[9px] tracking-[.25em] text-[#FF6B35] uppercase mb-3">
                        Antes de cotizar
                    </p>
                    <p className="text-[16px] leading-[1.8] text-white/70 max-w-[1200px]">
                        La mayoría de los problemas de operación no se arreglan comprando otra herramienta.
                        Se arreglan ordenando la información y automatizando lo que hoy se hace a mano.
                        Eso es lo que hacemos.
                    </p>
                </div>
                {/* ── Header ── */}
                <div className="mb-[72px]">
                    <div className="flex justify-between items-end flex-wrap gap-6 mb-4">
                        <div>
                            <p className="font-mono text-[13px] tracking-[.3em] text-primary uppercase">
                                {'// 03 — Líneas de Soluciones'}
                            </p>
                            <h2 className="text-[clamp(2.5rem,5vw,4rem)] font-black tracking-[-0.05em] leading-none mt-1">
                                Tecnología a la medida.{' '}
                                <br />
                                <span className="text-[#FF6B35]">Sin humo.</span>
                            </h2>
                        </div>
                    </div>
                    <p className="text-[15px] leading-[1.8] text-white/[0.38] max-w-[560px]">
                        Cinco formas de entrar. Si tu problema no calza exacto en una, lo conversamos
                        y armamos el alcance que corresponde. Sin paquetes rígidos ni letra chica.
                    </p>
                </div>
                {/* ── Cards grid ── */}
                <div className="grid grid-cols-3 gap-[2px] bg-white/[0.07] border border-white/[0.07] rounded-md overflow-hidden max-[1100px]:grid-cols-2 max-[700px]:grid-cols-1">
                    {SOLUTIONS.map((solution, i) => (
                        <SolutionCard key={solution.id} solution={solution} wide={i === SOLUTIONS.length - 1} />
                    ))}
                </div>
                {/* ── Nota transparencia ── */}
                <div className="mt-6 px-9 py-7 border border-white/[0.07] rounded flex items-center gap-6 flex-wrap bg-[rgba(0,240,255,0.02)]">
                    <span className="font-mono text-[10px] tracking-[.2em] text-[#00F0FF] uppercase flex-shrink-0">
                        Transparencia
                    </span>
                    <p className="text-[14px] leading-[1.7] text-white/40 flex-1 min-w-[200px]">
                        ¿No sabes qué necesitas?{' '}
                        <strong className="text-white">Conversemos primero.</strong>{' '}
                        Revisamos tu operación y te decimos qué conviene resolver ahora y qué puede
                        esperar. Sin compromiso y sin venderte lo que no necesitas.
                    </p>
                    <Link
                        href="#contacto"
                        className="flex-shrink-0 inline-flex items-center gap-2 px-[22px] py-3 rounded text-[11px] tracking-widest uppercase font-mono font-bold bg-[#FF6B35] text-[#0A0A0A] hover:bg-[#ff825a] transition-colors duration-200"
                    >
                        Hablemos →
                    </Link>
                </div>
            </div>
        </section>
    )
}
