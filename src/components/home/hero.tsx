"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { useTheme } from "next-themes";
import { ChevronDown, CloudSun, MapPin, NotebookDot, PiggyBank } from "lucide-react";

const FEATURES = [
    { icon: MapPin, label: "Curated Destinations" },
    { icon: NotebookDot, label: "Smart Itineraries" },
    { icon: PiggyBank, label: "Budget Friendly" },
    { icon: CloudSun, label: "Weather Aware" },
];

const transition = {
    duration: 2,
    ease: [0.22, 1, 0.36, 1],
} as const;

const Hero = () => {
    const { resolvedTheme } = useTheme();

    const isDark = resolvedTheme === "dark";

    const backgrounds = [
        { src: "/background_image_dark.png", alt: "Night landscape", visible: isDark },
        { src: "/background_image_light.png", alt: "Day landscape", visible: !isDark },
    ];

    return (
        <section className="relative isolate min-h-svh w-full overflow-hidden">

            {/* Background Images */}
            {backgrounds.map(({ src, alt, visible }) => (
                <motion.div
                    key={src}
                    className="absolute inset-0"
                    initial={false}
                    animate={{ opacity: visible ? 1 : 0 }}
                    transition={transition}
                >
                    <Image
                        src={src}
                        alt={alt}
                        fill
                        priority
                        sizes="100vw"
                        className="object-cover object-center"
                    />
                </motion.div>
            ))}

            {/* Bottom Transition */}
            <div className="
                pointer-events-none absolute inset-x-0 bottom-0 z-2
                h-48
                bg-linear-to-b
                from-transparent
                via-background/60
                to-background
            " />

            {/* Hero Content */}
            <div className="
                relative z-10 flex min-h-svh
                flex-col items-start justify-center
                px-4 pt-24 pb-40 text-left
                sm:px-6
                lg:px-8
            ">

                {/* Text Backdrop */}
                <div className="
                    relative isolate
                    w-fit max-w-full
                    p-5 sm:p-7
                    before:absolute
                    before:inset-0
                    before:-z-10
                    before:rounded-2xl
                    before:bg-radial
                    before:from-black/15
                    before:via-black/8
                    before:to-transparent
                    before:content-['']
                ">
                    <h1 className="
                        max-w-3xl
                        text-4xl font-bold leading-tight tracking-tight
                        text-balance text-white drop-shadow-lg
                        sm:text-5xl lg:text-6xl
                    ">
                        Every journey begins with a plan.
                    </h1>

                    <p className="
                        mt-5 max-w-xl
                        text-base leading-relaxed text-pretty
                        text-white/90 drop-shadow-md
                        sm:mt-6 sm:text-lg
                    ">
                        Discover new places, create personalized itineraries,
                        and keep every detail of your journey organized in
                        one place. Everything you need for a memorable
                        adventure starts here.
                    </p>
                </div>

                <div>
                    {/* Plan trip button/section */}
                </div>

                {/* Features */}
                <ul className="
                    mt-10 grid grid-cols-2
                    gap-x-6 gap-y-4
                    text-sm font-medium text-white
                    sm:mt-12 sm:flex sm:flex-wrap sm:gap-x-0
                ">
                    {FEATURES.map(({ icon: Icon, label }) => (
                        <li
                            key={label}
                            className="
                                flex items-center gap-2.5
                                drop-shadow-md
                                sm:border-l sm:border-white/30
                                sm:px-6 sm:first:border-l-0
                                sm:first:pl-0
                            "
                        >
                            <Icon
                                aria-hidden
                                className="size-6 shrink-0"
                                strokeWidth={1.5}
                            />
                            <span>{label}</span>
                        </li>
                    ))}
                </ul>
            </div>

            {/* Scroll Indicator */}
            <button
                type="button"
                onClick={() =>
                    window.scrollTo({
                        top: window.innerHeight,
                        behavior: "smooth",
                    })
                }
                className="
                    absolute bottom-12 left-1/2 z-10
                    flex -translate-x-1/2 flex-col
                    items-center gap-2
                    text-white drop-shadow-lg
                    transition-opacity hover:opacity-70
                    sm:bottom-10
                "
            >
                <span className="
                    whitespace-nowrap text-xs font-medium
                    uppercase tracking-widest
                ">
                    Scroll to explore
                </span>

                <span
                    aria-hidden
                    className="
                        flex h-10 w-6 justify-center
                        rounded-full pt-2
                        drop-shadow-lg
                    "
                    style={{
                        border: "2px solid #FFFFFF",
                    }}
                >
                    <motion.span
                        className="size-1.5 rounded-full bg-white"
                        animate={{ y: [0, 14, 0] }}
                        transition={{
                            duration: 1.8,
                            repeat: Infinity,
                            ease: "easeInOut",
                        }}
                    />
                </span>

                <ChevronDown aria-hidden className="size-5" />
            </button>

        </section>
    );
};

export default Hero;