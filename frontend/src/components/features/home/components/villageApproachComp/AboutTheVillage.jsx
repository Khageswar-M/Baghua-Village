import React, { useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP)

const AboutTheVillage = () => {
    const containerRef = useRef(null)
    const leadRef = useRef(null)
    const bodyRef = useRef(null)

    useGSAP(() => {
        const container = containerRef.current
        const leadEl = leadRef.current
        const bodyEl = bodyRef.current
        if (!container || !leadEl || !bodyEl) return

        let splits = []
        let cancelled = false

        const setup = () => {
            if (cancelled) return

            // Keep both paragraphs hidden until SplitText wraps them
            gsap.set([leadEl, bodyEl], { autoAlpha: 1 })

            const animateLines = (el, delayOffset = 0) => {
                return SplitText.create(el, {
                    type: 'lines',
                    mask: 'lines',
                    autoSplit: true,
                    onSplit(self) {
                        return gsap.fromTo(
                            self.lines,
                            { y: 28, opacity: 0 },
                            {
                                y: 0,
                                opacity: 1,
                                duration: 0.8,
                                stagger: 0.14,
                                delay: delayOffset,
                                ease: 'power3.out',
                                clearProps: 'transform',
                                scrollTrigger: {
                                    trigger: container,
                                    start: 'top 80%',
                                    once: true,
                                },
                            }
                        )
                    },
                })
            }

            splits = [
                animateLines(leadEl, 0),
                animateLines(bodyEl, 0.18),
            ]
        }

        if (document.fonts?.ready) {
            document.fonts.ready.then(setup)
        } else {
            setup()
        }

        return () => {
            cancelled = true
            splits.forEach((s) => s.revert())
            ScrollTrigger.getAll().forEach((st) => {
                if (st.trigger === container) st.kill()
            })
        }
    }, { scope: containerRef })

    return (
        <section ref={containerRef} className="flex flex-col items-center">
            <span className="text-[10px] sm:text-sm text-primary font-semibold">
                THE VILLAGE APPROACH
            </span>

            <div className="text-center px-6 sm:px-10 md:px-5 lg:px-19 text-xl sm:text-3xl md:text-5xl font-display font-bold mt-5 leading-snug">
                <p ref={leadRef} className="invisible inline">
                    Rooted in quiet paddy fields along the Damondar,
                </p>{' '}
                <p ref={bodyRef} className="invisible inline text-on-surface-variant">
                    BAGHUA is a village where every household shares the stewardship of heritage, craft, and autumn homecoming.
                </p>
            </div>
        </section>
    )
}

export default AboutTheVillage