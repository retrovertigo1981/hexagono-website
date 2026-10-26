'use client'

import { Check } from 'lucide-react'

const values = [
    {
        num: '01',
        tag: 'El software es tuyo',
        title: 'Pagas el proyecto. El software es tuyo.',
        desc: 'No dependes de una licencia mensual ni de un proveedor que puede desaparecer. Al completar el pago, el sistema queda a tu nombre: puedes moverlo, modificarlo o cambiarte de equipo cuando quieras.',
        quote: '"Tu operación no debería vivir dentro de la plataforma de otro."',
    },
    {
        num: '02',
        tag: 'Hecho para tu operación',
        title: 'Tu equipo deja de copiar y pegar.',
        desc: 'Conectamos ventas, stock, clientes y correo. La información se escribe una vez y llega donde tiene que llegar.',
        quote: '"Menos planillas. Menos mensajes preguntando lo mismo."',
    },
    {
        num: '03',
        tag: 'Sin sorpresas',
        title: 'Sabes qué recibes antes de pagar.',
        desc: 'Precio cerrado por alcance, fechas claras y acuerdos por escrito. El retainer se cotiza aparte según el sistema. Si algo cambia, lo conversamos antes, no en el cobro final.',
        quote: '"Un trato directo con quien construye tu sistema."',
    },
]

const somosPara = [
    'Prefieres un socio técnico que te hable claro sobre lo que se puede y lo que no.',
    'Quieres que el software sea tuyo y no pagar una suscripción eterna.',
    'Tienes un problema operativo concreto (inventario, reservas, clientes) y necesitas una solución a la medida.',
]

export function Valor() {
    return (
        <section id="valor" className="py-20 md:py-35 px-6 md:px-12 bg-card border-t border-b border-(--hex-border)">
            <div className="max-w-325 mx-auto">
                {/* Header */}
                <div className="rv flex justify-between items-end mb-18 flex-wrap gap-8">
                    <div>
                        <p className="font-mono text-[11px] tracking-[0.3em] text-accent uppercase mb-4">05 — Lo que nos diferencia</p>
                        <h2 className="text-[clamp(2.5rem,5vw,4rem)] font-black tracking-[-0.05em] leading-none">
                            {'Lo que obtienes'}<br />{'trabajando con nosotros'}
                        </h2>
                    </div>
                    <p className="text-sm leading-[1.8] text-foreground/35 max-w-[320px] md:text-right">
                        Estudio independiente. Tres compromisos concretos, sin capas de agencia.
                    </p>
                </div>

                {/* Value grid */}
                <div className="rv grid grid-cols-1 lg:grid-cols-3 gap-px bg-[var(--hex-border)] border border-[var(--hex-border)] rounded-sm overflow-hidden mb-0.5">
                    {values.map(v => (
                        <div
                            key={v.num}
                            className="value-card bg-background p-10 md:p-[52px_44px] relative overflow-hidden transition-colors duration-300 hover:bg-[#0d0d0d]"
                            data-n={v.num}
                        >
                            <div className="absolute -bottom-5 right-5 text-[110px] font-black text-foreground/3 tracking-[-0.05em] leading-none pointer-events-none">
                                {v.num}
                            </div>
                            <span className="font-mono text-[9px] tracking-[0.25em] text-primary uppercase block mb-4">{v.tag}</span>
                            <h3 className="text-[1.7rem] font-[900] tracking-[-0.04em] mb-4">{v.title}</h3>
                            <p className="text-sm leading-[1.8] text-foreground/[0.38]">{v.desc}</p>
                            <p className="text-[12.5px] italic text-primary mt-4 pt-4 border-t border-primary/20">{v.quote}</p>
                        </div>
                    ))}
                </div>

                {/* Trabajamos contigo si... */}
                <div className="rv mt-12 overflow-hidden rounded-2xl border border-primary/15 bg-primary/[0.04] p-8 md:p-12">
                    <div className="flex flex-wrap items-end justify-between gap-5">
                        <div>
                            <p className="font-mono text-[9px] tracking-[0.25em] text-primary uppercase mb-3">
                                Filtro de clientes
                            </p>
                            <h3 className="text-[clamp(1.8rem,3.5vw,2.8rem)] font-[900] tracking-[-0.04em]">
                                {'Trabajamos contigo '}
                                <span className="text-primary">{'si...'}</span>
                            </h3>
                        </div>
                        <span className="font-mono text-[9px] tracking-[0.2em] text-foreground/25 uppercase border border-(--hex-border) px-3 py-1.5 rounded-full">
                            Tres condiciones
                        </span>
                    </div>

                    <div className="mt-10 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-white/10 bg-white/10 md:grid-cols-3">
                        {somosPara.map((text, i) => (
                            <div key={text} className="flex flex-col gap-5 bg-[#141414] p-7 md:p-8">
                                <div className="flex items-center justify-between">
                                    <span className="flex h-7 w-7 items-center justify-center rounded-full border border-primary/30 bg-primary/10">
                                        <Check size={12} className="text-primary" strokeWidth={3} />
                                    </span>
                                    <span className="font-mono text-[10px] tracking-[0.18em] text-white/15">
                                        0{i + 1}
                                    </span>
                                </div>
                                <p className="text-[14px] leading-[1.75] text-white/50">{text}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}
