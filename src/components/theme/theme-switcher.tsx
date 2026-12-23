"use client";

import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useSyncExternalStore } from "react";

const subscribe = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

const buttonClass =
    "inline-flex size-9 items-center justify-center rounded-md bg-transparent " +
    "border-0 outline-none ring-0 shadow-none cursor-pointer " +
    "focus:outline-none focus-visible:outline-none focus-visible:ring-0 " +
    "disabled:pointer-events-none disabled:opacity-50";

export function ThemeSwitcher() {
    const { theme, setTheme } = useTheme();
    const mounted = useSyncExternalStore(
        subscribe,
        getClientSnapshot,
        getServerSnapshot,
    );

    if (!mounted) {
        return (
            <button type="button" disabled className={buttonClass}>
                <Sun className="size-4" />
            </button>
        );
    }

    const isDark = theme === "dark";

    return (
        <button
            type="button"
            onClick={() => setTheme(isDark ? "light" : "dark")}
            aria-label={`Switch to ${isDark ? "light" : "dark"} theme`}
            className={buttonClass}
        >
            <motion.span
                className="flex items-center justify-center"
                whileTap={{ scale: 0.85 }}
                whileHover={{ scale: 1.1 }}
            >
                <AnimatePresence mode="wait" initial={false}>
                    <motion.span
                        key={isDark ? "moon" : "sun"}
                        className="flex items-center justify-center"
                        initial={{ rotate: -180, scale: 0, opacity: 0 }}
                        animate={{ rotate: 0, scale: 1, opacity: 1 }}
                        exit={{ rotate: 180, scale: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                    >
                        {isDark ? (
                            <Moon className="size-6" />
                        ) : (
                            <Sun className="size-6" />
                        )}
                    </motion.span>
                </AnimatePresence>
            </motion.span>
        </button>
    );
}