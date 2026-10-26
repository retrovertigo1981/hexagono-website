'use client'

const values = [
    {
        num: '01',
        tag: 'El software es tuyo',
        title: 'Pagas una vez. No arriendas.',
        desc: 'No dependes de una licencia mensual ni de un proveedor que puede desaparecer. El código queda en tus manos: puedes moverlo, modificarlo o cambiarte de equipo cuando quieras.',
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
        desc: 'Precio cerrado, alcance por escrito y fechas claras. Si algo cambia, lo conversamos antes, no en la factura final.',
        quote: '"Un trato directo con quien escribe el código."',
    },
]

// const nosomos = [
//     'Necesitas algo listo mañana. Trabajar bien toma el tiempo que toma — no cortamos esquinas.',
//     'Buscas el precio más bajo posible. No competimos en precio, competimos en lo que entregas a tu cliente.',
//     'Quieres pagar $49.990 por una web. Eso existe — pero no es lo que hacemos ni lo que te vamos a ofrecer.',
// ]
// En lugar de "No somos para ti si...", usa:
const somosPara = [
    'Prefieres un socio técnico que te hable claro sobre lo que se puede y lo que no, antes que un vendedor de humo.',
    'Quieres que el software sea tuyo y no pagar una suscripción eterna por algo que deberías poseer.',
    'Tienes un problema operativo concreto (inventario, reservas, clientes, datos) y necesitas una solución a la medida, no un template.',
]

export function Valor() {
    return (
        <section id="valor" className="py-20 md:py-35 px-6 md:px-12 bg-card border-t border-b border-(--hex-border)">
            <div className="max-w-325 mx-auto">
                {/* Header */}
                <div className="rv flex justify-between items-end mb-18 flex-wrap gap-8">
                    <div>
                        <p className="font-mono text-[13px] tracking-[0.3em] text-accent uppercase mb-4">{'// 04 \u2014 Lo que nos diferencia'}</p>
                        <h2 className="text-[clamp(2.5rem,5vw,4rem)] font-black tracking-[-0.05em] leading-none">
                            {'Lo que obtienes'}<br />{'trabajando con nosotros'}
                        </h2>
                    </div>
                    <p className="text-sm leading-[1.8] text-foreground/35 max-w-[320px] md:text-right">
                        Tres compromisos concretos. Sin promesas de agencia.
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

                {/* No somos */}
                <div className="rv bg-primary/[0.04] border border-primary/[0.12] rounded-sm p-10 md:p-14 mt-12">
                    <div className="flex justify-between items-center mb-10 flex-wrap gap-4">
                        <h3 className="text-[clamp(1.8rem,3.5vw,2.8rem)] font-[900] tracking-[-0.04em]">
                            {'Trabajamos contigo '}
                            <span className="text-primary">{'si...'}</span>
                        </h3>
                        <span className="font-mono text-[9px] tracking-[0.2em] text-foreground/20 uppercase border border-[var(--hex-border)] px-3 py-1.5 rounded-full">
                            Filtro de clientes
                        </span>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-8">
                        {somosPara.map((text, i) => (
                            <div key={i}>
                                {/* <span className="font-mono text-base text-primary block mb-2.5">{'\u2717'}</span> */}
                                <p className="text-sm leading-[1.7] text-foreground/[0.45]">{text}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}
