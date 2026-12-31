"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { useTheme } from "next-themes";
import { useEffect, useRef, useSyncExternalStore } from "react";
import { Search } from "lucide-react";

const transition = {
    duration: 2,
    ease: [0.22, 1, 0.36, 1],
} as const;

// Same timing as the image cross-fade, for text and search bar colours
const fade =
    "transition-colors duration-2000 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none";

const subscribe = () => () => { };

export default function ExploreHero() {
    const inputRef = useRef<HTMLInputElement>(null);
    const { resolvedTheme } = useTheme();

    // false on the server and during hydration, so the markup always matches
    const mounted = useSyncExternalStore(subscribe, () => true, () => false);
    const isDark = resolvedTheme === "dark";

    const backgrounds = [
        { src: "/hero-dark.webp", visible: isDark },
        { src: "/hero-light.webp", visible: !isDark },
    ];

    // ⌘K / Ctrl+K focuses the search box
    useEffect(() => {
        const onKeyDown = (e: KeyboardEvent) => {
            if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
                e.preventDefault();
                inputRef.current?.focus();
            }
        };

        window.addEventListener("keydown", onKeyDown);
        return () => window.removeEventListener("keydown", onKeyDown);
    }, []);

    return (
        <section
            className={`relative isolate flex min-h-80 w-full items-center justify-center overflow-hidden bg-background px-4 py-12 sm:min-h-90 lg:aspect-64/15 ${fade}`}
        >
            <div aria-hidden="true" className="absolute inset-0 -z-10">
                {mounted &&
                    backgrounds.map(({ src, visible }) => (
                        <motion.div
                            key={src}
                            className="absolute inset-0"
                            initial={false}
                            animate={{ opacity: visible ? 1 : 0 }}
                            transition={transition}
                        >
                            <Image
                                src={src}
                                alt=""
                                fill
                                priority
                                sizes="100vw"
                                className="object-cover object-bottom"
                            />
                        </motion.div>
                    ))}

                {/* Bottom transition */}
                <div
                    className="absolute inset-x-0 bottom-0 h-1/4 bg-linear-to-t from-background to-transparent"
                />
            </div>

            <div className="flex w-full max-w-2xl flex-col items-center text-center">
                <h1
                    className={`text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl lg:text-6xl ${fade}`}
                >
                    Explore the{" "}
                    <span className="relative inline-block">
                        World
                        <svg
                            aria-hidden="true"
                            viewBox="0 0 100 10"
                            preserveAspectRatio="none"
                            className={`absolute -bottom-2 left-0 h-2.5 w-full text-primary ${fade}`}
                        >
                            <path
                                d="M2 8 Q 45 1 98 5"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="3"
                                strokeLinecap="round"
                            />
                        </svg>
                    </span>
                </h1>

                <p
                    className={`mt-5 max-w-md text-balance text-sm font-medium text-muted-foreground sm:text-base ${fade}`}
                >
                    Discover stunning destinations, hidden gems and seasonal escapes with
                    Banzaara.
                </p>

                <div
                    role="search"
                    className={`mt-6 flex h-13 w-full max-w-xl items-center gap-3 rounded-full border border-border bg-input px-5 shadow-lg shadow-primary/15 focus-within:ring-2 focus-within:ring-ring ${fade}`}
                >
                    <Search
                        aria-hidden="true"
                        className={`size-5 shrink-0 text-primary ${fade}`}
                    />
                    <input
                        ref={inputRef}
                        type="search"
                        aria-label="Search destinations, cities and places"
                        placeholder="Search destinations, cities, places..."
                        className="min-w-0 flex-1 bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground"
                    />
                    <kbd
                        className={`hidden shrink-0 rounded-md bg-card px-2 py-1 font-sans text-xs font-semibold text-muted-foreground sm:block ${fade}`}
                    >
                        ⌘ K
                    </kbd>
                </div>
            </div>
        </section>
    );
}