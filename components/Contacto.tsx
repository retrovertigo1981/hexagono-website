'use client'

import { useState } from 'react'

const info = [
    'hola@hexagono8.cl',
    'Rancagua \u00B7 Santiago, Chile',
    'Respuesta en < 24 horas hábiles',
]

export function Contacto() {
    const [formData, setFormData] = useState({ name: '', email: '', paquete: '', mensaje: '' })

    return (
        <section id="contacto" className="py-20 md:py-[140px] px-6 md:px-12 bg-[var(--hex-pearl)] text-[var(--hex-black)]">
            <div className="max-w-[1300px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-[100px] items-start">
                {/* Left */}
                <div className="rv">
                    <span className="font-mono text-[10px] tracking-[0.3em] text-[var(--hex-black)] uppercase block mb-5">06 — El primer paso</span>
                    <h2 className="text-[clamp(2.8rem,5.5vw,4.5rem)] font-extrabold tracking-[-0.05em] leading-none text-[var(--hex-black)] mb-6">
                        Hablemos<br />de tu sistema
                    </h2>
                    <p className="text-[15px] leading-[1.9] text-[rgba(10,10,10,0.5)] mb-10">
                        Sin formularios eternos ni permanencia. Cuéntanos qué se te está
                        complicando y vemos si HEXAGONO 8 es lo que necesitas.
                    </p>
                    <div className="flex flex-col gap-4">
                        {info.map((text, i) => (
                            <div key={i} className="flex items-center gap-3.5">
                                <span className="w-1.5 h-1.5 rounded-full bg-[var(--hex-black)] shrink-0" />
                                <span className="font-mono text-[11px] tracking-[0.1em] text-[rgba(10,10,10,0.45)]">{text}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Right - Form */}
                <form className="rv flex flex-col gap-4.5" onSubmit={(e) => e.preventDefault()}>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                            <label className="font-mono text-[9px] tracking-[0.25em] uppercase text-[rgba(10,10,10,0.4)] block mb-1.75">
                                Nombre / Empresa
                            </label>
                            <input
                                type="text"
                                placeholder="María Pérez - Tienda Machalí"
                                value={formData.name}
                                onChange={e => setFormData(p => ({ ...p, name: e.target.value }))}
                                className="w-full bg-[#ffffff] border border-[rgba(10,10,10,0.12)] rounded-sm px-[18px] py-[15px] font-sans text-sm text-[var(--hex-black)] outline-none transition-all duration-200 focus:border-primary focus:shadow-[0_0_0_3px_rgba(255,107,53,0.1)]"
                            />
                        </div>
                        <div>
                            <label className="font-mono text-[9px] tracking-[0.25em] uppercase text-[rgba(10,10,10,0.4)] block mb-[7px]">
                                Email
                            </label>
                            <input
                                type="email"
                                placeholder="hola@tuempresa.cl"
                                value={formData.email}
                                onChange={e => setFormData(p => ({ ...p, email: e.target.value }))}
                                className="w-full bg-[#ffffff] border border-[rgba(10,10,10,0.12)] rounded-sm px-[18px] py-[15px] font-sans text-sm text-[var(--hex-black)] outline-none transition-all duration-200 focus:border-primary focus:shadow-[0_0_0_3px_rgba(255,107,53,0.1)]"
                            />
                        </div>
                    </div>
                    <div>
                        <label className="font-mono text-[9px] tracking-[0.25em] uppercase text-[rgba(10,10,10,0.4)] block mb-[7px]">
                            Qué necesitas
                        </label>
                        <select
                            value={formData.paquete}
                            onChange={e => setFormData(p => ({ ...p, paquete: e.target.value }))}
                            className="w-full bg-[#ffffff] border border-[rgba(10,10,10,0.12)] rounded-sm px-[18px] py-[15px] font-sans text-sm text-[var(--hex-black)] outline-none transition-all duration-200 focus:border-primary focus:shadow-[0_0_0_3px_rgba(255,107,53,0.1)] appearance-none"
                        >
                            <option value="" disabled>Selecciona una opción</option>
                            <optgroup label="Proyecto nuevo">
                                <option>Webs y Plataformas</option>
                                <option>Sistemas a Medida</option>
                                <option>Integraciones e IA</option>
                            </optgroup>
                            <optgroup label="Sistema existente">
                                <option>Auditoría y plan de mejoras</option>
                                <option>Retainer de Evolución — desde $120.000/mes</option>
                            </optgroup>
                            <option>Aún no lo sé / quiero asesoría</option>
                        </select>
                    </div>
                    <div>
                        <label className="font-mono text-[9px] tracking-[0.25em] uppercase text-[rgba(10,10,10,0.4)] block mb-[7px]">
                            Cuéntanos
                        </label>
                        <textarea
                            placeholder="Cuéntanos qué pasa hoy en tu operación, qué has intentado y qué necesitas resolver primero."
                            value={formData.mensaje}
                            onChange={e => setFormData(p => ({ ...p, mensaje: e.target.value }))}
                            className="w-full bg-[#ffffff] border border-[rgba(10,10,10,0.12)] rounded-sm px-[18px] py-[15px] font-sans text-sm text-[var(--hex-black)] outline-none transition-all duration-200 focus:border-primary focus:shadow-[0_0_0_3px_rgba(255,107,53,0.1)] resize-y min-h-[120px]"
                        />
                    </div>
                    <button
                        type="submit"
                        className="self-start px-9 py-[17px] bg-[var(--hex-black)] text-[var(--hex-white)] font-mono text-[11px] font-bold tracking-[0.12em] uppercase border-none rounded-sm transition-all duration-200 hover:bg-primary hover:text-[var(--hex-black)] hover:-translate-y-0.5"
                    >
                        {'Enviar consulta \u2192'}
                    </button>
                </form>
            </div>
        </section>
    )
}
