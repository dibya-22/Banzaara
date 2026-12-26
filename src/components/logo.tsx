"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { useTheme } from "next-themes";

const transition = {
    duration: 2,
    ease: [0.22, 1, 0.36, 1],
} as const;

const Logo = () => {
    const { resolvedTheme } = useTheme();

    const isDark = resolvedTheme === "dark";

    return (
        <Link
            href="/"
            className="relative isolate block h-8 w-32 shrink-0 rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:h-10 sm:w-40 lg:h-12 lg:w-48"
        >

            {/* Night */}
            <motion.div
                className="absolute inset-0"
                initial={false}
                animate={{ opacity: isDark ? 1 : 0 }}
                transition={transition}
            >
                <Image
                    src="/banzaara_logo_dark.svg"
                    alt=""
                    fill
                    priority
                    className="object-contain object-left"
                />
            </motion.div>

            {/* Day */}
            <motion.div
                className="absolute inset-0"
                initial={false}
                animate={{ opacity: isDark ? 0 : 1 }}
                transition={transition}
            >
                <Image
                    src="/banzaara_logo_light.svg"
                    alt=""
                    fill
                    priority
                    className="object-contain object-left"
                />
            </motion.div>

            <span className="sr-only">Banzaara</span>

        </Link>
    );
};

export default Logo;