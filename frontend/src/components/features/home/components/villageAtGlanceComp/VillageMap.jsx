import React, { useRef } from 'react'
import { MapPin, ExternalLink } from 'lucide-react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(useGSAP, ScrollTrigger)

const MAP_COORDINATES = {
    lat: 23.034,
    lng: 93.234,
}

const VillageMap = () => {
    const containerRef = useRef(null)

    const googleMapsUrl = `https://www.google.com/maps?q=${MAP_COORDINATES.lat},${MAP_COORDINATES.lng}`

    useGSAP(() => {
        const tl = gsap.timeline({
            defaults: {
                clearProps: 'transform,opacity',
                force3D: true,
            },
            scrollTrigger: {
                trigger: containerRef.current,
                start: 'top 90%',
                once: true,
                // markers: true, // uncomment if still invisible to check scroller
            },
        })

        tl.fromTo(
            '.map-header',
            { y: 25, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.7, stagger: 0.12, ease: 'power3.out' }
        )
            .fromTo(
                '.map-content',
                { y: 35, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.9, ease: 'power3.out' },
                '-=0.45'
            )
            .fromTo(
                '.map-label',
                { y: 15, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.6, ease: 'power2.out' },
                '-=0.45'
            )
    }, { scope: containerRef })

    return (
        <div
            ref={containerRef}
            className='
                bg-white p-4 sm:p-5 md:p-6
                rounded-md shadow-sm mt-5
            '
        >
            {/* HEADER */}
            <div className='
                flex flex-col sm:flex-row
                sm:items-center justify-between
                gap-3 mb-5
            '>
                <div className='flex flex-col gap-1'>
                    <span className='
                        map-header
                        text-xl sm:text-2xl
                        font-display font-semibold
                    '>
                        Village Map & Mandir Pin
                    </span>

                    <span className='
                        map-header
                        text-xs sm:text-sm text-gray-500
                    '>
                        Explore our village and its landmarks
                    </span>
                </div>

                <div className='
                    map-header
                    flex items-center justify-between sm:justify-end gap-3
                '>
                    <span className='
                        text-xs sm:text-sm
                        font-mono text-gray-500
                    '>
                        {MAP_COORDINATES.lat}° N, {MAP_COORDINATES.lng}° E
                    </span>

                    <a
                        href={googleMapsUrl}
                        target='_blank'
                        rel='noopener noreferrer'
                        className='
                            flex items-center gap-2
                            text-primary text-sm font-semibold
                            hover:underline whitespace-nowrap
                        '
                    >
                        Directions
                        <ExternalLink size={15} />
                    </a>
                </div>
            </div>

            {/* MAP */}
            <div className='
                map-content
                relative w-full
                h-70 sm:h-87.5 lg:h-107.5
                rounded-md overflow-hidden
                bg-gray-100
            '>
                <iframe
                    title='Baghua Village Map'
                    src={`https://maps.google.com/maps?q=${MAP_COORDINATES.lat},${MAP_COORDINATES.lng}&z=15&output=embed`}
                    width='100%'
                    height='100%'
                    style={{ border: 0 }}
                    loading='lazy'
                    referrerPolicy='no-referrer-when-downgrade'
                    allowFullScreen
                />

                {/* LOCATION LABEL */}
                <div className='
                    map-label
                    absolute bottom-4 left-4
                    bg-white/95 backdrop-blur-sm
                    shadow-md rounded-md
                    px-3 py-2
                    flex items-center gap-3
                    pointer-events-none
                '>
                    <div className='
                        bg-primary/10 text-primary
                        p-2 rounded-full
                    '>
                        <MapPin size={20} />
                    </div>

                    <div className='flex flex-col'>
                        <span className='text-sm font-semibold'>
                            Baghua Village
                        </span>

                        <span className='text-xs text-gray-500'>
                            Village Location
                        </span>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default VillageMap