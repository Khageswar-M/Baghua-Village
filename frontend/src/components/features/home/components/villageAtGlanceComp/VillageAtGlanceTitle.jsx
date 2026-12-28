import React, { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(useGSAP, ScrollTrigger)

const VillageAtGlanceTitle = () => {
    const containerRef = useRef(null)

    useGSAP(() => {
        const mm = gsap.matchMedia()

        mm.add('(prefers-reduced-motion: no-preference)', () => {
            gsap.fromTo(
                '.glance-line',
                {
                    yPercent: 115,
                    opacity: 0,
                    force3D: true,
                },
                {
                    yPercent: 0,
                    opacity: 1,
                    duration: 0.95,
                    stagger: {
                        each: 0.12,
                        ease: 'power2.out',
                    },
                    ease: 'expo.out',
                    clearProps: 'transform,willChange',
                    scrollTrigger: {
                        trigger: containerRef.current,
                        start: 'top 86%',
                        end: 'bottom 20%',
                        toggleActions: 'play none none none',
                        once: true,
                        // Uncomment if you use a custom scroll container (e.g. Lenis/wrapper ref):
                        // scroller: '.smooth-wrapper',
                    },
                }
            )
        })

        mm.add('(prefers-reduced-motion: reduce)', () => {
            gsap.set('.glance-line', {
                clearProps: 'all',
                opacity: 1,
            })
        })

        return () => mm.revert()
    }, { scope: containerRef })

    return (
        <div
            ref={containerRef}
            className='flex flex-row items-center justify-between gap-6'
        >
            <div className='flex flex-col'>
                <span className='overflow-hidden inline-block'>
                    <span className='
                        glance-line block
                        text-[10px] sm:text-sm md:text-base
                        text-primary font-semibold tracking-wider
                        will-change-[transform,opacity]
                    '>
                        CENSUS & REACH
                    </span>
                </span>

                <span className='overflow-hidden inline-block'>
                    <span className='
                        glance-line block
                        text-xl sm:text-2xl md:text-3xl lg:text-4xl
                        font-display 
                        will-change-[transform,opacity]
                    '>
                        <em>Village</em> at a Glance
                    </span>
                </span>
            </div>

            <div className='hidden lg:block w-xl overflow-hidden'>
                <p className='
                    glance-line
                    text-lg leading-relaxed text-left
                    will-change-[transform,opacity]
                '>
                    Lorem ipsum dolor sit, amet consectetur adipisicing elit.
                    Ipsum, ducimus doloribus! Nulla qui.
                </p>
            </div>
        </div>
    )
}

export default VillageAtGlanceTitle