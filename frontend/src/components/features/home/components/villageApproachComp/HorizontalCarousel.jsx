import React, { useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger, useGSAP)

const CAROUSEL_DATA = [
    {
        id: 1,
        image: "https://placehold.co/600x400/orange/white",
        title: "Location & Landscape",
        desc: "Six wards nestled beside golden rice terraces and ancient banyan groves"
    },
    {
        id: 2,
        image: "https://placehold.co/600x400/green/white",
        title: "Culture & Traditions",
        desc: "From hand-sculpted ekchala idols to evening dhunuchi dances passed down."
    },
    {
        id: 3,
        image: "https://placehold.co/600x400/pink/white",
        title: "Community Spirit",
        desc: "Every family contributes time, harvest or craft so no villager celebrates alone."
    },
]

const HorizontalCarousel = () => {
    const containerRef = useRef(null)

    useGSAP(() => {
        const container = containerRef.current
        if (!container) return

        const cards = gsap.utils.toArray('.carousel-card', container)
        const listeners = []

        // 1. Viewport entrance (runs once, clears transform so hover stays buttery)
        gsap.fromTo(
            cards,
            {
                y: 36,
                opacity: 0,
            },
            {
                y: 0,
                opacity: 1,
                duration: 0.95,
                stagger: 0.14,
                ease: 'power3.out',
                clearProps: 'transform',
                scrollTrigger: {
                    trigger: container,
                    start: 'top 84%',
                    once: true,
                },
            }
        )

        // 2. Per-card hover timelines (inner layers only)
        cards.forEach((card) => {
            const img = card.querySelector('.card-image')
            const initialContent = card.querySelector('.card-initial-content')
            const overlay = card.querySelector('.card-overlay')
            const hoverContent = card.querySelector('.card-hover-content')
            const hoverTitle = card.querySelector('.card-hover-title')
            const hoverDesc = card.querySelector('.card-hover-desc')

            gsap.set(overlay, { opacity: 0 })
            gsap.set(hoverContent, { opacity: 0 })
            gsap.set([hoverTitle, hoverDesc], { y: 18, opacity: 0 })

            const tl = gsap.timeline({
                paused: true,
                defaults: { ease: 'power2.inOut' }
            })

            tl.to(img, {
                height: '100%',
                scale: 1.08,
                duration: 1.1,
                ease: 'power3.inOut'
            }, 0)
            .to(initialContent, {
                opacity: 0,
                y: 22,
                duration: 0.6,
                ease: 'power2.out'
            }, 0)
            .to(overlay, {
                opacity: 1,
                duration: 0.9,
                ease: 'power2.out'
            }, 0.15)
            .to(hoverContent, {
                opacity: 1,
                duration: 0.2
            }, 0.25)
            .to([hoverTitle, hoverDesc], {
                y: 0,
                opacity: 1,
                duration: 0.75,
                stagger: 0.1,
                ease: 'power3.out'
            }, 0.28)

            const onEnter = () => tl.timeScale(1).play()
            const onLeave = () => tl.timeScale(1.25).reverse()

            card.addEventListener('mouseenter', onEnter)
            card.addEventListener('mouseleave', onLeave)
            listeners.push({ card, onEnter, onLeave })
        })

        return () => {
            listeners.forEach(({ card, onEnter, onLeave }) => {
                card.removeEventListener('mouseenter', onEnter)
                card.removeEventListener('mouseleave', onLeave)
            })
        }
    }, { scope: containerRef })

    return (
        <div
            ref={containerRef}
            className="flex flex-col sm:flex-row items-center justify-between gap-5 mt-10 w-full"
        >
            {CAROUSEL_DATA.map((data) => (
                <div
                    key={data.id}
                    className="
                        carousel-card
                        relative
                        w-full sm:flex-1 max-w-sm
                        h-80 sm:h-96
                        rounded-lg overflow-hidden
                        shadow-lg cursor-pointer
                        bg-white
                        opacity-0
                    "
                >
                    {/* Image */}
                    <img
                        src={data.image}
                        alt={data.title}
                        className="
                            card-image
                            absolute inset-0
                            w-full h-1/2
                            object-cover
                            will-change-transform
                        "
                    />

                    {/* Initial White Content Section */}
                    <div
                        className="
                            card-initial-content
                            absolute bottom-0 inset-x-0
                            h-1/2
                            bg-white
                            p-5
                            flex flex-col justify-center
                        "
                    >
                        <h3 className="font-bold font-display text-lg sm:text-xl text-black mb-2">
                            {data.title}
                        </h3>

                        <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
                            {data.desc}
                        </p>
                    </div>

                    {/* Hover Gradient Overlay */}
                    <div
                        className="
                            card-overlay
                            absolute inset-0
                            bg-linear-to-t
                            from-black/90 via-black/30 to-transparent
                            pointer-events-none
                        "
                    />

                    {/* Hover Content */}
                    <div
                        className="
                            card-hover-content
                            absolute inset-x-0 bottom-0
                            p-5 sm:p-6
                            text-white
                            pointer-events-none
                        "
                    >
                        <h3 className="card-hover-title font-bold font-display text-lg sm:text-xl mb-2">
                            {data.title}
                        </h3>

                        <p className="card-hover-desc text-justify text-sm sm:text-base text-white/80 leading-relaxed">
                            {data.desc}
                        </p>
                    </div>
                </div>
            ))}
        </div>
    )
}

export default HorizontalCarousel;