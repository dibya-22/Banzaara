"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { Menu, X } from "lucide-react";

import { ThemeSwitcher } from "./theme/theme-switcher";
import Logo from "./logo";

const NAV_LINKS = [
    { name: "Explore", href: "/explore" },
    { name: "My Trips", href: "/my-trips" },
    { name: "Pricing", href: "/pricing" },
];

const Navbar = () => {
    const pathname = usePathname();

    const [isOpen, setIsOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const [hovered, setHovered] = useState<string | null>(null);

    const isActive = (href: string) =>
        pathname === href || pathname.startsWith(`${href}/`);

    const trailAt =
        hovered ?? NAV_LINKS.find((link) => isActive(link.href))?.href;

    // Scroll detection
    useEffect(() => {
        const onScroll = () => setIsScrolled(window.scrollY > 16);

        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });

        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    return (
        <MotionConfig reducedMotion="user">
            <header
                className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
                    isScrolled
                        ? "bg-background/10 backdrop-blur-sm"
                        : "bg-transparent"
                }`}
            >
                <nav className="relative flex items-center justify-between px-4 py-3 sm:px-6 lg:px-8">

                    {/* Logo */}
                    <div className="shrink-0">
                        <Logo />
                    </div>

                    {/* Desktop Navigation */}
                    <ul
                        onMouseLeave={() => setHovered(null)}
                        className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-2 md:flex"
                    >
                        {NAV_LINKS.map(({ name, href }) => (
                            <li key={href}>
                                <Link
                                    href={href}
                                    onMouseEnter={() => setHovered(href)}
                                    aria-current={isActive(href) ? "page" : undefined}
                                    className="relative block whitespace-nowrap rounded-lg px-3 py-2 text-sm font-medium text-foreground/80 transition-colors hover:text-foreground hover:scale-105 hover:duration-300 focus:outline-none focus-visible:ring focus-visible:ring-primary/50"
                                >
                                    {name}

                                    {trailAt === href && (
                                        <motion.span
                                            layoutId="nav-underline"
                                            aria-hidden="true"
                                            transition={{
                                                type: "spring",
                                                stiffness: 380,
                                                damping: 30,
                                            }}
                                            className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-primary"
                                        />
                                    )}
                                </Link>
                            </li>
                        ))}
                    </ul>

                    {/* Desktop Actions */}
                    <div className="hidden items-center gap-4 md:flex">
                        <ThemeSwitcher />

                        <Link
                            href="/login"
                            className="rounded-lg bg-foreground px-5 py-2 text-sm font-medium text-background transition-opacity hover:opacity-90"
                        >
                            Login
                        </Link>
                    </div>

                    {/* Mobile Actions */}
                    <div className="flex items-center gap-3 md:hidden">
                        <ThemeSwitcher />

                        <button
                            type="button"
                            onClick={() => setIsOpen((open) => !open)}
                            aria-label={isOpen ? "Close menu" : "Open menu"}
                            aria-expanded={isOpen}
                            className="flex size-9 items-center justify-center rounded-lg transition-colors hover:bg-accent"
                        >
                            {isOpen ? (
                                <X className="size-5" />
                            ) : (
                                <Menu className="size-5" />
                            )}
                        </button>
                    </div>
                </nav>

                {/* Mobile Menu */}
                <AnimatePresence>
                    {isOpen && (
                        <motion.div
                            initial={{ opacity: 0, y: -8 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -8 }}
                            transition={{ duration: 0.2 }}
                            className="absolute inset-x-4 top-full mt-2 flex flex-col gap-1 rounded-2xl bg-background/95 p-3 shadow-lg backdrop-blur-xl md:hidden"
                        >
                            {NAV_LINKS.map(({ name, href }) => (
                                <Link
                                    key={href}
                                    href={href}
                                    onClick={() => setIsOpen(false)}
                                    aria-current={isActive(href) ? "page" : undefined}
                                    className="relative flex items-center rounded-lg px-3 py-3 text-sm font-medium transition-colors hover:bg-accent"
                                >
                                    {name}

                                    {isActive(href) && (
                                        <motion.span
                                            layoutId="mobile-nav-underline"
                                            className="absolute bottom-1 left-3 right-3 h-0.5 rounded-full bg-primary"
                                        />
                                    )}
                                </Link>
                            ))}

                            <div className="my-2">
                                <Link
                                    href="/login"
                                    onClick={() => setIsOpen(false)}
                                    className="block rounded-lg bg-foreground px-3 py-3 text-center text-sm font-medium text-background transition-opacity hover:opacity-90"
                                >
                                    Login
                                </Link>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </header>
        </MotionConfig>
    );
};

export default Navbar;
