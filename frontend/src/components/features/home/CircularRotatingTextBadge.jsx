import React, { useLayoutEffect, useRef } from "react";
import gsap from "gsap";

const CircularRotatingTextBadge = ({
  text = "42ND DURGA PUJA • 2026 • BAGHUA • ",
  centerNumber = "42",
  duration = 20,
}) => {
  const containerRef = useRef(null);
  const rotatingTextRef = useRef(null);

  const circleRadius = 38;
  const circumference = 2 * Math.PI * circleRadius;

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(rotatingTextRef.current, {
        rotation: 360,
        duration,
        repeat: -1,
        ease: "none",
        svgOrigin: "50 50",
      });
    }, containerRef);

    return () => ctx.revert();
  }, [duration]);

  const ringText = `${text}${text}`;

  return (
    <section className="flex items-center justify-center w-full px-4">
      <div
        ref={containerRef}
        className="
          relative
          flex items-center justify-center
          w-24 h-24
          xs:w-28 xs:h-28
          sm:w-32 sm:h-32
          md:w-36 md:h-36
          lg:w-40 lg:h-40
          xl:w-44 xl:h-44
          aspect-square
          shrink-0
          select-none
        "
        aria-label={`${centerNumber} - ${text.trim()}`}
      >
        {/* Rotating Circular Text */}
        <svg
          viewBox="0 0 100 100"
          className="absolute inset-0 w-full h-full overflow-visible"
          aria-hidden="true"
        >
          <defs>
            <path
              id="circular-text-path"
              d={`
                M 50,50
                m -${circleRadius},0
                a ${circleRadius},${circleRadius} 0 1,1 ${circleRadius * 2},0
                a ${circleRadius},${circleRadius} 0 1,1 -${circleRadius * 2},0
              `}
            />
          </defs>

          <g ref={rotatingTextRef}>
            <text
              fill="currentColor"
              className="font-bold uppercase tracking-wider"
              fontSize="6.4"
            >
              <textPath
                href="#circular-text-path"
                startOffset="0%"
                textLength={circumference - 2}
                lengthAdjust="spacing"
              >
                {ringText}
              </textPath>
            </text>
          </g>
        </svg>

        {/* Stationary Center Badge */}
        <div
          className="
            relative z-10
            flex items-center justify-center
            w-[42%] h-[42%]
            rounded-full
            bg-[#B3261E]
            text-white
            shadow-md
          "
        >
          <span
            className="font-serif italic font-bold leading-none -translate-x-px"
            style={{ fontSize: "clamp(1.1rem, 2.2vw, 1.75rem)" }}
          >
            {centerNumber}
          </span>
        </div>
      </div>
    </section>
  );
};

export default CircularRotatingTextBadge;