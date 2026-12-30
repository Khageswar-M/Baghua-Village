
import React, { useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger, useGSAP)

const DATA = [
    {
        id: 1,
        role: 'Treasurer',
        name: 'John Doe',
        image: 'https://placehold.co/100x100/orange/white',
        desc: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Velit, error?'
    },
    {
        id: 2,
        role: 'Cultural Head',
        name: 'John Doe',
        image: 'https://placehold.co/100x100/orange/white',
        desc: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Velit, error?'
    },
    {
        id: 3,
        role: 'Pandal & Craft Head',
        name: 'John Doe',
        image: 'https://placehold.co/100x100/orange/white',
        desc: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Velit, error?'
    },
    {
        id: 4,
        role: 'Bhog Coordinator',
        name: 'John Doe',
        image: 'https://placehold.co/100x100/orange/white',
        desc: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Velit, error?'
    },
]

const OtherCommitteeRoles = () => {

    const sectionRef = useRef(null)

    useGSAP(() => {
        const cards = gsap.utils.toArray(
            '.other-committee-card',
            sectionRef.current
        )

        const cardTimeline = gsap.timeline({
            scrollTrigger: {
                trigger: sectionRef.current,
                start: 'top 90%',
                once: true,
            }
        })

        cards.forEach((card, index) => {
            const image = card.querySelector('img')
            const profile = card.children[0]
            const details = profile.children[1]
            const description = card.children[1]

            // Card entrance
            cardTimeline.fromTo(
                card,
                {
                    autoAlpha: 0,
                    y: 25,
                },
                {
                    autoAlpha: 1,
                    y: 0,
                    duration: 0.5,
                    ease: 'power3.out',
                    clearProps: 'transform,opacity,visibility',
                },
                index * 0.12
            )

            // Image reveal
            cardTimeline.fromTo(
                image,
                {
                    scale: 0.8,
                    autoAlpha: 0,
                },
                {
                    scale: 1,
                    autoAlpha: 1,
                    duration: 0.45,
                    ease: 'power2.out',
                    clearProps: 'transform,opacity,visibility',
                },
                index * 0.12
            )

            // Profile details and description
            cardTimeline.fromTo(
                [details, description],
                {
                    y: 10,
                    autoAlpha: 0,
                },
                {
                    y: 0,
                    autoAlpha: 1,
                    duration: 0.4,
                    stagger: 0.08,
                    ease: 'power2.out',
                    clearProps: 'transform,opacity,visibility',
                },
                index * 0.12 + 0.05
            )
        })

    }, { scope: sectionRef })

    return (
        <div
            ref={sectionRef}
            className="
                grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4
                gap-4 lg:gap-5 mt-5
            "
        >
            {
                DATA.map((data) => (

                    <div
                        key={data.id}
                        className="
                            other-committee-card
                            flex flex-col
                            gap-3
                            p-4 sm:p-5
                            bg-white rounded-md shadow
                        "
                    >
                        {/* Profile: Image + Role + Name */}
                        <div className="
                            flex flex-row items-center
                            gap-3
                            min-w-0
                        ">
                            {/* Image */}
                            <div className="
                                w-11 h-11 sm:w-14 sm:h-14
                                shrink-0
                                rounded-full overflow-hidden
                            ">
                                <img
                                    src={data.image}
                                    loading="lazy"
                                    alt={data.name}
                                    className="
                                        w-full h-full
                                        object-cover
                                    "
                                />
                            </div>

                            {/* Role and Name */}
                            <div className="
                                flex flex-col
                                items-start
                                min-w-0
                                gap-1
                            ">
                                <span className="
                                    text-xs sm:text-sm
                                    text-primary font-semibold
                                ">
                                    {data.role}
                                </span>

                                <span className="
                                    text-base sm:text-lg
                                    font-semibold leading-tight
                                ">
                                    {data.name}
                                </span>
                            </div>
                        </div>

                        {/* Description */}
                        <p className="
                            text-xs sm:text-sm
                            leading-6 text-gray-600
                        ">
                            {data.desc}
                        </p>
                    </div>

                ))
            }
        </div>
    )
}

export default OtherCommitteeRoles
