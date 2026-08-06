"use client";

import Link from "next/link";

const sections = [
    {
        label: "Teams",
        href: "/admin/teams",
        description: "Manage rosters and game divisions",
        icon: (
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
        ),
        color: "#00e5ff",
    },
    {
        label: "Members",
        href: "/admin/members",
        description: "Player profiles and contact info",
        icon: (
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
        ),
        color: "#7dd3fc",
    },
    {
        label: "Events",
        href: "/admin/events",
        description: "Tournaments, scrims, and schedules",
        icon: (
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
        ),
        color: "#a855f7",
    },
    {
        label: "News",
        href: "/admin/news",
        description: "Announcements and blog posts",
        icon: (
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
            </svg>
        ),
        color: "#c084fc",
    },
    {
        label: "Sponsors",
        href: "/admin/sponsors",
        description: "Partner organizations and tiers",
        icon: (
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
            </svg>
        ),
        color: "#fbbf24",
    },
    {
        label: "Gallery",
        href: "/admin/gallery",
        description: "Photos, media, and highlights",
        icon: (
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
        ),
        color: "#34d399",
    },
];

export default function AdminDashboard() {
    return (
        <div>
            {/* Header */}
            <div className="mb-10">
                <div className="flex items-center gap-2 mb-3">
                    <span className="chip">Command Center</span>
                </div>
                <h1
                    className="font-display text-4xl md:text-5xl font-bold mb-3"
                    style={{
                        fontFamily: "'Syne', sans-serif",
                        lineHeight: 1.1,
                        letterSpacing: "-0.02em",
                    }}
                >
                    Welcome to{" "}
                    <span className="gradient-text">Admin</span>
                </h1>
                <p style={{ color: "rgba(255,255,255,0.4)", fontSize: "15px" }}>
                    Manage your club content, teams, events, and more from here.
                </p>
            </div>

            {/* Section Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {sections.map((item, i) => (
                    <Link
                        key={item.label}
                        href={item.href}
                        className="group relative rounded-2xl p-6 transition-all duration-300"
                        style={{
                            background: "rgba(255,255,255,0.03)",
                            border: "1px solid rgba(255,255,255,0.06)",
                            animationDelay: `${i * 60}ms`,
                            animation: "fadeInUp 0.5s cubic-bezier(0.16, 1, 0.3, 1) both",
                        }}
                        onMouseEnter={(e) => {
                            const el = e.currentTarget;
                            el.style.borderColor = `${item.color}30`;
                            el.style.boxShadow = `0 0 0 1px ${item.color}15, 0 8px 32px rgba(0,0,0,0.3), 0 0 50px ${item.color}08`;
                            el.style.transform = "translateY(-3px)";
                        }}
                        onMouseLeave={(e) => {
                            const el = e.currentTarget;
                            el.style.borderColor = "rgba(255,255,255,0.06)";
                            el.style.boxShadow = "none";
                            el.style.transform = "translateY(0)";
                        }}
                    >
                        {/* Gradient shimmer top */}
                        <div
                            className="absolute inset-0 rounded-2xl pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                            style={{
                                background: `linear-gradient(135deg, ${item.color}08 0%, transparent 50%)`,
                            }}
                        />

                        <div className="relative">
                            {/* Icon */}
                            <div
                                className="w-11 h-11 rounded-xl flex items-center justify-center mb-4 transition-all duration-300"
                                style={{
                                    background: `${item.color}10`,
                                    border: `1px solid ${item.color}20`,
                                    color: item.color,
                                }}
                            >
                                {item.icon}
                            </div>

                            {/* Label */}
                            <h3
                                className="font-display font-bold text-lg uppercase text-white mb-1"
                                style={{ fontFamily: "'Syne', sans-serif" }}
                            >
                                {item.label}
                            </h3>

                            {/* Description */}
                            <p
                                className="text-sm leading-relaxed"
                                style={{ color: "rgba(255,255,255,0.35)" }}
                            >
                                {item.description}
                            </p>

                            {/* Arrow */}
                            <div
                                className="mt-4 flex items-center gap-1.5 text-xs font-medium transition-all duration-200 group-hover:gap-2.5"
                                style={{ color: item.color }}
                            >
                                <span className="uppercase tracking-wider">Manage</span>
                                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                </svg>
                            </div>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
}