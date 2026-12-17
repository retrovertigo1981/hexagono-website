'use client'

import { useEffect, useRef, useState } from 'react'

type Props = {
    webm: string
    mp4: string
    poster: string
    focus: string
    grade: string
    active: boolean
}

/**
 * Fondo de video del menú. Solo reproduce el panel activo, en desktop y con
 * movimiento permitido. El resto del tiempo muestra el poster (≈70 KB).
 */
export function MenuVideo({ webm, mp4, poster, focus, grade, active }: Props) {
    const videoRef = useRef<HTMLVideoElement>(null)
    const [allowed, setAllowed] = useState(false)

    useEffect(() => {
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
        const desktop = window.matchMedia('(min-width: 1024px)').matches
        const connection = (
            navigator as Navigator & { connection?: { saveData?: boolean } }
        ).connection
        const saveData = connection?.saveData === true
        // eslint-disable-next-line react-hooks/set-state-in-effect -- depende de APIs del navegador
        setAllowed(desktop && !reduced && !saveData)
    }, [])

    useEffect(() => {
        const video = videoRef.current
        if (!video) return

        if (!active || !allowed) {
            video.pause()
            return
        }

        video.play().catch(() => {
            // Autoplay bloqueado (batería baja, política del navegador):
            // el poster queda visible.
        })
    }, [active, allowed])

    // Pausar al ocultar la pestaña y reanudar al volver.
    useEffect(() => {
        const video = videoRef.current
        if (!video) return

        const onVisibility = () => {
            if (document.hidden) video.pause()
            else if (active && allowed) video.play().catch(() => {})
        }

        document.addEventListener('visibilitychange', onVisibility)
        return () => document.removeEventListener('visibilitychange', onVisibility)
    }, [active, allowed])

    return (
        <video
            ref={videoRef}
            muted
            loop
            playsInline
            preload={active && allowed ? 'auto' : 'none'}
            poster={poster}
            aria-hidden="true"
            className="absolute inset-0 h-full w-full object-cover"
            style={{ objectPosition: focus, filter: grade }}
        >
            <source src={webm} type="video/webm" />
            <source src={mp4} type="video/mp4" />
        </video>
    )
}
