
import React, { useId, useRef } from "react";
import { NavLink } from "react-router-dom";
import { ChevronDown } from "lucide-react";

const NavDropdown = ({
  item,
  isOpen,
  isParentActive,
  onOpen,
  onClose,
}) => {
  const menuId = useId();
  const buttonRef = useRef(null);
  const isHovering = useRef(false);

  const handlePointerEnter = (event) => {
    if (event.pointerType !== "mouse") return;

    isHovering.current = true;
    onOpen();
  };

  const handlePointerLeave = (event) => {
    if (event.pointerType !== "mouse") return;

    isHovering.current = false;
    onClose();
  };

  const handleToggle = () => {
    if (isOpen && !isHovering.current) {
      onClose();
    } else {
      onOpen();
    }
  };

  const handleKeyDown = (event) => {
    if (event.key === "Escape" && isOpen) {
      onClose();
      buttonRef.current?.focus();
    }
  };

  const handleBlur = (event) => {
    if (
      isOpen &&
      event.relatedTarget &&
      !event.currentTarget.contains(event.relatedTarget)
    ) {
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
      {/* Parent dropdown trigger - no navigation */}
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={isOpen}
        aria-controls={menuId}
        onClick={handleToggle}
        className={[
          "inline-flex items-center gap-1 rounded-md px-2 py-2 text-sm font-medium transition-colors lg:px-3 lg:text-base",
          "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600",
          isParentActive
            ? "text-ink-black font-bold"
            : "text-stone-700 hover:text-on-surface-variant",
        ].join(" ")}
      >
        {item.label}

        <ChevronDown
          aria-hidden="true"
          className={`h-4 w-4 transition-transform duration-200 ${isOpen ? "rotate-180" : ""
            }`}
        />
      </button>

      {/* Dropdown menu */}
      <div
        id={menuId}
        className={`absolute left-0 top-full z-50 pt-2 transition-all duration-200 motion-reduce:transition-none ${isOpen
          ? "visible translate-y-0 opacity-100"
          : "invisible -translate-y-1 opacity-0"
          }`}
      >
        <ul className="min-w-48 rounded-lg border border-stone-200 bg-white p-1.5 shadow-lg">
          {item.children.map((child) => (
            <li key={child.path}>
              <NavLink
                to={child.path}
                onClick={onClose}
                className={({ isActive }) =>
                  `block whitespace-nowrap rounded-md px-3 py-2 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-amber-600 ${isActive
                    ? "bg-amber-50 font-medium text-ink-black"
                    : "text-on-surface-variant hover:bg-stone-100 hover:text-stone-900"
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
