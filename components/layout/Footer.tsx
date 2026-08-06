"use client";

import Link from "next/link";
import { SITE_CONSTANTS } from "@/lib/constants";
import Image from "next/image";
import { usePathname } from "next/navigation";

const footerLinks = {
    Platform: [
        { label: "Home", href: "/" },
        { label: "About", href: "/about" },
        { label: "Teams", href: "/teams" },
        { label: "Events", href: "/events" },
    ],
    Community: [
        { label: "News", href: "/news" },
        { label: "Gallery", href: "/gallery" },
        { label: "Sponsors", href: "/sponsors" },
        { label: "Contact", href: "/contact" },
    ],
};

export default function Footer() {
    const pathname = usePathname();
    const year = new Date().getFullYear();

    return (
        <footer className="relative mt-24">
            {/* Top glow line — edge to edge */}
            <div
                className="absolute top-0 left-0 right-0 h-px"
                style={{
                    background:
                        "linear-gradient(90deg, transparent 5%, rgba(0,229,255,0.3) 35%, rgba(168,85,247,0.2) 65%, transparent 95%)",
                }}
            />
            <div
                className="absolute top-0 left-0 right-0 h-32 pointer-events-none"
                style={{
                    background:
                        "radial-gradient(ellipse 60% 100% at 50% 0%, rgba(0,229,255,0.04) 0%, transparent 70%)",
                }}
            />

            {/* Footer content — full-width background */}
            <div
                className="w-full"
                style={{
                    background: "rgba(255,255,255,0.015)",
                    borderTop: "1px solid rgba(255,255,255,0.06)",
                }}
            >
                <div className="max-w-7xl mx-auto px-6 lg:px-8 pt-16 pb-8">
                    {/* Main footer grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-14">

                        {/* Brand column */}
                        <div className="lg:col-span-2 space-y-5">
                            <Link href="/" className="flex items-center gap-3 w-fit">
                                <Image
                                    src="/images/GLAU-Esports-Ai-WHITE.jpg"
                                    alt="GLAdiator Esports Logo"
                                    width={40}
                                    height={40}
                                    className="h-10 w-10 object-contain rounded-xl"
                                />
                                <span
                                    className="font-display text-2xl font-bold tracking-tight"
                                    style={{ fontFamily: "'Syne', sans-serif" }}
                                >
                                    <span className="gradient-text-cyan">GLA</span>
                                    <span className="text-white">diator</span>
                                    <span style={{ color: "rgba(255,255,255,0.4)", marginLeft: "6px", fontSize: "14px", fontWeight: 500 }}>
                                        Esports
                                    </span>
                                </span>
                            </Link>
                            <p
                                className="text-sm leading-relaxed max-w-xs"
                                style={{ color: "rgba(255,255,255,0.45)" }}
                            >
                                The official competitive gaming club of GLA University. Compete at the
                                highest level. Represent your university. Join the squad.
                            </p>
                            <div className="flex items-center gap-3 pt-1">
                                <a
                                    href={SITE_CONSTANTS.DISCORD_URL}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200"
                                    style={{
                                        background: "rgba(88,101,242,0.12)",
                                        border: "1px solid rgba(88,101,242,0.25)",
                                        color: "#8ba4f8",
                                    }}
                                    aria-label="Join our Discord server"
                                >
                                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                                        <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057c.001.022.015.043.03.056a19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
                                    </svg>
                                    Discord
                                </a>
                                <a
                                    href={SITE_CONSTANTS.INSTAGRAM_URL}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200"
                                    style={{
                                        background: "rgba(225,48,108,0.10)",
                                        border: "1px solid rgba(225,48,108,0.22)",
                                        color: "#f48fb1",
                                    }}
                                    aria-label="Follow us on Instagram"
                                >
                                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                                        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
                                    </svg>
                                    Instagram
                                </a>
                            </div>
                        </div>

                        {/* Link columns */}
                        {Object.entries(footerLinks).map(([groupLabel, links]) => (
                            <div key={groupLabel}>
                                <p
                                    className="text-xs font-semibold uppercase tracking-widest mb-5"
                                    style={{ color: "rgba(255,255,255,0.3)" }}
                                >
                                    {groupLabel}
                                </p>
                                <ul className="space-y-3">
                                    {links.map((link) => (
                                        <li key={link.href}>
                                            <Link
                                                href={link.href}
                                                className="text-sm transition-colors duration-200"
                                                style={{ color: "rgba(255,255,255,0.5)" }}
                                                onMouseEnter={(e) =>
                                                    ((e.currentTarget as HTMLElement).style.color =
                                                        "#ffffff")
                                                }
                                                onMouseLeave={(e) =>
                                                    ((e.currentTarget as HTMLElement).style.color =
                                                        "rgba(255,255,255,0.5)")
                                                }
                                            >
                                                {link.label}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>

                    {/* Divider */}
                    <div
                        className="h-px mb-8"
                        style={{ background: "rgba(255,255,255,0.06)" }}
                    />

                    {/* Bottom bar */}
                    <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                        <p className="text-xs" style={{ color: "rgba(255,255,255,0.25)" }}>
                            © {year} GLAdiator Esports — GLA University, Mathura.
                        </p>
                        <div className="flex items-center gap-2">
                            <span
                                className="text-xs"
                                style={{ color: "rgba(255,255,255,0.2)" }}
                            >
                                Built by
                            </span>
                            <span
                                className="text-xs font-medium"
                                style={{ color: "rgba(0,229,255,0.6)" }}
                            >
                                GLAdiator Esports
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}