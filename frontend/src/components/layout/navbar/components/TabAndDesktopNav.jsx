import React, { useCallback, useEffect, useRef, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
// import { navigationItems } from "./navigationItems"; // adjust to your path
import { navigationItems } from "../data/navigation";
import NavDropdown from "./NavDropdown";

const linkClass = ({ isActive }) =>
  [
    "rounded-md px-2 py-2 text-sm font-medium transition-colors lg:px-3 lg:text-base",
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600",
    isActive ? "text-amber-700" : "text-stone-700 hover:text-amber-700",
  ].join(" ");

const TabAndDesktopNav = () => {
  const [openPath, setOpenPath] = useState(null);
  const navRef = useRef(null);
  const { pathname } = useLocation();

  const close = useCallback(() => setOpenPath(null), []);

  // Close on route change, including browser back and forward
  useEffect(() => {
    close();
  }, [pathname, close]);

  // Close on a tap or click outside the navbar
  useEffect(() => {
    if (!openPath) return;
    const handlePointerDown = (event) => {
      if (!navRef.current?.contains(event.target)) close();
    };
    document.addEventListener("pointerdown", handlePointerDown);
    return () => document.removeEventListener("pointerdown", handlePointerDown);
  }, [openPath, close]);

  return (
    <nav ref={navRef} aria-label="Main" className="hidden md:block">
      <ul className="flex items-center gap-1 lg:gap-2">
        {navigationItems.map((item) =>
          item.children?.length ? (
            <NavDropdown
              key={item.path}
              item={item}
              linkClass={linkClass}
              isOpen={openPath === item.path}
              onOpen={() => setOpenPath(item.path)}
              onClose={close}
            />
          ) : (
            <li key={item.path}>
              <NavLink
                to={item.path}
                end={item.path === "/"}
                className={linkClass}
                onClick={close}
              >
                {item.label}
              </NavLink>
            </li>
          )
        )}
      </ul>
    </nav>
  );
};

export default TabAndDesktopNav;