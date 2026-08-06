import { createClient } from "@/lib/supabase/server";
import { Sponsor } from "@/types";
import Link from "next/link";
import GlowCard from "@/components/ui/GlowCard";
import SectionHeader from "@/components/layout/SectionHeader";
import StaggeredGrid from "@/components/ui/StaggeredGrid";
import SponsorMarquee from "@/components/ui/SponsorMarquee";

import type { Metadata } from "next";

export const revalidate = 60; // ISR revalidation

export const metadata: Metadata = {
    title: "Sponsors",
    description: "Our partners and sponsors who power GLAdiator Esports at GLA University.",
};

const tierConfig = {
    Gold: {
        label: "Gold Partners",
        icon: "✦",
        color: "#F59E0B",
        chip: "rgba(245,158,11,0.10)",
        border: "rgba(245,158,11,0.20)",
        glow: "cyan" as const,
    },
    Silver: {
        label: "Silver Partners",
        icon: "◆",
        color: "#94A3B8",
        chip: "rgba(148,163,184,0.08)",
        border: "rgba(148,163,184,0.18)",
        glow: "purple" as const,
    },
    Bronze: {
        label: "Bronze Partners",
        icon: "◇",
        color: "#CD7F32",
        chip: "rgba(205,127,50,0.10)",
        border: "rgba(205,127,50,0.20)",
        glow: "cyan" as const,
    },
};

export default async function SponsorsPage() {
    const supabase = await createClient();
    const { data, error } = await supabase
        .from("sponsors")
        .select("*")
        .order("tier", { ascending: true });

    if (error) {
        console.error("Error fetching sponsors:", error);
        throw new Error("Failed to load sponsors");
    }

    const sponsors = (data as Sponsor[]) ?? [];
    const gold = sponsors.filter((s) => s.tier === "Gold");
    const silver = sponsors.filter((s) => s.tier === "Silver");
    const bronze = sponsors.filter((s) => s.tier === "Bronze");

    const tiers: [string, Sponsor[]][] = [
        ["Gold", gold],
        ["Silver", silver],
        ["Bronze", bronze],
    ];

    return (
        <section className="max-w-7xl mx-auto px-4 pt-28 pb-20">
            <SectionHeader
                eyebrow="Partners"
                title={
                    <>
                        Our{" "}
                        <span className="gradient-text-cyan">Sponsors</span>
                    </>
                }
                description="The organizations and individuals that power GLAdiator Esports."
            />

            {/* Sponsor Logo Marquee */}
            {sponsors.length > 0 && (
                <div
                    className="mb-16 py-8 rounded-2xl border"
                    style={{
                        background: "rgba(255,255,255,0.02)",
                        borderColor: "rgba(255,255,255,0.06)",
                    }}
                >
                    <SponsorMarquee speed={35} gap={56}>
                        {sponsors.map((s) => {
                            const cfg = tierConfig[s.tier as keyof typeof tierConfig];
                            return (
                                <div
                                    key={s.id}
                                    className="flex items-center gap-3 shrink-0 px-4"
                                >
                                    <div
                                        className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0"
                                        style={{
                                            background: "rgba(255,255,255,0.05)",
                                            border: "1px solid rgba(255,255,255,0.08)",
                                        }}
                                    >
                                        <span
                                            className="font-display text-lg font-bold"
                                            style={{
                                                fontFamily: "'Syne', sans-serif",
                                                color: cfg?.color ?? "#00e5ff",
                                            }}
                                        >
                                            {s.name.charAt(0)}
                                        </span>
                                    </div>
                                    <span
                                        className="font-display text-sm font-bold uppercase whitespace-nowrap"
                                        style={{
                                            fontFamily: "'Syne', sans-serif",
                                            color: "rgba(255,255,255,0.6)",
                                        }}
                                    >
                                        {s.name}
                                    </span>
                                </div>
                            );
                        })}
                    </SponsorMarquee>
                </div>
            )}

            {sponsors.length === 0 && (
                <div
                    className="rounded-2xl border p-20 text-center"
                    style={{ background: "rgba(255,255,255,0.02)", borderColor: "rgba(255,255,255,0.07)" }}
                >
                    <p className="text-sm" style={{ color: "rgba(255,255,255,0.35)" }}>
                        No sponsors listed yet.
                    </p>
                </div>
            )}

            {tiers.map(([tierName, list]) => {
                if (list.length === 0) return null;
                const cfg = tierConfig[tierName as keyof typeof tierConfig];
                return (
                    <div key={tierName} className="mb-16">
                        {/* Tier header */}
                        <div className="flex items-center gap-4 mb-8">
                            <span
                                className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full"
                                style={{
                                    color: cfg.color,
                                    background: cfg.chip,
                                    border: `1px solid ${cfg.border}`,
                                }}
                            >
                                <span>{cfg.icon}</span>
                                {cfg.label}
                            </span>
                            <div className="flex-1 h-px" style={{ background: "rgba(255,255,255,0.06)" }} />
                        </div>

                        <StaggeredGrid className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
                            {list.map((s) => (
                                <a
                                    key={s.id}
                                    href={s.website}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={`Visit ${s.name}`}
                                >
                                    <GlowCard glowColor={cfg.glow} className="h-full">
                                        <div className="p-6 flex flex-col items-center gap-4 min-h-[140px] justify-center">
                                            {/* Logo placeholder */}
                                            <div
                                                className="w-14 h-14 rounded-xl flex items-center justify-center"
                                                style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)" }}
                                            >
                                                <span
                                                    className="font-display text-2xl font-bold"
                                                    style={{ fontFamily: "'Syne', sans-serif", color: cfg.color }}
                                                >
                                                    {s.name.charAt(0)}
                                                </span>
                                            </div>
                                            <p
                                                className="font-display text-sm font-bold uppercase text-center"
                                                style={{ fontFamily: "'Syne', sans-serif", color: "#ffffff" }}
                                            >
                                                {s.name}
                                            </p>
                                        </div>
                                    </GlowCard>
                                </a>
                            ))}
                        </StaggeredGrid>
                    </div>
                );
            })}

            {/* Become a Sponsor CTA */}
            <div className="relative rounded-2xl overflow-hidden mt-8">
                <div
                    className="absolute inset-0 pointer-events-none"
                    style={{
                        background: "radial-gradient(ellipse 80% 100% at 50% 0%, rgba(0,229,255,0.07) 0%, rgba(168,85,247,0.04) 50%, transparent 75%)",
                    }}
                />
                <div
                    className="relative border rounded-2xl p-12 text-center"
                    style={{ borderColor: "rgba(0,229,255,0.15)", background: "rgba(0,229,255,0.03)" }}
                >
                    <span className="chip mb-6 inline-flex">Become a Partner</span>
                    <h2
                        className="font-display text-3xl md:text-4xl font-bold text-white mb-4"
                        style={{ fontFamily: "'Syne', sans-serif" }}
                    >
                        Partner with{" "}
                        <span className="gradient-text-cyan">GLAdiator Esports</span>
                    </h2>
                    <p
                        className="text-base leading-relaxed mb-8 max-w-xl mx-auto"
                        style={{ color: "rgba(255,255,255,0.45)" }}
                    >
                        Reach a passionate student gaming community at GLA University. Support
                        competitive gaming and grow your brand with the next generation of esports talent.
                    </p>
                    <Link href="/contact" className="btn-primary">
                        Get in Touch
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                        </svg>
                    </Link>
                </div>
            </div>
        </section>
    );
}