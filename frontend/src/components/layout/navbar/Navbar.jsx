import { lazy, Suspense, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { BaghuaLogo, BaghuaSign } from "../logo";
import { TabAndDesktopNav, NavButtons } from "./components";
const MobileMenu = lazy(() => import("./components/MobileMenu"));

gsap.registerPlugin(useGSAP, ScrollTrigger);

const Navbar = () => {
  const headerRef = useRef(null);

  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 767px)");

    const handleChange = (event) => {
      setIsMobile(event.matches);
    };

    handleChange(mediaQuery);

    mediaQuery.addEventListener("change", handleChange);

    return () => {
      mediaQuery.removeEventListener("change", handleChange);
    };
  }, []);

  useGSAP(
    () => {
      const header = headerRef.current;
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // Entrance. clearProps stops leftover transforms from breaking the popups
        gsap.from("[data-nav]", {
          y: -10,
          autoAlpha: 0,
          duration: 0.6,
          stagger: 0.1,
          ease: "power3.out",
          clearProps: "transform,opacity,visibility",
        });

        let hidden = false;
        const setHidden = (value) => {
          if (value === hidden) return;
          hidden = value;
          gsap.to(header, {
            yPercent: value ? -100 : 0,
            duration: 0.35,
            ease: "power2.out",
            overwrite: true,
            onComplete: () => {
              if (!value) gsap.set(header, { clearProps: "transform" });
            },
          });
        };

        ScrollTrigger.create({
          start: 0,
          end: "max",
          onUpdate: (self) => {
            const menuOpen = header.querySelector('[aria-expanded="true"]');
            setHidden(self.direction === 1 && self.scroll() > 80 && !menuOpen);
          },
        });

        // Keyboard users must always see what they are focusing
        const show = () => setHidden(false);
        header.addEventListener("focusin", show);
        return () => header.removeEventListener("focusin", show);
      });

      // Deeper shadow after scrolling (no motion, so it runs for everyone)
      ScrollTrigger.create({
        start: 8,
        end: "max",
        toggleClass: { targets: header, className: "shadow-lg" },
      });
    },
    { scope: headerRef }
  );

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-40 relative flex w-full items-center justify-between bg-on-primary px-4 py-3 shadow-sm transition-shadow"
    >
      <div data-nav className="flex items-center gap-2">
        {isMobile && (
          <Suspense fallback={<div className="h-9 w-9 md:hidden" />}>
            <MobileMenu appVersion={import.meta.env.VITE_APP_VERSION} />
          </Suspense>
        )}
        <BaghuaSign spotlight={false} className="w-10 md:w-12 xl:w-14" />
        <BaghuaLogo className="hidden text-xl font-bold md:block xl:text-2xl" />
      </div>

      <div data-nav>
        <TabAndDesktopNav />
      </div>

      <div >
        <NavButtons />
      </div>
    </header>
  );
};

export default Navbar;