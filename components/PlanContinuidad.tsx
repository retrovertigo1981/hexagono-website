'use client'

import Link from 'next/link'

// ─── Data ─────────────────────────────────────────────────────────────────────

const FEATURES: string[] = [
    'Monitoreo proactivo de rendimiento, errores y seguridad.',
    'Parches críticos y actualizaciones de dependencias.',
    'Bolsón de 4 horas mensuales para desarrollo (nuevas funciones o mejoras).',
    'Soporte prioritario: tus requerimientos pasan al frente de la fila frente a clientes nuevos.',
    'Respaldos automáticos, verificación de restauración y plan de recuperación.',
    'Reporte mensual con horas usadas, incidentes y prioridades.',
]

// ─── Sub-components ───────────────────────────────────────────────────────────

function FeatureItem({ text }: { text: string }) {
    return (
        <li className="flex gap-[10px] items-start text-[13px] leading-relaxed text-white/65">
            <span className="text-[#00F0FF] flex-shrink-0 mt-[2px]">→</span>
            {text}
        </li>
    )
}

function PlanCard() {
    return (
        <div className="relative border border-white/10 rounded-md p-10 bg-[#141414]">

            {/* Badge RECOMENDADO */}
            <div className="absolute -top-[12px] left-8 bg-[#FF6B35] text-[#0A0A0A] font-mono text-[9px] tracking-[.2em] uppercase px-[14px] py-1 rounded-sm font-bold">
                RECOMENDADO
            </div>

            {/* Plan name */}
            <h3 className="text-[1.4rem] font-extrabold tracking-[-0.03em] mb-[6px] text-white">
                Retainer de Evolución
            </h3>
            <p className="font-mono text-[10px] text-white/30 tracking-[.1em] mb-7">
                Mes a mes · opcional · sin permanencia
            </p>

            {/* Price */}
            <div className="text-[clamp(1.6rem,3.4vw,2rem)] font-extrabold tracking-[-0.04em] mb-1 text-white">
                Desde $120.000{' '}
                <span className="text-[1rem] text-white/30 font-normal">/mes</span>
            </div>
            <p className="font-mono text-[11px] text-white/25 tracking-[.1em] leading-relaxed mb-7">
                CLP · boleta de honorarios mensual · (Ajustable según tamaño del sistema)
            </p>

            {/* Features */}
            <div className="border-t border-white/[0.07] pt-6">
                <ul className="flex flex-col gap-3">
                    {FEATURES.map((f, i) => (
                        <FeatureItem key={i} text={f} />
                    ))}
                </ul>
            </div>

            {/* Footer note */}
            <div className="mt-7 pt-5 border-t border-white/[0.07]">
                <p className="text-[12px] leading-[1.7] text-white/30">
                    Este plan está diseñado para sistemas en producción. Es opcional: el sistema
                    sigue siendo tuyo y puedes administrarlo por tu cuenta. El primer mes incluye
                    onboarding técnico; el acompañamiento comienza cuando la base está verificada.
                </p>
                <p className="mt-3 font-mono text-[10px] leading-relaxed text-white/25">
                    Horas extra y requerimientos fuera de alcance se cotizan aparte. No incluye 24/7 ni
                    emergencias fuera de horario.
                </p>
            </div>

            {/* CTA */}
            <Link
                href="#contacto"
                className="mt-7 inline-flex items-center gap-2 px-[22px] py-3 rounded text-[11px] tracking-widest uppercase font-mono font-bold bg-transparent text-[#00F0FF] border border-[#00F0FF]/30 hover:bg-[#00F0FF]/10 hover:border-[#00F0FF]/60 transition-colors duration-200"
            >
                Evaluar mi sistema →
            </Link>
        </div>
    )
}

// ─── Main Component ───────────────────────────────────────────────────────────

export function PlanContinuidad() {
    return (
        <section
            id="retainer"
            className="border-t border-white/[0.07] py-[100px] px-12 bg-[#0D0D0D] max-md:px-6 max-md:py-20"
        >
            <div className="max-w-[1300px] mx-auto">
                <div className="grid grid-cols-2 gap-20 items-start max-md:grid-cols-1 max-md:gap-12">

                    {/* ── Left: copy ── */}
                    <div>
                        <p className="font-mono text-[13px] tracking-[.25em] text-primary uppercase mb-4">
                            04 — El sistema como un activo vivo
                        </p>

                        <h2 className="text-[clamp(2rem,4vw,3rem)] font-extrabold tracking-[-0.04em] leading-[1.1] mb-6">
                            Tu software no termina en la entrega.
                            <br />
                            Empieza a{' '}
                            <span className="text-[#00F0FF]">evolucionar.</span>
                        </h2>

                        <p className="text-[15px] leading-[1.9] text-white/55 mb-5">
                            Al completar el pago del proyecto, el código, el dominio y el hosting
                            quedan a tu nombre. El sistema es 100% tuyo: no queda retenido ni
                            licenciado. No hay letra chica ni dependencias forzadas.
                        </p>

                        <p className="text-[15px] leading-[1.9] text-white/55">
                            Pero los sistemas no son estatuas. Tu negocio crece, los usuarios piden
                            nuevas funciones y la tecnología avanza. Nuestro Retainer de Evolución no
                            es un seguro para cuando algo se rompe; es acceso directo a un ingeniero
                            que conoce tu sistema, no una mesa de ayuda genérica. Para que tu software
                            siga siendo tu mejor ventaja competitiva.
                        </p>
                    </div>

                    {/* ── Right: plan card ── */}
                    <PlanCard />

                </div>
            </div>
        </section>
    )
}
