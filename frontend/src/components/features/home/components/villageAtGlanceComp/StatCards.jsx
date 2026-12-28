import React, { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(useGSAP, ScrollTrigger)

const STAT_DATA = [
    { id: 1, title: 'Founded Year', val: '1912' },
    { id: 2, title: 'Population', val: '500+' },
    { id: 3, title: 'Years of Durga Puja', val: '42' },
    { id: 4, title: 'Youth Volunteers', val: '50+' },
]

const StatCards = () => {
    const containerRef = useRef(null)

    useGSAP(() => {
        const mm = gsap.matchMedia(containerRef)

        // With reduced motion, nothing runs and the final values stay visible
        mm.add('(prefers-reduced-motion: no-preference)', () => {
            const values = gsap.utils.toArray('.stat-value')

            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: 'top 86%',
                    once: true,
                },
            })

            tl.fromTo(
                '.stat-card',
                { y: 28, opacity: 0, force3D: true },
                {
                    y: 0,
                    opacity: 1,
                    duration: 0.85,
                    stagger: { each: 0.12, ease: 'power2.out' },
                    ease: 'expo.out',
                    clearProps: 'transform,willChange',
                },
                0
            )

            values.forEach((el, i) => {
                // '500+' -> target 500, suffix '+'
                const { val } = STAT_DATA[i]
                const target = parseInt(val, 10)
                const suffix = val.replace(/^\d+/, '')
                const counter = { n: 0 }

                el.textContent = `0${suffix}`

                tl.to(
                    counter,
                    {
                        n: target,
                        duration: 2.2,
                        ease: 'power3.inOut', // slow -> fast -> slow
                        onUpdate: () => {
                            el.textContent = `${Math.round(counter.n)}${suffix}`
                        },
                    },
                    i * 0.12 // same offset as the card stagger
                )
            })

            // Restore the real values if the animation is reverted
            return () => {
                values.forEach((el, i) => {
                    el.textContent = STAT_DATA[i].val
                })
            }
        })
    }, { scope: containerRef })

    return (
        <div
            ref={containerRef}
            className='w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6 mt-5'
        >
            {STAT_DATA.map((stat) => (
                <div
                    key={stat.id}
                    className={`stat-card shadow-sm flex flex-col justify-between w-full p-5 rounded-md will-change-[transform,opacity] ${
                        stat.id === 3 ? 'bg-primary text-white' : 'bg-white'
                    }`}
                >
                    <span className='text-xs sm:text-sm font-semibold'>
                        {stat.title}
                    </span>
                    <span className='stat-value tabular-nums text-3xl sm:text-4xl font-bold mt-2'>
                        {stat.val}
                    </span>
                </div>
            ))}
        </div>
    )
}

export default StatCards