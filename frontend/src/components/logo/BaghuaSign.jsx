import { useRef } from "react"
import gsap from "gsap"

const BaghuaSign = ({
    src = "/image/ILoveBaghua.webp",
    alt = "Baghua village retro reflective sign board",
    className = "w-80 md:w-96"
}) => {

    const containerRef = useRef(null);
    const lightRef = useRef(null);
    const imgRef = useRef(null);

    // Store GSAP quickTo functions from smooth 60fps cursor tracking
    const xTo = useRef(null);
    const yTo = useRef(null);

    const handleMouseEnter = () => {

        // Initialize quickTo on first hover
        if (!xTo.current && lightRef.current) {
            xTo.current = gsap.quickTo(lightRef.current, "x", {
                duration: 0.25,
                ease: "power3.out"
            });

            yTo.current = gsap.quickTo(lightRef.current, "y", {
                duration: 0.25,
                ease: "power3.out"
            });
        }

        // Fade in the moving light beam
        gsap.to(lightRef.current, {
            opacity: 1,
            duration: 0.35,
            ease: "power2.out"
        });

        // Boost brightness/contrast + add outer glow to mimic retro-reflection
        gsap.to(imgRef.current, {
            filter:
                "brightness(1.22) contrast(1.08) drop-shadow(0 0 18px rgba(255, 255, 255, 0.45))",
            scale: 1.02,
            duration: 0.35,
            ease: "power2.out"
        })
    };

    const handleMouseMove = () => {
        if(!containerRef.current || !xTo.current || !yTo.current) return;

        const rect = containerRef.current.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        // Move spot light center to the cursor
        xTo.current(x);
        yTo.current(y);
    };

    const handleMouseLeave = () => {
        // Fade out light and return sign to normal state
        gsap.to(lightRef.current, {
            opacity: 0,
            duration: 0.4,
            ease: "power2.out"
        });

        gsap.to(imgRef.current, {
            filter: "brightness(1) contrast(1) drop-shadow(0 0 0px rgba(255, 255, 255, 0))",
            scale: 1,
            duration: 0.4,
            ease: "power2.out"
        });
    };

  return (
    <div
        ref={containerRef}
        onMouseEnter={handleMouseEnter}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className={`relative inline-block cursor-pointer select-none overflow-hidden rounded-xl ${className}`}
    >

        {/* Sign Board Image */}
        <img 
            ref={imgRef}
            src={src}
            alt={alt}
            className="relative z-10 block h-auto w-full will-change-transform"
            draggable={false}
        />

        {/* Retro-Reflection Cursor Spotlight Overlay */}
        <div
            ref={lightRef}
            aria-hidden="true"
            className="pointers-event-none absolute left-0 top-0 z-20 h-44 w-44 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-0 mix-blend-screen"
            style={{
                background: "radial-gradient(circle, rgba(255,255,255,0.65) 0%, rgba(255,255,255,0.22) 35%, rgba(255,255,255,0) 70%)",
            }}
        />
        
    </div>
  ) 
}

export default BaghuaSign