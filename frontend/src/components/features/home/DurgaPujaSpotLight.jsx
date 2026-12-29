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
        const items = gsap.utils.toArray(".spotlight-reveal")
        const mm = gsap.matchMedia()

        mm.add("(prefers-reduced-motion: no-preference)", () => {
            gsap.set(items, {
                y: 28,
                autoAlpha: 0,
                force3D: true,
            })

            ScrollTrigger.create({
                trigger: sectionRef.current,
                start: "top 84%",
                onEnter: () => {
                    gsap.to(items, {
                        y: 0,
                        autoAlpha: 1,
                        duration: 0.75,
                        stagger: 0.14,
                        ease: "power3.out",
                        clearProps: "transform,opacity,visibility,willChange",
                    })
                },
            })
        })

        mm.add("(prefers-reduced-motion: reduce)", () => {
            gsap.set(items, {
                clearProps: "all",
                opacity: 1,
            })
        })

        return () => mm.revert()
    }, { scope: sectionRef })

    return (
        <section
            ref={sectionRef}
            className="
            grid grid-cols-1 lg:grid-cols-2
            lg:min-h-128
            bg-white mt-20
            rounded-md shadow
            overflow-hidden
        ">
            <div
                className="
                    flex flex-col
                    p-5 sm:p-6 lg:p-8
                "
            >
                <div className="spotlight-reveal will-change-[transform,opacity]">
                    <SpotLightTitleDesc />
                </div>
                <div className="spotlight-reveal will-change-[transform,opacity]">
                    <HightLightStrip />
                </div>
                <div className="spotlight-reveal will-change-[transform,opacity]">
                    <ArchiveButton />
                </div>
            </div>

            <div className="
                spotlight-reveal will-change-[transform,opacity]
                h-64 sm:h-80 md:h-104 lg:h-full
                overflow-hidden
            ">
                <SpotLightImage />
            </div>
        </section>
    )
}

export default DurgaPujaSpotLight