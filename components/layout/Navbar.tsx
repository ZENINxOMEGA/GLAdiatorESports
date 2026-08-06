"use client";

import Link from "next/link";
import { useState, useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Teams", href: "/teams" },
    { label: "Events", href: "/events" },
    { label: "News", href: "/news" },
    { label: "Gallery", href: "/gallery" },
    { label: "Sponsors", href: "/sponsors" },
    { label: "Contact", href: "/contact" },
];

export default function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const pathname = usePathname();
    const menuRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    useEffect(() => {
        setMenuOpen(false);
    }, [pathname]);

    useEffect(() => {
        const handleKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") setMenuOpen(false);
        };
        document.addEventListener("keydown", handleKey);
        return () => document.removeEventListener("keydown", handleKey);
    }, []);

    return (
        <nav
            className="fixed top-0 left-0 right-0 z-50 flex flex-col items-center pt-4 px-4"
            role="navigation"
            aria-label="Main navigation"
        >
            {/* Main bar */}
            <div
                className="w-full max-w-6xl flex items-center justify-between h-14 px-5 rounded-2xl border transition-all duration-300"
                style={{
                    backgroundColor: scrolled
                        ? "rgba(5, 5, 7, 0.92)"
                        : "rgba(5, 5, 7, 0.75)",
                    borderColor: scrolled
                        ? "rgba(255,255,255,0.12)"
                        : "rgba(255,255,255,0.08)",
                    backdropFilter: "blur(20px)",
                    WebkitBackdropFilter: "blur(20px)",
                    boxShadow: scrolled
                        ? "0 8px 32px rgba(0,0,0,0.4), 0 0 0 1px rgba(0,229,255,0.04)"
                        : "none",
                }}
            >
                {/* Logo */}
                <Link
                    href="/"
                    className="flex items-center gap-2.5 shrink-0"
                    aria-label="GLAdiator Esports home"
                >
                    <Image
                        src="/images/GLAU-Esports-Ai-WHITE.jpg"
                        alt="GLAdiator Esports Logo"
                        width={32}
                        height={32}
                        className="h-8 w-8 object-contain rounded-lg"
                    />
                    <span
                        className="font-display text-xl font-bold tracking-tight"
                        style={{ fontFamily: "'Syne', sans-serif" }}
                    >
                        <span className="gradient-text-cyan">GLA</span>
                        <span className="text-white">diator</span>
                    </span>
                </Link>

                {/* Desktop links */}
                <div className="hidden md:flex items-center gap-1 relative">
                    {navLinks.map((link) => {
                        const isActive = pathname === link.href;
                        return (
                            <Link
                                key={link.href}
                                href={link.href}
                                className="relative px-3 py-1.5 text-sm font-medium transition-colors duration-200 rounded-lg"
                                style={{
                                    color: isActive
                                        ? "#ffffff"
                                        : "rgba(255,255,255,0.55)",
                                }}
                                onMouseEnter={(e) => {
                                    if (!isActive)
                                        (e.currentTarget as HTMLElement).style.color = "#ffffff";
                                }}
                                onMouseLeave={(e) => {
                                    if (!isActive)
                                        (e.currentTarget as HTMLElement).style.color =
                                            "rgba(255,255,255,0.55)";
                                }}
                                aria-current={isActive ? "page" : undefined}
                            >
                                {link.label}
                                {/* Animated pill indicator */}
                                {isActive && (
                                    <motion.span
                                        layoutId="nav-pill"
                                        className="absolute inset-0 rounded-lg"
                                        style={{
                                            background: "rgba(255,255,255,0.06)",
                                            zIndex: -1,
                                        }}
                                        transition={{
                                            type: "spring",
                                            stiffness: 380,
                                            damping: 30,
                                        }}
                                    />
                                )}
                                {/* Animated underline indicator */}
                                {isActive && (
                                    <motion.span
                                        layoutId="nav-underline"
                                        className="absolute bottom-0 left-1/2 h-px w-4 rounded-full"
                                        style={{
                                            background: "#00e5ff",
                                            x: "-50%",
                                        }}
                                        transition={{
                                            type: "spring",
                                            stiffness: 380,
                                            damping: 30,
                                        }}
                                    />
                                )}
                            </Link>
                        );
                    })}
                </div>

                {/* Right CTAs */}
                <div className="hidden md:flex items-center gap-3">
                    <Link href="/contact" className="btn-primary" style={{ padding: "8px 20px", fontSize: "13px" }}>
                        Join Club
                    </Link>
                </div>

                {/* Mobile hamburger */}
                <button
                    className="md:hidden flex flex-col gap-1.5 p-2 rounded-lg transition-colors"
                    style={{ color: "rgba(255,255,255,0.7)" }}
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-label={menuOpen ? "Close menu" : "Open menu"}
                    aria-expanded={menuOpen}
                    aria-controls="mobile-menu"
                >
                    <span
                        className="block h-px w-5 rounded-full transition-all duration-300 origin-center"
                        style={{
                            background: "currentColor",
                            transform: menuOpen ? "translateY(5px) rotate(45deg)" : "none",
                        }}
                    />
                    <span
                        className="block h-px w-4 rounded-full transition-all duration-300"
                        style={{
                            background: "currentColor",
                            opacity: menuOpen ? 0 : 1,
                        }}
                    />
                    <span
                        className="block h-px w-5 rounded-full transition-all duration-300 origin-center"
                        style={{
                            background: "currentColor",
                            transform: menuOpen ? "translateY(-5px) rotate(-45deg)" : "none",
                        }}
                    />
                </button>
            </div>

            {/* Mobile menu */}
            <AnimatePresence>
                {menuOpen && (
                    <motion.div
                        id="mobile-menu"
                        ref={menuRef}
                        className="md:hidden w-full max-w-6xl mt-2 rounded-2xl border overflow-hidden"
                        style={{
                            backgroundColor: "rgba(5, 5, 7, 0.95)",
                            borderColor: "rgba(255,255,255,0.10)",
                            backdropFilter: "blur(20px)",
                            WebkitBackdropFilter: "blur(20px)",
                        }}
                        initial={{ opacity: 0, height: 0, padding: "0px" }}
                        animate={{ opacity: 1, height: "auto", padding: "16px" }}
                        exit={{ opacity: 0, height: 0, padding: "0px" }}
                        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                    >
                        <div className="flex flex-col gap-1">
                            {navLinks.map((link) => {
                                const isActive = pathname === link.href;
                                return (
                                    <Link
                                        key={link.href}
                                        href={link.href}
                                        onClick={() => setMenuOpen(false)}
                                        className="px-4 py-2.5 text-sm font-medium rounded-xl transition-colors duration-200"
                                        style={{
                                            color: isActive ? "#00e5ff" : "rgba(255,255,255,0.65)",
                                            background: isActive
                                                ? "rgba(0,229,255,0.07)"
                                                : "transparent",
                                        }}
                                        aria-current={isActive ? "page" : undefined}
                                    >
                                        {link.label}
                                    </Link>
                                );
                            })}
                            <div
                                className="my-2 h-px"
                                style={{ background: "rgba(255,255,255,0.07)" }}
                            />
                            <Link
                                href="/contact"
                                onClick={() => setMenuOpen(false)}
                                className="btn-primary justify-center"
                                style={{ padding: "10px 20px", fontSize: "13px" }}
                            >
                                Join Club
                            </Link>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
}