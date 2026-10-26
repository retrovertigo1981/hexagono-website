'use client'

const steps = [
    {
        num: '01',
        title: 'Diagnóstico',
        desc: 'Entendemos el problema',
    },
    {
        num: '02',
        title: 'Desarrollo',
        desc: 'Construimos y probamos',
    },
    {
        num: '03',
        title: 'Evolución',
        desc: 'Desplegamos y acompañamos',
    },
]

export function Metodo() {
    return (
        <section id="metodo" className="py-20 md:py-35 px-6 md:px-12 max-w-325 mx-auto">
            <div className="rv grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-20 items-end mb-16 md:mb-24">
                <div>
                    <p className="font-mono text-[11px] tracking-[0.3em] text-accent uppercase mb-4">02 — Cómo trabajamos</p>
                    <h2 className="text-[clamp(2.8rem,5vw,4.2rem)] font-black tracking-[-0.05em] leading-none">
                        {'Tres Pasos.'}<br /><span className="text-primary">{'Cero sorpresas.'}</span>
                    </h2>
                </div>
                <p className="text-base leading-[1.9] text-foreground/40 lg:self-end max-w-xl">
                    Primero entendemos dónde se pierde el tiempo y el dinero. Después construimos,
                    probamos y acompañamos. Cada etapa cierra con un hito revisable antes de pasar a la siguiente.
                </p>
            </div>

            {/* Timeline */}
            <div className="relative mt-4">
                {/* Línea móvil */}
                <div
                    aria-hidden="true"
                    className="absolute inset-y-0 left-[3px] w-px bg-linear-to-b from-primary/60 via-white/10 to-accent/50 md:hidden"
                />
                {/* Línea desktop */}
                <div
                    aria-hidden="true"
                    className="absolute left-0 right-0 top-[5px] hidden h-px bg-linear-to-r from-primary/70 via-white/15 to-accent/60 md:block"
                />

                <div className="grid grid-cols-1 gap-14 md:grid-cols-3 md:gap-10">
                    {steps.map((step) => (
                        <div key={step.num} className="step-row group relative pl-8 md:pl-0">
                            {/* Nodo móvil */}
                            <span className="absolute left-0 top-2 h-1.5 w-1.5 rounded-full bg-primary md:hidden" />
                            {/* Nodo desktop */}
                            <span className="absolute left-0 top-0 hidden h-[10px] w-[10px] rounded-full border-2 border-primary bg-background transition-shadow duration-300 group-hover:shadow-[0_0_16px_rgba(255,107,53,0.7)] md:block" />

                            <span className="block text-[clamp(4rem,8vw,6.5rem)] font-black leading-[0.8] tracking-[-0.06em] text-white/[0.03] [-webkit-text-stroke:1px_rgba(255,255,255,0.18)] transition-all duration-300 group-hover:[-webkit-text-stroke-color:rgba(255,107,53,0.6)] md:mt-12">
                                {step.num}
                            </span>

                            <h3 className="mt-6 text-[clamp(1.7rem,3vw,2.6rem)] font-black tracking-[-0.04em] transition-colors duration-300 group-hover:text-primary md:mt-7">
                                {step.title}
                            </h3>
                            <p className="mt-3 max-w-xs text-[15px] leading-[1.7] text-foreground/40">
                                {step.desc}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
