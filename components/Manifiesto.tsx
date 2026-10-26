'use client'

import { Check } from 'lucide-react'


const checks = [
    { bold: 'La información de tu negocio deja de estar regada.', text: ' Ventas, stock y clientes viven en el mismo sistema.' },
    { bold: 'El software queda en tus manos.', text: ' Sin licencias ni arriendos mensuales por algo que ya pagaste.' },
    { bold: 'Se adapta a cómo trabajas hoy.', text: ' No al revés: no cambias tu operación para que calce con una plantilla.' },
    { bold: 'Precio y plazo acordados antes de empezar.', text: ' Sabes qué recibes y cuándo, antes de pagar.' },
]

const stats = [
    { num: '1\u00D7', title: 'Pagas una vez', desc: 'Sin mensualidades ni licencias. El código queda en tu servidor.' },
    { num: '0', title: 'Planillas paralelas', desc: 'Ventas, stock y clientes en el mismo lugar, actualizados al día.' },
    { num: '100%', title: 'El código es tuyo', desc: 'Puedes moverlo, modificarlo o cambiar de proveedor cuando quieras.' },
]

export function Manifiesto() {
    return (
        <section id="manifiesto" className="py-20 md:py-35 px-6 md:px-12 max-w-325 mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
                {/* Left */}
                <div className="rv">
                    {/* <span className="font-mono text-[13px] tracking-[0.3em] text-accent uppercase block mb-6">
                        {'// 00 \u2014 El Problema que Resolvemos'}
                    </span> */}
                    {/* <h2 className="text-[clamp(2.8rem,5vw,4.5rem)] font-black tracking-[-0.05em] leading-[1.02] mb-8 text-balance">
                        {'Tienes un buen negocio,'}
                        
                        <br />
                        {'pero tu web '}
                        <span className="text-primary">{'no lo refleja.'}</span>
                    </h2>
                    <p className="text-base leading-[1.9] text-foreground/45 mb-9">
                        La mayoría de negocios en la región no tienen una web, o tienen una web que existe pero no trabaja. Carga lento, se ve igual que la competencia, nadie la encuentra en Google y el cliente que llega no entiende en 5 segundos qué haces ni por qué elegirte. Eso tiene un costo real — cada visita que se va sin contactarte es un cliente que fue a otra parte.
                    </p> */}
                    <span className="font-mono text-[13px] tracking-[0.3em] text-accent uppercase block mb-6">
                        {'// 00 — Lo que resolvemos.'}
                    </span>
                    <h2 className="text-[clamp(2.8rem,5vw,4.5rem)] font-black tracking-[-0.05em] leading-[1.02] mb-8 text-balance">
                        {'Tu negocio creció. '}
                        <br />
                        {'Tus procesos se quedaron '}
                        <span className="text-primary">{'en el camino.'}</span>
                    </h2>
                    <p className="text-base leading-[1.9] text-foreground/45 mb-9">
                        No necesitas otro plan de modernización. Necesitas que la venta de hoy no se pierda entre tres
                        planillas distintas. Que el cliente que te escribe por Instagram reciba respuesta a tiempo.
                        Que la información de tu negocio esté en un solo lugar, segura y a la vista.
                        Eso no se resuelve con una plantilla. Se resuelve con software hecho para ti.
                    </p>
                    <div className="flex flex-col gap-4">
                        {checks.map((c, i) => (
                            <div key={i} className="flex gap-4 items-start">
                                <div className="w-5 h-5 rounded-full bg-primary12 border border-primary/30 flex items-center justify-center shrink-0 mt-0.5">
                                    <Check size={10} className="text-primary" />
                                </div>
                                <p className="text-[15px] leading-[1.7] text-foreground/60">
                                    <strong className="text-foreground font-bold">{c.bold}</strong>
                                    {c.text}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Right */}
                <div className="rv flex flex-col gap-0.5">
                    {stats.map((s, i) => (
                        <div
                            key={i}
                            className="stat-card bg-card border border-(--hex-border) rounded-sm px-9 py-10 relative overflow-hidden transition-colors duration-300 hover:bg-secondary group"
                        >
                            <div className="absolute top-0 left-0 w-0.75 h-0 bg-primary transition-[height] duration-400 group-hover:h-full" />
                            <div className="text-[3.5rem] font-black tracking-[-0.05em] text-primary leading-none mb-2">{s.num}</div>
                            <div className="text-sm text-foreground/40 leading-[1.6]">
                                <strong className="text-foreground font-semibold block text-[15px] mb-1">{s.title}</strong>
                                {s.desc}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
