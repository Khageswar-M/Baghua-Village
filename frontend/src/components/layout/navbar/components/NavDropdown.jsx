import React, { useId, useRef } from "react";
import { NavLink } from "react-router-dom";
import { ChevronDown } from "lucide-react";

const NavDropdown = ({ item, linkClass, isOpen, onOpen, onClose }) => {
  const menuId = useId();
  const buttonRef = useRef(null);
  const isHovering = useRef(false);

  // Hover applies to a mouse only; touch devices use the chevron button
  const handlePointerEnter = (event) => {
    if (event.pointerType !== "mouse") return;
    isHovering.current = true;
    onOpen();
  };

  const handlePointerLeave = (event) => {
    if (event.pointerType !== "mouse") return;
    isHovering.current = false;
    if (isOpen) onClose();
  };

  const handleToggle = () => {
    // A mouse click while hovering must not close the menu it just opened
    if (isOpen && !isHovering.current) onClose();
    else onOpen();
  };

  const handleKeyDown = (event) => {
    if (event.key === "Escape" && isOpen) {
      onClose();
      buttonRef.current?.focus();
    }
  };

  // Close when keyboard focus moves out of this item
  const handleBlur = (event) => {
    if (isOpen && event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) {
      onClose();
    }
  };

  return (
    <li
      className="relative"
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
      onKeyDown={handleKeyDown}
      onBlur={handleBlur}
    >
      <div className="flex items-center">
        <NavLink to={item.path} className={linkClass} onClick={onClose}>
          {item.label}
        </NavLink>

        <button
          ref={buttonRef}
          type="button"
          aria-expanded={isOpen}
          aria-controls={menuId}
          aria-label={`${item.label} submenu`}
          onClick={handleToggle}
          className="-ml-1 rounded-md p-1.5 text-stone-600 hover:text-amber-700 focus-visible:outline-2 focus-visible:outline-amber-600"
        >
          <ChevronDown
            aria-hidden="true"
            className={`h-4 w-4 transition-transform duration-200 motion-reduce:transition-none ${
              isOpen ? "rotate-180" : ""
            }`}
          />
        </button>
      </div>

      {/* pt-2 keeps the gap hoverable so the menu does not flicker shut */}
      <div
        id={menuId}
        className={`absolute left-0 top-full z-50 pt-2 transition-all duration-200 motion-reduce:transition-none ${
          isOpen ? "visible translate-y-0 opacity-100" : "invisible -translate-y-1 opacity-0"
        }`}
      >
        <ul className="min-w-48 rounded-lg border border-stone-200 bg-white p-1.5 shadow-lg">
          {item.children.map((child) => (
            <li key={child.path}>
              <NavLink
                to={child.path}
                onClick={onClose}
                className={({ isActive }) =>
                  `block whitespace-nowrap rounded-md px-3 py-2 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-amber-600 ${
                    isActive
                      ? "bg-amber-50 font-medium text-amber-800"
                      : "text-stone-700 hover:bg-stone-100 hover:text-stone-900"
                  }`
                }
              >
                {child.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </div>
    </li>
  );
};

export default NavDropdown;