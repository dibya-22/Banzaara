
"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { useTheme } from "next-themes";

const Hero = () => {
    const { resolvedTheme } = useTheme();

    const isDark = resolvedTheme === "dark";

    return (
        <section className="relative h-screen w-full overflow-hidden isolate">

            {/* Night */}
            <motion.div
                className="absolute inset-0"
                initial={false}
                animate={{ opacity: isDark ? 1 : 0 }}
                transition={{
                    duration: 2,
                    ease: [0.22, 1, 0.36, 1],
                }}
            >
                <Image
                    src="/background_image_dark.png"
                    alt="Night landscape"
                    fill
                    priority
                    sizes="100vw"
                    className="object-cover object-center"
                />
            </motion.div>

            {/* Day */}
            <motion.div
                className="absolute inset-0"
                initial={false}
                animate={{ opacity: isDark ? 0 : 1 }}
                transition={{
                    duration: 2,
                    ease: [0.22, 1, 0.36, 1],
                }}
            >
                <Image
                    src="/background_image_light.png"
                    alt="Day landscape"
                    fill
                    priority
                    sizes="100vw"
                    className="object-cover object-center"
                />
            </motion.div>

            <div
                className="
                    pointer-events-none
                    absolute inset-x-0 bottom-0
                    z-1 h-64
                    bg-linear-to-b
                    from-transparent
                    via-background/60
                    to-background
                "
            />

            <div className="relative z-10">
                {/* Hero content */}
            </div>

        </section>
    );
};

export default Hero;
