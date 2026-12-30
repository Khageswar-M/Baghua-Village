
import React, { useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger, useGSAP)

const CurrCommitteeTitleAndHeading = () => {

    const headingRef = useRef(null)

    useGSAP(() => {

        const elements = headingRef.current.children
        const eyebrow = elements[0]
        const heading = elements[1].children

        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: headingRef.current,
                start: "top 85%",
                once: true,
            }
        })

        // 1. Section label
        tl.fromTo(
            eyebrow,
            {
                autoAlpha: 0,
                y: 15,
            },
            {
                autoAlpha: 1,
                y: 0,
                duration: 0.6,
                ease: "power2.out",
            }
        )

        // 2. Main heading
        tl.fromTo(
            heading[0],
            {
                autoAlpha: 0,
                y: 25,
            },
            {
                autoAlpha: 1,
                y: 0,
                duration: 0.8,
                ease: "power3.out",
            },
            "-=0.2"
        )

        // 3. Description
        tl.fromTo(
            heading[1],
            {
                autoAlpha: 0,
                y: 15,
            },
            {
                autoAlpha: 1,
                y: 0,
                duration: 0.7,
                ease: "power2.out",
            },
            "-=0.35"
        )

    }, { scope: headingRef })

    return (
        <div ref={headingRef} className="flex flex-col gap-0">
            <p 
                className="
                    text-[10px] sm:text-md md:text-lg
                    font-semibold
                    text-primary
                    flex flex-row items-center
                    gap-2
                "
            >
                <span>2026 STEWARDSHIP</span>
            </p>

            <p className="
                font-display
                text-xl sm:text-4xl
                flex flex-col lg:flex-row items-start lg:items-center lg:justify-between
            ">
                <span>
                    Those Who <em>Carry</em> It Forward
                </span>
                <span className='text-[12px] sm:text-lg lg:text-lg font-body'>
                    Elected committee members coordinated the 42nd Durga Puja
                </span>
            </p>
        </div>
    )
}

export default CurrCommitteeTitleAndHeading
