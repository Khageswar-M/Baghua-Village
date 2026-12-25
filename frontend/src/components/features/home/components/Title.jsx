
import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";

const renderLetters = (text, className = "") => {
  return Array.from(text).map((char, index) => (
    <span
      key={`${char}-${index}`}
      className="inline-block overflow-hidden align-bottom"
    >
      <span
        className={`title-char inline-block ${className}`}
      >
        {char === " " ? "\u00A0" : char}
      </span>
    </span>
  ));
};

const Title = () => {
  const titleRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const letters = gsap.utils.toArray(".title-char");

      gsap.fromTo(
        letters,
        {
          yPercent: 110,
          opacity: 0,
        },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.035,
          ease: "power4.out",
          delay: 0.15,
        }
      );
    }, titleRef);

    return () => ctx.revert();
  }, []);

  return (
    <h1
      ref={titleRef}
      aria-label="Where Every Year, Home Calls Us Back"
      className="
        text-center
        font-display
        font-semibold
        text-4xl sm:text-5xl md:text-7xl lg:text-9xl
        leading-12 sm:leading-10 md:leading-25 lg:leading-40
        text-foreground
        antialiased
      "
    >
      <span aria-hidden="true" className="block whitespace-nowrap">
        {renderLetters("Where Every Year,")}
      </span>

      <span aria-hidden="true" className="block whitespace-nowrap">
        {renderLetters("Home", "text-primary italic")}
        {renderLetters(" Calls Us Back")}
      </span>
    </h1>
  );
};

export default Title;
