
import React, { useCallback, useEffect, useRef, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { navigationItems } from "../data/navigation";
import NavDropdown from "./NavDropdown";

const linkClass = ({ isActive }) =>
  [
    "rounded-md px-2 py-2 text-sm font-medium transition-colors lg:px-3 lg:text-base",
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600",
    isActive
      ? "text-ink-black"
      : "text-stone-700 hover:text-ink-black",
  ].join(" ");

const TabAndDesktopNav = () => {
  const [openDropdown, setOpenDropdown] = useState(null);
  const navRef = useRef(null);
  const { pathname } = useLocation();

  const close = useCallback(() => {
    setOpenDropdown(null);
  }, []);

  useEffect(() => {
    close();
  }, [pathname, close]);

  useEffect(() => {
    if (!openDropdown) return;

    const handlePointerDown = (event) => {
      if (!navRef.current?.contains(event.target)) {
        close();
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [openDropdown, close]);

  return (
    <nav
      ref={navRef}
      aria-label="Main navigation"
      className="hidden md:block"
    >
      <ul className="flex items-center gap-1 lg:gap-2">
        {navigationItems.map((item) => {
          const isParentActive = item.children?.some(
            (child) =>
              pathname === child.path ||
              pathname.startsWith(`${child.path}/`)
          );

          return item.children?.length ? (
            <NavDropdown
              key={item.label}
              item={item}
              linkClass={linkClass}
              isOpen={openDropdown === item.label}
              isParentActive={isParentActive}
              onOpen={() => setOpenDropdown(item.label)}
              onClose={close}
            />
          ) : (
            <li key={item.label}>
              <NavLink
                to={item.path}
                end={item.path === "/"}
                className={linkClass}
              >
                {item.label}
              </NavLink>
            </li>
          );
        })}
      </ul>
    </nav>
  );
};

export default TabAndDesktopNav;
