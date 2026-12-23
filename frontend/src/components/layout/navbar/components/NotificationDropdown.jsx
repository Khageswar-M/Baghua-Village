import React, { useEffect, useId, useRef, useState } from "react";
import { Bell } from "lucide-react";

const NotificationDropdown = ({ notifications = [], onMarkAllRead }) => {
  const [isOpen, setIsOpen] = useState(false);
  const wrapperRef = useRef(null);
  const buttonRef = useRef(null);
  const panelId = useId();
  const unread = notifications.filter((item) => !item.read).length;

  useEffect(() => {
    if (!isOpen) return;

    const handlePointerDown = (event) => {
      if (!wrapperRef.current?.contains(event.target)) setIsOpen(false);
    };
    const handleKeyDown = (event) => {
      if (event.key !== "Escape") return;
      setIsOpen(false);
      buttonRef.current?.focus();
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  // Close when keyboard focus moves elsewhere
  const handleBlur = (event) => {
    if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) {
      setIsOpen(false);
    }
  };

  return (
    <div ref={wrapperRef} className="relative" onBlur={handleBlur}>
      <button
        ref={buttonRef}
        type="button"
        onClick={() => setIsOpen((value) => !value)}
        aria-expanded={isOpen}
        aria-controls={panelId}
        aria-label={unread ? `Notifications, ${unread} unread` : "Notifications"}
        className="relative flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border text-stone-700 transition-colors hover:bg-stone-100 hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600 md:h-8 md:w-8 lg:h-9 lg:w-9"
      >
        <Bell aria-hidden="true" className="h-3.5 w-3.5 md:h-4 md:w-4 lg:h-4.5 lg:w-4.5" />
        {unread > 0 && (
          <span
            aria-hidden="true"
            className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-red-600 px-1 text-[10px] font-semibold leading-none text-white ring-2 ring-white"
          >
            {unread > 99 ? "99+" : unread}
          </span>
        )}
      </button>

      {/* Spans the screen on phones, hangs under the bell from sm up */}
      {isOpen && (
        <div
          id={panelId}
          role="region"
          aria-label="Notifications"
          className="fixed inset-x-3 top-16 z-50 rounded-lg border border-stone-200 bg-white text-left shadow-lg sm:absolute sm:inset-x-auto sm:right-0 sm:top-full sm:mt-2 sm:w-80"
        >
          <div className="flex items-center justify-between border-b border-stone-200 px-4 py-3">
            <h2 className="text-sm font-semibold text-stone-900">Notifications</h2>
            {unread > 0 && onMarkAllRead && (
              <button
                type="button"
                onClick={() => {
                  onMarkAllRead();
                  buttonRef.current?.focus();
                }}
                className="text-xs font-medium text-amber-700 hover:underline"
              >
                Mark all as read
              </button>
            )}
          </div>

          {notifications.length === 0 ? (
            <p className="px-4 py-6 text-center text-sm text-stone-500">No notifications yet</p>
          ) : (
            <ul tabIndex={0} className="max-h-80 divide-y divide-stone-100 overflow-y-auto">
              {notifications.map((item) => (
                <li key={item.id} className={`px-4 py-3 ${item.read ? "" : "bg-amber-50"}`}>
                  <p className="text-sm text-stone-800">{item.title}</p>
                  {item.time && <p className="mt-0.5 text-xs text-stone-500">{item.time}</p>}
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
};

export default NotificationDropdown;