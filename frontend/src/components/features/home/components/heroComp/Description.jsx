import { useEffect, useRef } from "react";
import gsap from "gsap";

const DESCRIPTION_TEXT =
  "A living heritage archive of BAGHUA Village — chronicling forty-two autumns of clay, Odia rhythms, ancestral devotion, and the families who keep the courtyard lights glowing.";

const Description = ({ play = true }) => {
  const containerRef = useRef(null);
  const hasAnimatedRef = useRef(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || !play || hasAnimatedRef.current) return;

    let cancelled = false;
    let ctx = null;

    const splitAndAnimate = () => {
      if (cancelled || !containerRef.current) return;

      const target = containerRef.current;
      ctx?.revert();

      // 1. Reset to raw text so line breaks recalculate accurately
      target.textContent = DESCRIPTION_TEXT;

      const textNode = target.firstChild;
      if (!textNode || textNode.nodeType !== Node.TEXT_NODE) return;

      const words = (textNode.textContent ?? "").split(/\s+/).filter(Boolean);

      // 2. Wrap each word in a temporary span to detect line boxes
      const fragment = document.createDocumentFragment();
      const wordSpans = [];

      words.forEach((word, idx) => {
        const span = document.createElement("span");
        span.textContent = word;
        span.style.display = "inline-block";
        fragment.appendChild(span);

        wordSpans.push(span);
        if (idx < words.length - 1) {
          fragment.appendChild(document.createTextNode(" "));
        }
      });

      target.textContent = "";
      target.appendChild(fragment);

      // 3. Group spans by visual top coordinate (each line)
      const lines = [];
      let currentLine = [];
      let currentTop = null;

      wordSpans.forEach((span) => {
        const top = Math.round(span.getBoundingClientRect().top);
        if (currentTop === null || Math.abs(top - currentTop) <= 4) {
          currentTop = top;
          currentLine.push(span);
        } else {
          lines.push(currentLine);
          currentLine = [span];
          currentTop = top;
        }
      });
      if (currentLine.length) lines.push(currentLine);

      // 4. Rebuild with masked line wrappers + inner animated elements
      const lineInnerEls = [];
      const lineFragment = document.createDocumentFragment();

      lines.forEach((lineWords, lineIdx) => {
        const mask = document.createElement("span");
        mask.className = "block overflow-hidden";

        const inner = document.createElement("span");
        inner.className = "block will-change-transform opacity-0";
        inner.textContent = lineWords.map((s) => s.textContent).join(" ");

        if (lineIdx < lines.length - 1) {
          inner.textContent += " ";
        }

        mask.appendChild(inner);
        lineFragment.appendChild(mask);
        lineInnerEls.push(inner);
      });

      target.textContent = "";
      target.appendChild(lineFragment);

      // Reveal container right as the first line begins animating
      target.classList.remove("opacity-0");
      hasAnimatedRef.current = true;

      // 5. Animate each line from bottom to top
      ctx = gsap.context(() => {
        gsap.fromTo(
          lineInnerEls,
          { yPercent: 110, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.85,
            ease: "power3.out",
            stagger: 0.12,
            clearProps: "transform",
          }
        );
      }, target);
    };

    const run = () => {
      if (document.fonts?.ready) {
        document.fonts.ready.then(splitAndAnimate);
      } else {
        splitAndAnimate();
      }
    };

    const rafId = requestAnimationFrame(run);

    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
      ctx?.revert();
    };
  }, [play]);

  return (
    <p
      ref={containerRef}
      aria-label={DESCRIPTION_TEXT}
      className="
        opacity-0
        w-full
        text-center
        text-sm sm:text-base md:text-lg lg:text-xl
        leading-relaxed
        px-0 md:px-5 lg:px-20
        font-normal
      "
    >
      {DESCRIPTION_TEXT}
    </p>
  );
};

export default Description;