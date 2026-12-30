
import { useRef } from "react"
import { Dot, Star, Heart } from "lucide-react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { useGSAP } from "@gsap/react"

gsap.registerPlugin(ScrollTrigger, useGSAP)

const MEMORIES = [
    {
        id: 1,
        name: "Haripada Sen",
        image: "https://placehold.co/620x450/orange/white",
        title: "Founding Member",
        live: "1931 — 2012",
        desc: "A respected founding member whose dedication and contributions helped establish our community's Durga Puja tradition."
    },
    {
        id: 2,
        name: "Haripada Sen",
        image: "https://placehold.co/620x450/orange/white",
        title: "Founding Member",
        live: "1931 — 2012",
        desc: "Remembering a remarkable soul whose commitment and guidance remain part of our village's heritage."
    },
    {
        id: 3,
        name: "Haripada Sen",
        image: "https://placehold.co/620x450/orange/white",
        title: "Founding Member",
        live: "1931 — 2012",
        desc: "Their legacy continues to inspire generations and lives on through the traditions they helped build."
    },
]

const LovingMemories = () => {

    const sectionRef = useRef(null)

    useGSAP(() => {

        const cards = gsap.utils.toArray("article", sectionRef.current)

        // 1. Card entrance animation
        gsap.fromTo(
            cards,
            {
                autoAlpha: 0,
                y: 55,
            },
            {
                autoAlpha: 1,
                y: 0,
                duration: 0.9,
                stagger: 0.2,
                ease: "power3.out",
                clearProps: "transform,opacity,visibility",
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top 85%",
                    once: true,
                },
            }
        )

        // 2. Portrait image reveal
        cards.forEach((card) => {

            const image = card.querySelector("img")

            gsap.fromTo(
                image,
                {
                    scale: 1.15,
                    autoAlpha: 0.5,
                },
                {
                    scale: 1,
                    autoAlpha: 1,
                    duration: 1.3,
                    ease: "power2.out",
                    clearProps: "transform,opacity,visibility",
                    scrollTrigger: {
                        trigger: card,
                        start: "top 90%",
                        once: true,
                    },
                }
            )

            // 3. Content stagger reveal
            const content = card.children[1]
            const elements = Array.from(content.children)

            gsap.fromTo(
                elements,
                {
                    y: 18,
                    autoAlpha: 0,
                },
                {
                    y: 0,
                    autoAlpha: 1,
                    duration: 0.65,
                    stagger: 0.12,
                    ease: "power2.out",
                    clearProps: "transform,opacity,visibility",
                    scrollTrigger: {
                        trigger: card,
                        start: "top 85%",
                        once: true,
                    },
                }
            )

        })

    }, { scope: sectionRef })

    return (
        <section ref={sectionRef} className="mt-8">
            <div className="
                grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3
                gap-5 lg:gap-6
            ">
                {MEMORIES.map((memory) => (
                    <article
                        key={memory.id}
                        className="
                            group relative overflow-hidden
                            bg-white border border-[#E8DFD0]
                            rounded-xl
                            transition-all duration-300
                            hover:-translate-y-1
                            hover:shadow-xl hover:shadow-[#5A1220]/10
                        "
                    >
                        {/* Portrait */}
                        <div className="
                            relative overflow-hidden
                            h-56 sm:h-64
                            bg-[#EAE2D5]
                        ">
                            <img
                                src={memory.image}
                                alt={memory.name}
                                loading="lazy"
                                className="
                                    w-full h-full object-cover
                                    transition-transform duration-700
                                    group-hover:scale-105
                                "
                            />

                            <div className="
                                absolute inset-0
                                bg-gradient-to-t
                                from-black/50 via-transparent to-transparent
                            " />

                            {/* Recognition badge */}
                            <div className="
                                absolute top-4 left-4
                                flex items-center gap-2
                                px-3 py-1.5
                                rounded-full
                                bg-[#F4F0E6]/95
                                text-[#5A1220]
                                text-xs font-semibold
                                tracking-wide
                            ">
                                <Star size={13} fill="currentColor" />
                                {memory.title}
                            </div>

                            {/* Lifetime */}
                            <span className="
                                absolute bottom-4 left-4
                                text-white text-sm font-medium
                                tracking-wider
                            ">
                                {memory.live}
                            </span>
                        </div>

                        {/* Content */}
                        <div className="p-5 sm:p-6">
                            <div className="
                                flex items-center justify-between
                                gap-3 mb-3
                            ">
                                <h3 className="
                                    text-xl sm:text-2xl
                                    font-mono font-semibold
                                    text-[#35151A]
                                ">
                                    {memory.name}
                                </h3>

                                <div className="
                                    shrink-0 w-9 h-9
                                    flex items-center justify-center
                                    rounded-full
                                    bg-[#F4F0E6]
                                    text-[#B3261E]
                                ">
                                    <Heart size={17} />
                                </div>
                            </div>

                            <div className="
                                w-12 h-0.5
                                bg-[#D9A441]
                                mb-4
                            " />

                            <p className="
                                text-sm leading-7
                                text-[#77716A]
                            ">
                                {memory.desc}
                            </p>

                            <div className="
                                mt-5 pt-4
                                border-t border-[#EEE8DF]
                                flex items-center gap-2
                                text-xs font-medium
                                uppercase tracking-[0.15em]
                                text-[#8A7467]
                            ">
                                <Star size={13} />
                                Forever remembered
                            </div>
                        </div>
                    </article>
                ))}
            </div>
        </section>
    )
}

export default LovingMemories
