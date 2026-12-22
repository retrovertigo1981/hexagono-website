'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'

export type MenuSceneName = 'cierre' | 'senal'

type SceneProps = {
    /** true solo cuando el panel está visible y el menú abierto */
    active: boolean
}

export function MenuScene({ scene, active }: { scene: MenuSceneName; active: boolean }) {
    return scene === 'cierre' ? <SceneCierre active={active} /> : <SceneSenal active={active} />
}

/* ════════════════════════════════════════════════════════════════════════
   ESCENA A — "El cierre" (#valor)
   Concepto: un hexágono son 6 triángulos. Cada triángulo es un compromiso
   (alcance, precio, fechas…). Llegan sueltos desde afuera, encajan, se
   sellan con energía desde el centro, el avance llega a 100% y un sello
   CERRADO cae con impacto. Mensaje: "todo queda definido y encaja".
   ════════════════════════════════════════════════════════════════════════ */

const CX = 405
const CY = 380
const R = 195
const LABELS = ['ALCANCE', 'PRECIO', 'FECHAS', 'CÓDIGO', 'SOPORTE', 'RESPONSABLE']

const POINTS = Array.from({ length: 6 }, (_, i) => {
    const a = (Math.PI / 3) * i - Math.PI / 2
    return { x: CX + R * Math.cos(a), y: CY + R * Math.sin(a) }
})

// Cada triángulo = centro + dos vértices, encogido un 4,5 % para dejar una junta visible
const TRIS = POINTS.map((p, i) => {
    const q = POINTS[(i + 1) % 6]
    const c = { x: (CX + p.x + q.x) / 3, y: (CY + p.y + q.y) / 3 }
    const shrink = (v: { x: number; y: number }) =>
        `${(c.x + (v.x - c.x) * 0.955).toFixed(1)},${(c.y + (v.y - c.y) * 0.955).toFixed(1)}`
    const a = (Math.PI / 3) * i - Math.PI / 2 + Math.PI / 6 // dirección hacia afuera
    return {
        points: `${shrink({ x: CX, y: CY })} ${shrink(p)} ${shrink(q)}`,
        cx: c.x,
        cy: c.y,
        dx: Math.cos(a) * 170,
        dy: Math.sin(a) * 170,
        rot: (i % 2 ? 1 : -1) * (28 + i * 4),
        mid: { x: (p.x + q.x) / 2, y: (p.y + q.y) / 2 },
    }
})

const LABEL_POS = LABELS.map((text, i) => {
    const a = (Math.PI / 3) * i - Math.PI / 2 + Math.PI / 6
    const x = CX + (R + 42) * Math.cos(a)
    const y = CY + (R + 42) * Math.sin(a)
    const anchor: 'start' | 'end' | 'middle' = x > CX + 10 ? 'start' : x < CX - 10 ? 'end' : 'middle'
    return { text, x, y: y + 4, anchor }
})

// Chispas del impacto del sello (coordenadas locales del sello)
const SPARKS = Array.from({ length: 12 }, (_, i) => i * 30)

