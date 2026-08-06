"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import { Toaster } from "react-hot-toast";

const navItems = [
    {
        label: "Dashboard",
        href: "/admin",
        icon: (
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
            </svg>
        ),
    },
    {
        label: "Teams",
        href: "/admin/teams",
        icon: (
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
        ),
    },
    {
        label: "Members",
        href: "/admin/members",
        icon: (
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
        ),
    },
    {
        label: "Events",
        href: "/admin/events",
        icon: (
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
        ),
    },
    {
        label: "News",
        href: "/admin/news",
        icon: (
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
            </svg>
        ),
    },
    {
        label: "Sponsors",
        href: "/admin/sponsors",
        icon: (
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
            </svg>
        ),
    },
    {
        label: "Gallery",
        href: "/admin/gallery",
        icon: (
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
        ),
    },
];

export default function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const router = useRouter();
    const pathname = usePathname();
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const supabase = createClient();

    const isActive = (href: string) => {
        if (href === "/admin") return pathname === "/admin";
        return pathname.startsWith(href);
    };

    return (
        <div className="min-h-screen flex">
            {/* ── Sidebar ── */}
            {/* Mobile overlay */}
            {sidebarOpen && (
                <div
                    className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm md:hidden"
                    onClick={() => setSidebarOpen(false)}
                />
            )}

            <aside
                className={`
                    fixed md:sticky top-0 left-0 z-50 h-screen w-64 flex flex-col
                    transition-transform duration-300 ease-out
                    ${sidebarOpen ? "translate-x-0" : "-translate-x-full"} md:translate-x-0
                `}
                style={{
                    background: "rgba(13, 13, 20, 0.85)",
                    borderRight: "1px solid rgba(255,255,255,0.06)",
                    backdropFilter: "blur(20px)",
                    WebkitBackdropFilter: "blur(20px)",
                }}
            >
                {/* Sidebar glow accent */}
                <div
                    className="absolute top-0 right-0 w-px h-full pointer-events-none"
                    style={{
                        background: "linear-gradient(180deg, rgba(0,229,255,0.15) 0%, transparent 40%, transparent 60%, rgba(168,85,247,0.1) 100%)",
                    }}
                />

                {/* Logo / Brand */}
                <div className="px-5 py-5 flex items-center gap-3 shrink-0">
                    <div
                        className="w-8 h-8 rounded-lg flex items-center justify-center"
                        style={{
                            background: "rgba(0,229,255,0.12)",
                            border: "1px solid rgba(0,229,255,0.2)",
                        }}
                    >
                        <span className="font-display font-bold text-sm" style={{ color: "#00e5ff" }}>G</span>
                    </div>
                    <div>
                        <p className="font-display font-bold text-sm text-white uppercase tracking-wide">
                            GLAdiator
                        </p>
                        <p className="text-[10px] uppercase tracking-widest" style={{ color: "rgba(255,255,255,0.3)" }}>
                            Admin Panel
                        </p>
                    </div>
                </div>

                {/* Divider */}
                <div className="mx-4 h-px" style={{ background: "rgba(255,255,255,0.06)" }} />

                {/* Navigation */}
                <nav aria-label="Admin Navigation" className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
                    {navItems.map((item) => {
                        const active = isActive(item.href);
                        return (
                            <Link
                                key={item.label}
                                href={item.href}
                                onClick={() => setSidebarOpen(false)}
                                className="group flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200"
                                style={{
                                    background: active ? "rgba(0,229,255,0.08)" : "transparent",
                                    color: active ? "#00e5ff" : "rgba(255,255,255,0.5)",
                                    border: active ? "1px solid rgba(0,229,255,0.15)" : "1px solid transparent",
                                }}
                            >
                                <span
                                    className="transition-colors duration-200"
                                    style={{ color: active ? "#00e5ff" : "rgba(255,255,255,0.35)" }}
                                >
                                    {item.icon}
                                </span>
                                <span className="tracking-wide">{item.label}</span>
                                {active && (
                                    <span
                                        className="ml-auto w-1.5 h-1.5 rounded-full"
                                        style={{ background: "#00e5ff", boxShadow: "0 0 8px rgba(0,229,255,0.5)" }}
                                    />
                                )}
                            </Link>
                        );
                    })}
                </nav>

                {/* Bottom section */}
                <div className="px-3 pb-4 shrink-0 space-y-2">
                    <div className="mx-1 h-px" style={{ background: "rgba(255,255,255,0.06)" }} />
                    <Link
                        href="/"
                        className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-all duration-200"
                        style={{ color: "rgba(255,255,255,0.35)" }}
                    >
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                        </svg>
                        <span className="tracking-wide">View Site</span>
                    </Link>
                    <button
                        onClick={async () => {
                            await supabase.auth.signOut();
                            router.push("/login");
                        }}
                        className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-all duration-200 cursor-pointer"
                        style={{ color: "rgba(255,255,255,0.35)" }}
                    >
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                        </svg>
                        <span className="tracking-wide">Sign Out</span>
                    </button>
                </div>
            </aside>

            {/* ── Main content ── */}
            <main className="flex-1 min-h-screen relative">
                {/* Ambient glow */}
                <div
                    className="absolute inset-0 pointer-events-none"
                    style={{
                        background: "radial-gradient(ellipse 60% 30% at 30% 0%, rgba(0,229,255,0.04) 0%, transparent 60%), radial-gradient(ellipse 40% 25% at 80% 100%, rgba(168,85,247,0.03) 0%, transparent 50%)",
                    }}
                />

                {/* Mobile header */}
                <div
                    className="sticky top-0 z-30 flex items-center justify-between px-5 py-3 md:hidden"
                    style={{
                        background: "rgba(5,5,7,0.85)",
                        backdropFilter: "blur(12px)",
                        WebkitBackdropFilter: "blur(12px)",
                        borderBottom: "1px solid rgba(255,255,255,0.06)",
                    }}
                >
                    <button
                        onClick={() => setSidebarOpen(true)}
                        className="text-white"
                    >
                        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                        </svg>
                    </button>
                    <p className="font-display font-bold text-sm text-white uppercase tracking-wide">
                        Admin
                    </p>
                    <div className="w-6" />
                </div>

                <div className="relative p-6 pt-24 md:p-8 md:pt-24 lg:p-10 lg:pt-24">
                    <div
                        style={{ animation: "fadeInUp 0.4s cubic-bezier(0.16, 1, 0.3, 1) both" }}
                    >
                        {children}
                    </div>
                </div>
            </main>
            <Toaster 
                position="top-right" 
                toastOptions={{
                    style: {
                        background: '#0d0d14',
                        color: '#fff',
                        border: '1px solid rgba(0,229,255,0.2)',
                    },
                    success: {
                        iconTheme: {
                            primary: '#00e5ff',
                            secondary: '#000',
                        },
                    },
                }} 
            />
        </div>
    );
}