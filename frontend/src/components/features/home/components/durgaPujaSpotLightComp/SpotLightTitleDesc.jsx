
import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(useGSAP, ScrollTrigger)

const SpotLightTitleDesc = () => {

    const contentRef = useRef(null)

    useGSAP(() => {

        const mm = gsap.matchMedia()

        mm.add(
            "(prefers-reduced-motion: no-preference)",
            () => {

                const targets = gsap.utils.toArray(
                    '.spotlight-eyebrow, .spotlight-heading, .spotlight-description',
                    contentRef.current
                )

                gsap.fromTo(
                    targets,
                    {
                        y: 25,
                        autoAlpha: 0,
                    },
                    {
                        y: 0,
                        autoAlpha: 1,
                        duration: 0.7,
                        stagger: 0.2,
                        ease: 'power3.out',
                        scrollTrigger: {
                            trigger: contentRef.current,
                            start: 'top 80%',
                            toggleActions: 'play none none reverse',
                        },
                    }
                )

            }
        )

        return () => mm.revert()

    }, { scope: contentRef })

    return (
        <div
            ref={contentRef}
            className="flex flex-col"
        >
            <span className="
                spotlight-eyebrow
                text-[10px] sm:text-sm md:text-base
                font-semibold text-primary
            ">
                HERITAGE SPOTLIGHT
            </span>

            <p className="
                spotlight-heading
                text-xl sm:text-3xl md:text-4xl
                font-display
            ">
                <span className="text-primary">
                    <em>Our</em>
                </span>{' '}
                <span>Durga Puja</span>
            </p>

            <p className="
                spotlight-description
                text-sm sm:text-base lg:text-lg
                text-left leading-relaxed
            ">
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
                Suscipit saepe nam et alias eius numquam consequatur,
                aperiam natus debitis repellendus amet est?
            </p>
        </div>
    )
}

export default SpotLightTitleDesc