function SceneCierre({ active }: SceneProps) {
    const rootRef = useRef<SVGSVGElement>(null)
    const tlRef = useRef<gsap.core.Timeline | null>(null)
    const reducedRef = useRef(false)

    useEffect(() => {
        const root = rootRef.current
        if (!root) return

        reducedRef.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches
        if (reducedRef.current) return // el JSX ya está en su estado final

        const q = gsap.utils.selector(root)
        const num = q('.counter-num')[0] as unknown as SVGTextElement | undefined

        const ctx = gsap.context(() => {
            const tris = q('.tri')
            const edges = q('.edge')
            const seams = q('.seam')
            const labels = q('.edge-label')
            const clasps = q('.clasp')
            const counter = q('.counter')[0]
            const bar = q('.bar')[0]
            const stats = q('.stat')
            const stamp = q('.stamp')[0]
            const shock = q('.shock')[0]
            const sparks = q('.spark')
            const flash = q('.flash')[0]
            const hexGroup = q('.hexgroup')[0]
            const orbit = q('.orbit')[0]
            const scene = q('.scene')[0]

            // ── Estado inicial ────────────────────────────────────────────
            tris.forEach((el, i) => {
                const t = TRIS[i]
                gsap.set(el, {
                    x: t.dx,
                    y: t.dy,
                    rotation: t.rot,
                    opacity: 0,
                    svgOrigin: `${t.cx} ${t.cy}`,
                })
            })
            gsap.set([edges, seams, bar], { strokeDasharray: 1, strokeDashoffset: 1 })
            gsap.set(labels, { opacity: 0, y: 6 })
            gsap.set(clasps, { opacity: 0, scale: 0, transformOrigin: 'center center' })
            gsap.set(counter, { opacity: 0, y: 12 })
            gsap.set(stats, { opacity: 0, y: 8 })
            gsap.set(stamp, { opacity: 0, scale: 1.9, transformOrigin: 'center center' })
            gsap.set(orbit, { svgOrigin: `${CX} ${CY}`, rotation: 0 })
            if (num) num.textContent = '0%'

            const count = { v: 0 }
            const slam = 3.85 // instante del impacto

            const tl = gsap.timeline({ paused: true, repeat: -1, repeatDelay: 0.3 })

            tl.set(scene, { opacity: 1 }, 0)
                .call(
                    () => {
                        if (num) num.textContent = '0%'
                    },
                    undefined,
                    2.1
                )
                // Órbita de fondo: gira durante todo el ciclo, da vida al reposo
                .to(orbit, { rotation: 140, duration: 6.9, ease: 'none' }, 0)

                // 1. Los 6 compromisos llegan sueltos y encajan
                .to(
                    tris,
                    {
                        x: 0,
                        y: 0,
                        rotation: 0,
                        opacity: 1,
                        duration: 0.75,
                        stagger: 0.13,
                        ease: 'back.out(1.25)',
                    },
                    0.15
                )

                // 2. Se sella el contorno y la energía corre desde el centro
                .to(edges, { strokeDashoffset: 0, duration: 0.55, stagger: 0.07, ease: 'power2.inOut' }, 1.25)
                .to(seams, { strokeDashoffset: 0, duration: 0.5, stagger: 0.06, ease: 'power2.out' }, 1.35)

                // 3. Cada compromiso queda "cerrado": etiqueta + broche naranja
                .to(labels, { opacity: 1, y: 0, duration: 0.4, stagger: 0.09, ease: 'power2.out' }, 1.5)
                .to(clasps, { opacity: 1, scale: 1, duration: 0.35, stagger: 0.09, ease: 'back.out(3)' }, 1.5)

                // 4. El avance sube de 0 a 100 %
                .to(counter, { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out' }, 2.1)
                .to(
                    count,
                    {
                        v: 100,
                        duration: 1.3,
                        ease: 'power2.inOut',
                        onUpdate: () => {
                            if (num) num.textContent = `${Math.round(count.v)}%`
                        },
                    },
                    2.2
                )
                .to(bar, { strokeDashoffset: 0, duration: 1.3, ease: 'power2.inOut' }, 2.2)

                // 5. Los dos stats
                .to(stats, { opacity: 1, y: 0, duration: 0.4, stagger: 0.15, ease: 'power2.out' }, 3.2)

                // 6. Cae el sello (se acelera hasta el impacto)
                .to(stamp, { opacity: 1, scale: 1, duration: 0.22, ease: 'power3.in' }, slam - 0.22)

                // 7. Impacto: onda, chispas, destello y sacudida del hexágono
                .fromTo(
                    shock,
                    { scale: 1, opacity: 0.7 },
                    { scale: 1.8, opacity: 0, duration: 0.6, ease: 'power2.out', immediateRender: false },
                    slam
                )
                .fromTo(
                    sparks,
                    { x: 0, opacity: 1 },
                    { x: 20, opacity: 0, duration: 0.5, ease: 'power2.out', immediateRender: false },
                    slam
                )
                .to(flash, { opacity: 0.55, duration: 0.1 }, slam)
                .to(flash, { opacity: 0, duration: 0.7, ease: 'power2.out' }, slam + 0.1)
                .to(hexGroup, { x: 4, duration: 0.04, repeat: 5, yoyo: true, ease: 'none' }, slam)

                // 8. Pausa (la órbita sigue girando) y fundido para reiniciar
                .to(scene, { opacity: 0, duration: 0.5, ease: 'power2.inOut' }, 6.4)

            tlRef.current = tl
        }, root)

        return () => {
            tlRef.current?.kill()
            tlRef.current = null
            ctx.revert()
            if (num) num.textContent = '100%'
        }
    }, [])

    // Play / pause según el panel activo
    useEffect(() => {
        if (reducedRef.current) return
        if (!window.matchMedia('(min-width: 1024px)').matches) return
        const tl = tlRef.current
        if (!tl) return
        if (active) tl.restart()
        else tl.pause() // pausa, no reinicia: el panel saliente conserva su frame
    }, [active])

    return (
        <svg
            ref={rootRef}
            viewBox="0 0 810 1080"
            preserveAspectRatio="xMidYMid slice"
            className="menu-scene absolute inset-0 h-full w-full"
            aria-hidden="true"
        >
            <defs>
                <radialGradient id="cierre-glow" cx="50%" cy="42%" r="55%">
                    <stop offset="0%" stopColor="#FF6B35" stopOpacity="0.10" />
                    <stop offset="100%" stopColor="#FF6B35" stopOpacity="0" />
                </radialGradient>
                <radialGradient id="cierre-flash">
                    <stop offset="0%" stopColor="#FF6B35" stopOpacity="0.5" />
                    <stop offset="100%" stopColor="#FF6B35" stopOpacity="0" />
                </radialGradient>
            </defs>

            <g className="scene">
                <rect x="0" y="0" width="810" height="1080" fill="url(#cierre-glow)" />

                {/* Órbita: anillo punteado con un satélite naranja */}
                <g className="orbit">
                    <circle
                        cx={CX}
                        cy={CY}
                        r="285"
                        fill="none"
                        stroke="rgba(255,255,255,0.10)"
                        strokeDasharray="2 10"
                        strokeLinecap="round"
                    />
                    <circle cx={CX} cy={CY - 285} r="3.5" fill="#FF6B35" />
                </g>

                <circle className="flash" cx={CX} cy={CY} r="260" fill="url(#cierre-flash)" opacity="0" />

                <g className="hexgroup">
                    {/* 6 triángulos = 6 compromisos */}
                    {TRIS.map((t, i) => (
                        <g key={i} className="tri">
                            <polygon
                                points={t.points}
                                fill="rgba(0,240,255,0.035)"
                                stroke="rgba(255,255,255,0.14)"
                                strokeWidth="1"
                                strokeLinejoin="round"
                            />
                        </g>
                    ))}

                    {/* Costuras desde el centro (la energía del sellado) */}
                    {POINTS.map((p, i) => (
                        <path
                            key={i}
                            className="seam"
                            d={`M ${CX} ${CY} L ${p.x} ${p.y}`}
                            pathLength={1}
                            fill="none"
                            stroke="#00F0FF"
                            strokeOpacity="0.35"
                            strokeWidth="1"
                            strokeLinecap="round"
                        />
                    ))}

                    {/* Contorno: pathLength=1 permite animar el trazo de 1 a 0 */}
                    {POINTS.map((p, i) => {
                        const q = POINTS[(i + 1) % 6]
                        return (
                            <path
                                key={i}
                                className="edge"
                                d={`M ${p.x} ${p.y} L ${q.x} ${q.y}`}
                                pathLength={1}
                                fill="none"
                                stroke="#00F0FF"
                                strokeOpacity="0.7"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                            />
                        )
                    })}

                    {/* Broches: un punto naranja en cada arista = compromiso cerrado */}
                    {TRIS.map((t, i) => (
                        <circle key={i} className="clasp" cx={t.mid.x} cy={t.mid.y} r="4" fill="#FF6B35" />
                    ))}

                    {/* Etiquetas */}
                    {LABEL_POS.map((label) => (
                        <g key={label.text} className="edge-label">
                            <text
                                x={label.x}
                                y={label.y}
                                textAnchor={label.anchor}
                                className="font-mono"
                                fontSize="9"
                                letterSpacing="2.4"
                                fill="rgba(255,255,255,0.45)"
                            >
                                {label.text}
                            </text>
                        </g>
                    ))}

                    {/* 100 % + barra de avance */}
                    <g className="counter">
                        <text
                            className="counter-num font-sans"
                            x={CX}
                            y={CY + 12}
                            textAnchor="middle"
                            fontSize="96"
                            fontWeight="900"
                            letterSpacing="-5"
                            fill="#ffffff"
                        >
                            100%
                        </text>
                        <line x1={CX - 100} y1={CY + 30} x2={CX + 100} y2={CY + 30} stroke="rgba(255,255,255,0.12)" />
                        <line
                            className="bar"
                            x1={CX - 100}
                            y1={CY + 30}
                            x2={CX + 100}
                            y2={CY + 30}
                            pathLength={1}
                            stroke="#FF6B35"
                            strokeWidth="1.6"
                        />
                        <text
                            x={CX}
                            y={CY + 54}
                            textAnchor="middle"
                            className="font-mono"
                            fontSize="9"
                            letterSpacing="3"
                            fill="rgba(255,255,255,0.45)"
                        >
                            CÓDIGO TUYO
                        </text>
                    </g>

                    {/* 0 licencias */}
                    <g className="stat">
                        <text x={345} y={CY + 108} textAnchor="middle" className="font-sans" fontSize="30" fontWeight="900" fill="#ffffff">0</text>
                        <text x={345} y={CY + 126} textAnchor="middle" className="font-mono" fontSize="8" letterSpacing="2" fill="rgba(255,255,255,0.4)">LICENCIAS</text>
                    </g>

                    {/* 1 responsable */}
                    <g className="stat">
                        <text x={465} y={CY + 108} textAnchor="middle" className="font-sans" fontSize="30" fontWeight="900" fill="#ffffff">1</text>
                        <text x={465} y={CY + 126} textAnchor="middle" className="font-mono" fontSize="8" letterSpacing="2" fill="rgba(255,255,255,0.4)">RESPONSABLE</text>
                    </g>
                </g>

                {/* Sello: el wrapper fija posición e inclinación, GSAP anima solo el interior */}
                <g transform="translate(640 565) rotate(-10)">
                    <rect
                        className="shock"
                        x="-78" y="-26" width="156" height="52" rx="3"
                        fill="none"
                        stroke="#FF6B35"
                        strokeWidth="1.2"
                        opacity="0"
                    />
                    {SPARKS.map((deg) => (
                        <g key={deg} transform={`rotate(${deg})`}>
                            <line
                                className="spark"
                                x1="94" y1="0" x2="106" y2="0"
                                stroke="#FF6B35"
                                strokeWidth="1.4"
                                strokeLinecap="round"
                                opacity="0"
                            />
                        </g>
                    ))}
                    <g className="stamp">
                        <rect
                            x="-78" y="-26" width="156" height="52" rx="3"
                            fill="rgba(255,107,53,0.06)"
                            stroke="#FF6B35"
                            strokeWidth="1.4"
                        />
                        <text
                            x="0" y="7" textAnchor="middle"
                            className="font-mono"
                            fontSize="17" fontWeight="700" letterSpacing="6"
                            fill="#FF6B35"
                        >
                            CERRADO
                        </text>
                    </g>
                </g>
            </g>
        </svg>
    )
}

/* ════════════════════════════════════════════════════════════════════════
   ESCENA B — "La señal" (#contacto)
   Concepto: una conversación de ida y vuelta. Se escribe un mensaje, se
   envía, el pulso viaja con estela hasta HEX8, el nodo lo "procesa"
   (vértice a vértice), responde con otro pulso, aparece la respuesta tras
   los puntos de "escribiendo…" y el reloj se detiene en 03:12.
   Mensaje: "te escucha una persona y responde rápido".
   ════════════════════════════════════════════════════════════════════════ */

const MSG = 'Quiero una web para mi pyme'
const REPLY = '¡Recibido! Hablemos.'
const SEND_PATH = 'M 352 325 C 425 265 505 265 583 325'
const REPLY_PATH = 'M 604 372 C 560 440 450 460 352 445'
const HEX_PTS = '645,270 693,297 693,352 645,380 597,352 597,297'
const HEX_VERTS = [
    [645, 270], [693, 297], [693, 352], [645, 380], [597, 352], [597, 297],
]
const TICKS = Array.from({ length: 12 }, (_, i) => 140 + (530 / 11) * i)

const fmt = (s: number) =>
    `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(Math.floor(s % 60)).padStart(2, '0')}`

function SceneSenal({ active }: SceneProps) {
    const rootRef = useRef<SVGSVGElement>(null)
    const sendRef = useRef<SVGPathElement>(null)
    const replyRef = useRef<SVGPathElement>(null)
    const tlRef = useRef<gsap.core.Timeline | null>(null)
    const reducedRef = useRef(false)

    useEffect(() => {
        const root = rootRef.current
        const sendPath = sendRef.current
        const replyPath = replyRef.current
        if (!root || !sendPath || !replyPath) return

        reducedRef.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches
        if (reducedRef.current) return

        const q = gsap.utils.selector(root)
        const typed = q('.typed')[0] as unknown as SVGTextElement
        const elapsed = q('.elapsed')[0] as unknown as SVGTextElement

        // Mensajero: la cabeza + su estela siguen la curva real (getPointAtLength)
        const courier = (path: SVGPathElement, group: Element) => {
            const len = path.getTotalLength()
            const dots = Array.from(group.querySelectorAll('circle'))
            const state = { p: 0 }
            const place = () => {
                dots.forEach((d, k) => {
                    const p = Math.max(0, state.p - k * 0.05)
                    const pt = path.getPointAtLength(len * p)
                    d.setAttribute('cx', pt.x.toFixed(1))
                    d.setAttribute('cy', pt.y.toFixed(1))
                })
            }
            return { state, place }
        }

        const ctx = gsap.context(() => {
            const scene = q('.scene')[0]
            const card = q('.card')[0]
            const send = q('.send')[0]
            const cardBox = q('.card-box')[0]
            const draw = q('.path-draw')[0]
            const replyDraw = q('.reply-draw')[0]
            const pg = q('.pg')[0]
            const rg = q('.rg')[0]
            const hex = q('.hex')[0]
            const flash = q('.hex-flash')[0]
            const rings = q('.ring')
            const verts = q('.vx')
            const inner = q('.hex-inner')[0]
            const bubble = q('.bubble')[0]
            const dots = q('.dot')
            const replyText = q('.reply-text')[0]
            const fill = q('.timeline-fill')[0]
            const marker = q('.marker')[0]
            const ticks = q('.tick')

            const send1 = courier(sendPath, pg)
            const back = courier(replyPath, rg)
            const clock = { s: 0 }
            const typing = { n: 0 }

            // ── Estado inicial ────────────────────────────────────────────
            gsap.set([draw, replyDraw, fill, inner], { strokeDasharray: 1, strokeDashoffset: 1 })
            gsap.set([pg, rg, flash], { opacity: 0 })
            gsap.set(card, { opacity: 0, y: 8 })
            gsap.set(hex, { opacity: 0 })
            gsap.set(verts, { opacity: 0 })
            gsap.set(rings, { opacity: 0, scale: 0.8, svgOrigin: '645 325' })
            gsap.set(bubble, { opacity: 0, y: 8 })
            gsap.set(dots, { opacity: 0 })
            gsap.set(replyText, { opacity: 0 })
            gsap.set(ticks, { opacity: 0.15 })
            gsap.set(elapsed, { fill: '#ffffff' })
            typed.textContent = ''
            elapsed.textContent = '00:00'

            const tl = gsap.timeline({ paused: true, repeat: -1, repeatDelay: 0.3 })

            tl.set(scene, { opacity: 1 }, 0)
                .call(
                    () => {
                        typed.textContent = ''
                        elapsed.textContent = '00:00'
                    },
                    undefined,
                    0.05
                )

                // 1. Aparece el mensaje y se escribe letra a letra
                .to(card, { opacity: 1, y: 0, duration: 0.45, ease: 'power2.out' }, 0.1)
                .to(hex, { opacity: 1, duration: 0.5 }, 0.3)
                .to(
                    typing,
                    {
                        n: MSG.length,
                        duration: 1.1,
                        ease: 'none',
                        onUpdate: () => {
                            const n = Math.round(typing.n)
                            typed.textContent = MSG.slice(0, n) + (n < MSG.length ? '▍' : '')
                        },
                    },
                    0.5
                )

                // 2. ENVIAR: el botón se enciende y el borde de la tarjeta destella
                .to(send, { fill: 'rgba(255,107,53,0.4)', duration: 0.12 }, 1.8)
                .to(send, { fill: 'rgba(255,107,53,0)', duration: 0.35 }, 1.92)
                .to(cardBox, { stroke: 'rgba(0,240,255,0.7)', duration: 0.12 }, 1.8)
                .to(cardBox, { stroke: 'rgba(255,255,255,0.12)', duration: 0.5 }, 1.92)

                // 3. Sale el pulso con estela por la ruta
                .to(draw, { strokeDashoffset: 0, duration: 1.0, ease: 'power2.inOut' }, 1.9)
                .set(pg, { opacity: 1 }, 2.0)
                .to(send1.state, { p: 1, duration: 1.1, ease: 'power2.inOut', onUpdate: send1.place }, 2.0)
                .to(pg, { opacity: 0, duration: 0.15 }, 3.05)

                // Reloj: arranca al enviar y corre lineal hasta la respuesta
                .to(fill, { strokeDashoffset: 0, duration: 3.5, ease: 'none' }, 1.9)
                .to(marker, { attr: { cx: 670 }, duration: 3.5, ease: 'none' }, 1.9)
                .to(
                    clock,
                    {
                        s: 192,
                        duration: 3.5,
                        ease: 'none',
                        onUpdate: () => {
                            elapsed.textContent = fmt(clock.s)
                        },
                    },
                    1.9
                )
                .to(ticks, { opacity: 0.7, duration: 0.15, stagger: { each: 3.2 / 11 } }, 1.9)

                // 4. HEX8 recibe: destello, anillos y los 6 vértices se encienden en cadena
                .to(flash, { opacity: 1, duration: 0.12 }, 3.1)
                .to(flash, { opacity: 0, duration: 0.5 }, 3.22)
                .to(rings, { opacity: 0.55, scale: 0.95, duration: 0.2, stagger: 0.1 }, 3.1)
                .to(rings, { opacity: 0, scale: 1.7, duration: 0.8, stagger: 0.1 }, 3.3)
                .to(verts, { opacity: 0.9, duration: 0.15, stagger: 0.08 }, 3.15)
                .to(inner, { strokeDashoffset: 0, duration: 0.5, ease: 'power2.inOut' }, 3.3)

                // 5. Vuelve la respuesta por la ruta inferior
                .to(replyDraw, { strokeDashoffset: 0, duration: 0.6, ease: 'power2.inOut' }, 3.7)
                .set(rg, { opacity: 1 }, 3.75)
                .to(back.state, { p: 1, duration: 0.6, ease: 'power2.inOut', onUpdate: back.place }, 3.75)
                .to(rg, { opacity: 0, duration: 0.15 }, 4.3)

                // 6. Burbuja de respuesta: "escribiendo…" y luego el texto
                .to(bubble, { opacity: 1, y: 0, duration: 0.3, ease: 'power2.out' }, 4.3)
                .to(dots, { opacity: 1, duration: 0.15, stagger: 0.08 }, 4.5)
                .to(dots, { y: -4, duration: 0.22, stagger: 0.1, repeat: 1, yoyo: true, ease: 'sine.inOut' }, 4.5)
                .to(dots, { opacity: 0, duration: 0.12 }, 5.1)
                .to(replyText, { opacity: 1, duration: 0.3 }, 5.2)

                // 7. El reloj se detiene en 03:12 y se marca en naranja
                .to(elapsed, { fill: '#FF6B35', duration: 0.25 }, 5.4)

                // 8. Pausa y fundido para reiniciar
                .to(scene, { opacity: 0, duration: 0.45, ease: 'power2.inOut' }, 6.9)

            tlRef.current = tl
        }, root)

        return () => {
            tlRef.current?.kill()
            tlRef.current = null
            ctx.revert()
            typed.textContent = MSG
            elapsed.textContent = '03:12'
        }
    }, [])

    useEffect(() => {
        if (reducedRef.current) return
        if (!window.matchMedia('(min-width: 1024px)').matches) return
        const tl = tlRef.current
        if (!tl) return
        if (active) tl.restart()
        else tl.pause()
    }, [active])

    return (
        <svg
            ref={rootRef}
            viewBox="0 0 810 1080"
            preserveAspectRatio="xMidYMid slice"
            className="menu-scene absolute inset-0 h-full w-full"
            aria-hidden="true"
        >
            <g className="scene">
                {/* Tarjeta de mensaje */}
                <g className="card">
                    <rect
                        className="card-box"
                        x="90" y="240" width="260" height="160" rx="10"
                        fill="rgba(255,255,255,0.02)"
                        stroke="rgba(255,255,255,0.12)"
                    />
                    <text x="112" y="270" className="font-mono" fontSize="8" letterSpacing="2.6" fill="rgba(255,255,255,0.3)">PARA</text>
                    <text x="150" y="270" className="font-mono" fontSize="11" fill="rgba(255,255,255,0.7)">hola@hexagono8.cl</text>
                    <rect x="112" y="284" width="216" height="1" fill="rgba(255,255,255,0.10)" />
                    <text className="typed font-mono" x="112" y="318" fontSize="11" fill="rgba(255,255,255,0.88)">{MSG}</text>
                    <rect
                        className="send"
                        x="258" y="352" width="72" height="26" rx="13"
                        fill="rgba(255,107,53,0)"
                        stroke="#FF6B35"
                        strokeWidth="1.2"
                    />
                    <text x="294" y="368.5" textAnchor="middle" className="font-mono" fontSize="8" letterSpacing="2" fill="#FF6B35">ENVIAR</text>
                </g>

                {/* Ruta de ida: guía punteada + trazo animado */}
                <path d={SEND_PATH} fill="none" stroke="rgba(255,255,255,0.14)" strokeDasharray="3 7" />
                <path
                    ref={sendRef}
                    className="path-draw"
                    d={SEND_PATH}
                    fill="none"
                    stroke="#00F0FF"
                    strokeWidth="1.3"
                    pathLength={1}
                    strokeLinecap="round"
                />
                {/* Pulso de ida: cabeza + estela */}
                <g className="pg" opacity="0">
                    <circle cx="352" cy="325" r="4" fill="#FF6B35" style={{ filter: 'drop-shadow(0 0 8px rgba(255,107,53,0.9))' }} />
                    <circle cx="352" cy="325" r="3.2" fill="#FF6B35" opacity="0.6" />
                    <circle cx="352" cy="325" r="2.5" fill="#FF6B35" opacity="0.4" />
                    <circle cx="352" cy="325" r="1.8" fill="#FF6B35" opacity="0.25" />
                    <circle cx="352" cy="325" r="1.2" fill="#FF6B35" opacity="0.12" />
                </g>

                {/* Ruta de vuelta */}
                <path d={REPLY_PATH} fill="none" stroke="rgba(255,255,255,0.14)" strokeDasharray="3 7" />
                <path
                    ref={replyRef}
                    className="reply-draw"
                    d={REPLY_PATH}
                    fill="none"
                    stroke="#FF6B35"
                    strokeOpacity="0.8"
                    strokeWidth="1.3"
                    pathLength={1}
                    strokeLinecap="round"
                />
                <g className="rg" opacity="0">
                    <circle cx="604" cy="372" r="4" fill="#00F0FF" style={{ filter: 'drop-shadow(0 0 8px rgba(0,240,255,0.9))' }} />
                    <circle cx="604" cy="372" r="3.2" fill="#00F0FF" opacity="0.6" />
                    <circle cx="604" cy="372" r="2.5" fill="#00F0FF" opacity="0.4" />
                    <circle cx="604" cy="372" r="1.8" fill="#00F0FF" opacity="0.25" />
                    <circle cx="604" cy="372" r="1.2" fill="#00F0FF" opacity="0.12" />
                </g>

                {/* Nodo HEX8 */}
                <g className="hex">
                    <circle className="ring" cx="645" cy="325" r="55" fill="none" stroke="rgba(0,240,255,0.4)" opacity="0" />
                    <circle className="ring" cx="645" cy="325" r="55" fill="none" stroke="rgba(0,240,255,0.4)" opacity="0" />
                    <circle className="ring" cx="645" cy="325" r="55" fill="none" stroke="rgba(0,240,255,0.4)" opacity="0" />
                    <polygon points={HEX_PTS} fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="1.2" strokeLinejoin="round" />
                    <polygon
                        className="hex-inner"
                        points="645,292 673.8,308.2 673.8,341.2 645,358 616.2,341.2 616.2,308.2"
                        fill="none"
                        stroke="#00F0FF"
                        strokeOpacity="0.35"
                        strokeWidth="1"
                        strokeLinejoin="round"
                        pathLength={1}
                    />
                    <polygon
                        className="hex-flash"
                        points={HEX_PTS}
                        fill="rgba(255,107,53,0.08)"
                        stroke="#FF6B35"
                        strokeWidth="1.4"
                        strokeLinejoin="round"
                        opacity="0"
                    />
                    {HEX_VERTS.map(([x, y], i) => (
                        <circle key={i} className="vx" cx={x} cy={y} r="3" fill="#00F0FF" opacity="0.9" />
                    ))}
                    <text x="645" y="330" textAnchor="middle" className="font-mono" fontSize="10" letterSpacing="2" fill="rgba(255,255,255,0.7)">HEX8</text>
                </g>

                {/* Burbuja de respuesta */}
                <g className="bubble">
                    <rect
                        x="90" y="410" width="260" height="76" rx="10"
                        fill="rgba(255,107,53,0.04)"
                        stroke="rgba(255,107,53,0.35)"
                    />
                    <text x="112" y="436" className="font-mono" fontSize="8" letterSpacing="2.6" fill="rgba(255,255,255,0.3)">RESPUESTA</text>
                    <text className="reply-text font-mono" x="112" y="466" fontSize="11" fill="rgba(255,255,255,0.88)">{REPLY}</text>
                    <circle className="dot" cx="116" cy="462" r="3" fill="#FF6B35" opacity="0" />
                    <circle className="dot" cx="130" cy="462" r="3" fill="#FF6B35" opacity="0" />
                    <circle className="dot" cx="144" cy="462" r="3" fill="#FF6B35" opacity="0" />
                </g>

                {/* Reloj: contador grande + línea de tiempo con marcas */}
                <text x="430" y="500" textAnchor="middle" className="font-mono" fontSize="8" letterSpacing="3" fill="rgba(255,255,255,0.35)">TIEMPO DE RESPUESTA</text>
                <text
                    className="elapsed font-sans"
                    x="405" y="548"
                    textAnchor="middle"
                    fontSize="46" fontWeight="900" letterSpacing="-1"
                    fill="#FF6B35"
                >
                    03:12
                </text>

                <line x1="140" y1="580" x2="670" y2="580" stroke="rgba(255,255,255,0.12)" />
                {TICKS.map((x) => (
                    <line key={x} className="tick" x1={x} y1="574" x2={x} y2="586" stroke="#00F0FF" strokeWidth="1" opacity="0.7" />
                ))}
                <line
                    className="timeline-fill"
                    x1="140" y1="580" x2="670" y2="580"
                    stroke="#00F0FF"
                    strokeWidth="1.4"
                    pathLength={1}
                />
                <circle className="marker" cx="140" cy="580" r="4.5" fill="#FF6B35" />

                <text x="140" y="614" className="font-mono" fontSize="8" letterSpacing="2.2" fill="rgba(255,255,255,0.3)">ENVIADO</text>
                <text x="670" y="614" textAnchor="end" className="font-mono" fontSize="8" letterSpacing="2.2" fill="rgba(255,255,255,0.3)">RESPUESTA</text>
            </g>
        </svg>
    )
}
