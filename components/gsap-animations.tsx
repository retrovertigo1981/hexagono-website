'use client'

import { useEffect } from 'react'

export function GsapAnimations() {
    useEffect(() => {
        let mounted = true
        let cleanup: (() => void) | undefined

        const init = async () => {
            const { gsap } = await import('gsap')
            const { ScrollTrigger } = await import('gsap/ScrollTrigger')
            if (!mounted) return
            gsap.registerPlugin(ScrollTrigger)
            const ctx = gsap.context(() => {

                // Hero enter animations
                gsap.from('.hero-driven-wrap', { x: -50, opacity: 0, duration: 1, delay: 0.5, ease: 'power3.out' })
                gsap.from('.hero-bottom-wrap', { y: 40, opacity: 0, duration: 1.1, delay: 1, ease: 'power3.out' })
                gsap.from('.hero-system-wrap', { opacity: 0, duration: 1.2, delay: 1.3, ease: 'power3.out' })

                // Hero system diagram — line draw + traveling signal
                gsap.fromTo(
                    '.hero-link-path',
                    { strokeDashoffset: 48, opacity: 0 },
                    {
                        strokeDashoffset: 0,
                        opacity: 1,
                        duration: 1.2,
                        stagger: 0.18,
                        delay: 1.1,
                        ease: 'power2.inOut',
                    }
                )
                gsap.from('.hero-system-node', {
                    opacity: 0,
                    duration: 0.7,
                    stagger: 0.12,
                    delay: 1.2,
                    ease: 'power3.out',
                })

                gsap.set('.hero-signal-dot', { attr: { cx: 150, cy: 300 }, opacity: 0 })
                const signalTl = gsap.timeline({ repeat: -1, repeatDelay: 0.8, delay: 1.8 })
                signalTl
                    .to('.hero-signal-dot', { opacity: 1, duration: 0.2 }, 0)
                    .to('.hero-signal-dot', { attr: { cx: 300 }, duration: 0.9, ease: 'power2.inOut' }, 0)
                    .to('.hero-signal-dot', { attr: { cx: 450 }, duration: 0.9, ease: 'power2.inOut' }, 0.9)
                    .to('.hero-signal-dot', { opacity: 0, duration: 0.3 }, 1.6)
                    .set('.hero-signal-dot', { attr: { cx: 150, cy: 300 } })
                // gsap.from('.hero-right-wrap', { x: 50, opacity: 0, duration: 1.3, delay: 1.9, ease: 'power3.out' })

                // Reveal animations
                const revealEls = gsap.utils.toArray<HTMLElement>('.rv')
                revealEls.forEach((el, i) => {
                    gsap.fromTo(
                        el,
                        { opacity: 0, y: 36 },
                        {
                            opacity: 1,
                            y: 0,
                            duration: 0.8,
                            ease: 'power3.out',
                            scrollTrigger: {
                                trigger: el,
                                start: 'top 88%',
                                toggleActions: 'play none none none',
                            },
                            delay: (i % 3) * 0.08,
                        },
                    )
                })

                // Step rows
                gsap.utils.toArray<Element>('.step-row').forEach((el, i) => {
                    gsap.from(el, {
                        scrollTrigger: { trigger: el, start: 'top 85%' },
                        opacity: 0,
                        x: -30,
                        duration: 0.7,
                        delay: i * 0.1,
                        ease: 'power3.out',
                    })
                })

                // Value and package cards
                gsap.utils.toArray<Element>('.value-card, .package-card').forEach((el, i) => {
                    gsap.from(el, {
                        scrollTrigger: { trigger: el, start: 'top 88%' },
                        opacity: 0,
                        y: 40,
                        duration: 0.7,
                        delay: i * 0.1,
                        ease: 'power3.out',
                    })
                })

                // Stat cards
                gsap.utils.toArray<Element>('.stat-card').forEach((el, i) => {
                    gsap.from(el, {
                        scrollTrigger: { trigger: el, start: 'top 90%' },
                        opacity: 0,
                        x: 30,
                        duration: 0.6,
                        delay: i * 0.12,
                        ease: 'power3.out',
                    })
                })
            })

            cleanup = () => ctx.revert()
        }

        // Small delay to ensure DOM is ready
        const t = setTimeout(init, 100)
        return () => {
            mounted = false
            clearTimeout(t)
            cleanup?.()
        }
    }, [])

    return null
}
