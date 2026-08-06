import { createClient } from "@/lib/supabase/server";
import { Event } from "@/types";
import Link from "next/link";
import SectionHeader from "@/components/layout/SectionHeader";
import StaggeredGrid from "@/components/ui/StaggeredGrid";
import EventCard from "@/components/ui/EventCard";

import type { Metadata } from "next";

export const revalidate = 60; // ISR revalidation

export const metadata: Metadata = {
    title: "Events",
    description: "Upcoming and past esports tournaments and events at GLA University.",
};

export default async function EventsPage() {
    const supabase = await createClient();
    const { data: events } = await supabase
        .from("events")
        .select("*")
        .order("date", { ascending: true });

    const now = new Date();

    const upcoming = (events as Event[] | null)?.filter(
        (e) => new Date(e.date) >= now
    ) ?? [];

    const past = (events as Event[] | null)?.filter(
        (e) => new Date(e.date) < now
    ) ?? [];

    return (
        <section className="max-w-7xl mx-auto px-4 pt-28 pb-20">
            <SectionHeader
                eyebrow="Schedule"
                title={
                    <>
                        Events &{" "}
                        <span className="gradient-text-cyan">Tournaments</span>
                    </>
                }
                description="Stay up to date with all GLAdiator Esports competitions and community events."
            />

            {/* ── Upcoming ── */}
            <div className="mb-4">
                <div className="flex items-center gap-4 mb-8">
                    <span className="badge-upcoming">Upcoming</span>
                    <div className="flex-1 h-px" style={{ background: "rgba(255,255,255,0.06)" }} />
                </div>
            </div>

            {upcoming.length > 0 ? (
                <StaggeredGrid className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 mb-20">
                    {upcoming.map((event) => (
                        <EventCard key={event.id} event={event} showLargeDate />
                    ))}
                </StaggeredGrid>
            ) : (
                <div
                    className="rounded-2xl border p-14 text-center mb-20"
                    style={{ background: "rgba(255,255,255,0.02)", borderColor: "rgba(255,255,255,0.07)" }}
                >
                    <p className="text-sm" style={{ color: "rgba(255,255,255,0.35)" }}>
                        No upcoming events right now. Check back soon!
                    </p>
                </div>
            )}

            {/* ── Past Events ── */}
            {past.length > 0 && (
                <>
                    <div className="flex items-center gap-4 mb-8">
                        <span className="badge-past">Past Events</span>
                        <div className="flex-1 h-px" style={{ background: "rgba(255,255,255,0.06)" }} />
                    </div>

                    <StaggeredGrid className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
                        {past.map((event) => (
                            <div
                                key={event.id}
                                className="rounded-2xl border p-6 opacity-55 transition-opacity hover:opacity-75"
                                style={{
                                    background: "rgba(255,255,255,0.02)",
                                    borderColor: "rgba(255,255,255,0.07)",
                                }}
                            >
                                <p className="text-xs mb-3" style={{ color: "rgba(255,255,255,0.3)" }}>
                                    {new Date(event.date).toLocaleDateString("en-IN", {
                                        day: "numeric",
                                        month: "long",
                                        year: "numeric",
                                    })}
                                </p>
                                <h3
                                    className="font-display text-xl font-bold mb-2"
                                    style={{
                                        fontFamily: "'Syne', sans-serif",
                                        color: "rgba(255,255,255,0.7)",
                                        lineHeight: 1.2,
                                    }}
                                >
                                    {event.title}
                                </h3>
                                <p className="text-sm leading-relaxed mb-3" style={{ color: "rgba(255,255,255,0.35)" }}>
                                    {event.description}
                                </p>
                                <p className="text-xs" style={{ color: "rgba(255,255,255,0.25)" }}>
                                    📍 {event.location}
                                </p>
                            </div>
                        ))}
                    </StaggeredGrid>
                </>
            )}
        </section>
    );
}