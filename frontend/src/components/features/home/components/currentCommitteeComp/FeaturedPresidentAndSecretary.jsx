
import { useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger, useGSAP)

const DATA = [
  {
    id: 1,
    role: 'President',
    name: 'John Doe',
    image: 'https://placehold.co/300x350/orange/white',
    desc: "Lorem, ipsum dolor sit amet consectetur adipisicing elit. Laboriosam, quibusdam."
  },
  {
    id: 2,
    role: 'Secretary',
    name: 'John Doe',
    image: 'https://placehold.co/300x350/orange/white',
    desc: "Lorem, ipsum dolor sit amet consectetur adipisicing elit. Laboriosam, quibusdam."
  },
]

const FeaturedPresidentAndSecretary = () => {

  const sectionRef = useRef(null)

  useGSAP(() => {

    const cards = gsap.utils.toArray('.committee-card', sectionRef.current)

    // 1. Card entrance with stagger
    gsap.fromTo(
      cards,
      {
        autoAlpha: 0,
        y: 40,
      },
      {
        autoAlpha: 1,
        y: 0,
        duration: 0.9,
        stagger: 0.2,
        ease: 'power3.out',
        clearProps: 'transform,opacity,visibility',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 85%',
          once: true,
        },
      }
    )

    // 2. Portrait reveal
    cards.forEach((card) => {

      const image = card.querySelector('img')

      gsap.fromTo(
        image,
        {
          scale: 1.12,
          autoAlpha: 0.6,
        },
        {
          scale: 1,
          autoAlpha: 1,
          duration: 1.2,
          ease: 'power2.out',
          clearProps: 'transform,opacity,visibility',
          scrollTrigger: {
            trigger: card,
            start: 'top 85%',
            once: true,
          },
        }
      )

      // 3. Profile content reveal
      const content = card.children[1]
      const elements = Array.from(content.children)

      gsap.fromTo(
        elements,
        {
          autoAlpha: 0,
          y: 18,
        },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.65,
          stagger: 0.12,
          ease: 'power2.out',
          clearProps: 'transform,opacity,visibility',
          scrollTrigger: {
            trigger: card,
            start: 'top 85%',
            once: true,
          },
        }
      )

    })

  }, { scope: sectionRef })

  return (

    <div
      ref={sectionRef}
      className="
        grid grid-cols-1 md:grid-cols-2
        gap-4 lg:gap-5 mt-5
      "
    >
      {
        DATA.map((data) => (
          <div
            key={data.id}
            className="
              committee-card
              flex flex-col lg:flex-row
              items-start lg:items-center
              gap-4 lg:gap-5
              p-4 lg:p-5
              bg-white rounded-md
            "
          >
            {/* Image */}
            <div className="
              w-full lg:w-36 xl:w-40
              shrink-0
              aspect-[6/5] lg:aspect-[4/5]
              overflow-hidden rounded-md
            ">
              <img
                src={data.image}
                loading="lazy"
                alt={data.name}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Details */}
            <div className="
              flex flex-col items-start
              min-w-0 gap-2
            ">
              <span className="
                shrink-0 bg-primary/30
                px-3 py-1 rounded-full
                text-sm text-primary font-semibold
              ">
                {data.role}
              </span>

              <span className="
                text-xl font-bold font-mono leading-tight
              ">
                {data.name}
              </span>

              <p className="
                text-sm sm:text-base
                leading-6 text-gray-600
              ">
                {data.desc}
              </p>
            </div>
          </div>
        ))
      }
    </div>

  )
}

export default FeaturedPresidentAndSecretary
