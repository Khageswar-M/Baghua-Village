import { useRef } from "react"
import gsap from "gsap"
import { useGSAP } from "@gsap/react"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import {
    SpotLightTitleDesc,
    SpotLightImage,
    HightLightStrip,
    ArchiveButton
} from "./components"

gsap.registerPlugin(useGSAP, ScrollTrigger)

const DurgaPujaSpotLight = () => {
    const sectionRef = useRef(null)

    useGSAP(() => {
        const items = sectionRef.current?.querySelectorAll(".spotlight-reveal")
        if (!items?.length) return

        const mm = gsap.matchMedia()

        mm.add("(prefers-reduced-motion: no-preference)", () => {
            gsap.fromTo(
                items,
                {
                    y: 36,
                    autoAlpha: 0,
                },
                {
                    y: 0,
                    autoAlpha: 1,
                    duration: 0.75,
                    stagger: 0.14,
                    ease: "power3.out",
                    clearProps: "transform",
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: "top 85%",
                        once: true, // Ensures it plays once and stays visible
                    },
                }
            )
        })

        mm.add("(prefers-reduced-motion: reduce)", () => {
            gsap.set(items, {
                autoAlpha: 1,
                y: 0,
                clearProps: "transform",
            })
        })

        return () => mm.revert()
    }, { scope: sectionRef })

    return (
        <section
            ref={sectionRef}
            className="
            grid grid-cols-1 lg:grid-cols-2 lg:grid-rows-[auto_1fr_auto]
            lg:min-h-128
            bg-white mt-20
            rounded-md shadow
            overflow-hidden
        ">
            <div className="
                spotlight-reveal will-change-[transform,opacity]
                p-5 sm:p-6 md:p-6 lg:col-start-1 lg:row-start-1 lg:p-8 lg:pb-0
            ">
                <SpotLightTitleDesc />
            </div>

            <div className="
                spotlight-reveal will-change-[transform,opacity]
                h-64 sm:h-80 md:h-104 lg:h-full
                p-5 sm:p-6 md:p-6 lg:p-8
                lg:col-start-2 lg:row-start-1 lg:row-span-3
                overflow-hidden
            ">
                <SpotLightImage />
            </div>

            <div className="
                spotlight-reveal will-change-[transform,opacity]
                px-5 sm:px-6 md:px-6 lg:col-start-1 lg:row-start-2 lg:px-8
            ">
                <HightLightStrip />
            </div>

            <div className="
                spotlight-reveal will-change-[transform,opacity]
                px-5 pb-5 sm:px-6 sm:pb-6 md:px-6 md:pb-6
                lg:col-start-1 lg:row-start-3 lg:px-8 lg:pb-8
            ">
                <ArchiveButton />
            </div>
        </section>
    )
}

export default DurgaPujaSpotLight;  