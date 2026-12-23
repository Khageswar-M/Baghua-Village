import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import NotificationDropdown from "./NotificationDropdown";

const STORAGE_KEY = "baghua-language";
const LANGUAGES = [
    { code: "en", label: "EN" },
    { code: "or", label: "ଓଡ଼ିଆ" },
];

const focusRing =
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600";

const getSavedLanguage = () => {
    try {
        return localStorage.getItem(STORAGE_KEY) === "or" ? "or" : "en";
    } catch {
        return "en"; // storage can be blocked
    }
};

const NavButtons = ({ notifications, onMarkAllRead, onLanguageChange }) => {
    const [language, setLanguage] = useState(getSavedLanguage);

    useEffect(() => {
        document.documentElement.lang = language;
        try {
            localStorage.setItem(STORAGE_KEY, language);
        } catch {
            // the choice just won't be remembered
        }
    }, [language]);

    const toggleLanguage = () => {
        const next = language === "en" ? "or" : "en";
        setLanguage(next);
        onLanguageChange?.(next);
    };

    return (
        <div className="flex shrink-0 items-center gap-1.5 md:gap-2 lg:gap-3">
            <NotificationDropdown notifications={notifications} onMarkAllRead={onMarkAllRead} />

            <button
                type="button"
                onClick={toggleLanguage}
                aria-label={language === "en" ? "Switch to Odia" : "Switch to English"}
                className={`flex h-7 cursor-pointer items-center rounded-md border border-stone-900 px-2 text-[11px] font-medium text-stone-900 transition-colors hover:bg-stone-100 md:h-8 md:px-2.5 md:text-xs lg:h-9 lg:px-3 lg:text-sm ${focusRing}`}
            >
                En/ଓଡ଼ିଆ
            </button>

            <Link
                to="/login"
                className={`flex h-7 items-center rounded-full bg-stone-900 px-2.5 text-xs font-medium text-white transition-colors hover:bg-amber-800 md:h-8 md:px-3.5 lg:h-9 lg:px-4 lg:text-sm ${focusRing}`}
            >
                Login
            </Link>
        </div>
    );
};

export default NavButtons;