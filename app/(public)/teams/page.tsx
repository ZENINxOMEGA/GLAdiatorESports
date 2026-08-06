import { createClient } from "@/lib/supabase/server";
import Link from "next/link";
import { Team } from "@/types";
import GlowCard from "@/components/ui/GlowCard";
import SectionHeader from "@/components/layout/SectionHeader";
import StaggeredGrid from "@/components/ui/StaggeredGrid";

import type { Metadata } from "next";

export const revalidate = 60; // ISR revalidation

export const metadata: Metadata = {
    title: "Teams",
    description: "Meet the GLAdiator Esports teams competing across Valorant, BGMI, FIFA and more.",
};

// Game color mapping for accent styling
const gameAccents: Record<string, { color: string; chip: string }> = {
    valorant: { color: "#FF4655", chip: "rgba(255,70,85,0.12)" },
    bgmi: { color: "#F59E0B", chip: "rgba(245,158,11,0.12)" },
    freefire: { color: "#FF8C00", chip: "rgba(255,140,0,0.12)" },
    fifa: { color: "#00D4FF", chip: "rgba(0,212,255,0.12)" },
    default: { color: "#00e5ff", chip: "rgba(0,229,255,0.10)" },
};

function getGameAccent(game: string) {
    const key = game?.toLowerCase().replace(/\s/g, "");
    return gameAccents[key] ?? gameAccents["default"];
}

export default async function TeamsPage() {
    const supabase = await createClient();
    const { data: teams, error } = await supabase
        .from("teams")
        .select("*")
        .eq("active", true)
        .order("name");

    if (error) {
        console.error("Error fetching teams:", error);
        throw new Error("Failed to load teams");
    }

    return (
        <section className="max-w-7xl mx-auto px-4 pt-28 pb-20">
            <SectionHeader
                eyebrow="Our Squads"
                title={
                    <>
                        Meet the{" "}
                        <span className="gradient-text-cyan">Teams</span>
                    </>
                }
                description="GLAdiator Esports competes across multiple titles at regional and national level."
            />

            {teams && teams.length > 0 ? (
                <StaggeredGrid className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
                    {teams.map((team: Team) => {
                        const accent = getGameAccent(team.game);
                        return (
                            <Link
                                key={team.id}
                                href={`/teams/${team.id}`}
                                aria-label={`View ${team.name} roster`}
                            >
                                <GlowCard glowColor="cyan" className="h-full">
                                    <div className="p-6 flex flex-col h-full">
                                        {/* Game tag */}
                                        <div className="mb-4">
                                            <span
                                                className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider"
                                                style={{
                                                    color: accent.color,
                                                    background: accent.chip,
                                                    border: `1px solid ${accent.color}33`,
                                                }}
                                            >
                                                {team.game}
                                            </span>
                                        </div>

                                        {/* Team name */}
                                        <h2
                                            className="font-display text-2xl font-bold mb-3"
                                            style={{
                                                fontFamily: "'Syne', sans-serif",
                                                color: "#ffffff",
                                                lineHeight: 1.15,
                                            }}
                                        >
                                            {team.name}
                                        </h2>

                                        <p
                                            className="text-sm leading-relaxed flex-1"
                                            style={{ color: "rgba(255,255,255,0.45)" }}
                                        >
                                            {team.description}
                                        </p>

                                        {/* CTA */}
                                        <div className="mt-5 flex items-center gap-1.5 group">
                                            <span
                                                className="text-sm font-medium transition-all duration-200"
                                                style={{ color: "#00e5ff" }}
                                            >
                                                View Roster
                                            </span>
                                            <svg
                                                className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                                                viewBox="0 0 24 24"
                                                fill="none"
                                                stroke="#00e5ff"
                                                strokeWidth={2}
                                            >
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                            </svg>
                                        </div>
                                    </div>
                                </GlowCard>
                            </Link>
                        );
                    })}
                </StaggeredGrid>
            ) : (
                <div
                    className="rounded-2xl border p-20 text-center"
                    style={{
                        background: "rgba(255,255,255,0.02)",
                        borderColor: "rgba(255,255,255,0.07)",
                    }}
                >
                    <p className="text-sm" style={{ color: "rgba(255,255,255,0.35)" }}>
                        No teams found. Check back soon!
                    </p>
                </div>
            )}
        </section>
    );
}