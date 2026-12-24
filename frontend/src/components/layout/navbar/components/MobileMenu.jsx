import { useEffect, useRef, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { Menu, X, ChevronDown } from "lucide-react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

import { navigationItems } from "../data/navigation";

gsap.registerPlugin(useGSAP);

const parentLabels = navigationItems
  .filter((item) => item.children?.length)
  .map((item) => item.label);

const MobileMenu = ({ appVersion }) => {
  const { pathname } = useLocation();

  const [isOpen, setIsOpen] = useState(false);
  const [expandedMenus, setExpandedMenus] = useState(parentLabels);
  const [lastPath, setLastPath] = useState(pathname);

  const buttonRef = useRef(null);
  const drawerRef = useRef(null);
  const timelineRef = useRef(null);

  // Close the drawer when the route changes
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setIsOpen(false);
  }

  const isPathActive = (path) =>
    pathname === path || pathname.startsWith(`${path}/`);

  // Lock background scroll and handle Escape
  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        buttonRef.current?.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  // Build the drawer animation once
  useGSAP(
    () => {
      const drawer = drawerRef.current;
      if (!drawer) return;

      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      // autoAlpha sets visibility: hidden, so a closed drawer can't be clicked
      gsap.set(drawer, { autoAlpha: 0, y: reduced ? 0 : -12 });

      timelineRef.current = gsap
        .timeline({ paused: true })
        .to(drawer, {
          autoAlpha: 1,
          y: 0,
          duration: reduced ? 0 : 0.3,
          ease: "power3.out",
        })
        .from(
          drawer.querySelectorAll("[data-mobile-item]"),
          {
            y: reduced ? 0 : 8,
            autoAlpha: 0,
            duration: reduced ? 0 : 0.25,
            stagger: reduced ? 0 : 0.045,
            ease: "power2.out",
          },
          reduced ? 0 : "-=0.12"
        )
        .from(
          drawer.querySelector("[data-mobile-footer]"),
          {
            y: reduced ? 0 : 6,
            autoAlpha: 0,
            duration: reduced ? 0 : 0.2,
            ease: "power2.out",
          },
          reduced ? 0 : "-=0.08"
        );
    },
    { scope: drawerRef }
  );

  // Play or reverse the animation
  useEffect(() => {
    const drawer = drawerRef.current;

    if (isOpen && drawer) {
      const top = drawer.offsetParent?.getBoundingClientRect().bottom ?? 64;
      drawer.style.setProperty("--header-bottom", `${top}px`);
      timelineRef.current?.play();
    } else {
      timelineRef.current?.reverse();
    }
  }, [isOpen]);

  const toggleMenu = (label) => {
    setExpandedMenus((current) =>
      current.includes(label)
        ? current.filter((item) => item !== label)
        : [...current, label]
    );
  };

  const closeDrawer = () => setIsOpen(false);

  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        aria-label={isOpen ? "Close navigation" : "Open navigation"}
        aria-expanded={isOpen}
        aria-controls="mobile-navigation-drawer"
        onClick={() => setIsOpen((current) => !current)}
        className="inline-flex items-center justify-center rounded-md p-2 text-stone-800 transition-colors hover:bg-stone-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600 md:hidden"
      >
        {isOpen ? (
          <X className="h-5 w-5" aria-hidden="true" />
        ) : (
          <Menu className="h-5 w-5" aria-hidden="true" />
        )}
      </button>

      <div
        ref={drawerRef}
        id="mobile-navigation-drawer"
        inert={!isOpen}
        className="invisible absolute left-0 top-full z-50 w-full border-t border-stone-200 bg-white shadow-xl md:hidden"
      >
        <div className="flex max-h-[calc(100dvh-var(--header-bottom,64px))] flex-col">
          <nav
            aria-label="Mobile navigation"
            className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 py-3"
          >
            <ul className="space-y-1">
              {navigationItems.map((item) => {
                if (item.children?.length) {
                  const active = item.children.some((child) =>
                    isPathActive(child.path)
                  );
                  const expanded = expandedMenus.includes(item.label);
                  const submenuId = `mobile-submenu-${item.label
                    .toLowerCase()
                    .replace(/\s+/g, "-")}`;

                  return (
                    <li key={item.label} data-mobile-item>
                      <button
                        type="button"
                        aria-expanded={isOpen && expanded}
                        aria-controls={submenuId}
                        onClick={() => toggleMenu(item.label)}
                        className={`flex w-full items-center justify-between rounded-lg px-4 py-3 text-sm font-medium transition-colors ${
                          active
                            ? "bg-stone-100 text-ink-black"
                            : "text-stone-700 hover:bg-stone-50"
                        }`}
                      >
                        {item.label}
                        <ChevronDown
                          aria-hidden="true"
                          className={`h-4 w-4 transition-transform duration-200 motion-reduce:transition-none ${
                            expanded ? "rotate-180" : ""
                          }`}
                        />
                      </button>

                      <div
                        id={submenuId}
                        inert={!expanded}
                        className={`grid transition-[grid-template-rows] duration-200 motion-reduce:transition-none ${
                          expanded ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                        }`}
                      >
                        <ul className="overflow-hidden">
                          {item.children.map((child) => (
                            <li key={child.path}>
                              <NavLink
                                to={child.path}
                                onClick={closeDrawer}
                                className={({ isActive }) =>
                                  `ml-4 flex items-center gap-3 rounded-md px-4 py-2.5 text-sm transition-colors ${
                                    isActive
                                      ? "font-semibold text-ink-black"
                                      : "text-stone-600 hover:text-ink-black"
                                  }`
                                }
                              >
                                <span
                                  aria-hidden="true"
                                  className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                                    isPathActive(child.path)
                                      ? "bg-ink-black"
                                      : "bg-stone-300"
                                  }`}
                                />
                                {child.label}
                              </NavLink>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </li>
                  );
                }

                return (
                  <li key={item.label} data-mobile-item>
                    <NavLink
                      to={item.path}
                      end={item.path === "/"}
                      onClick={closeDrawer}
                      className={({ isActive }) =>
                        `block rounded-lg px-4 py-3 text-sm font-medium transition-colors ${
                          isActive
                            ? "bg-stone-100 text-ink-black"
                            : "text-stone-700 hover:bg-stone-50"
                        }`
                      }
                    >
                      {item.label}
                    </NavLink>
                  </li>
                );
              })}
            </ul>
          </nav>

          <footer
            data-mobile-footer
            className="border-t border-stone-200 bg-stone-50 px-4 py-4 text-center"
          >
            <p className="text-xs text-stone-600">
              V {appVersion || "Unavailable"}
            </p>
          </footer>
        </div>
      </div>
    </>
  );
};

export default MobileMenu;