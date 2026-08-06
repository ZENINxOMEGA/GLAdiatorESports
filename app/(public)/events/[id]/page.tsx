import { createClient } from "@/lib/supabase/server";
import { Event } from "@/types";
import { notFound } from "next/navigation";
import Link from "next/link";

export default async function EventPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const supabase = await createClient();
    const { data: event } = await supabase
        .from("events")
        .select("*")
        .eq("id", id)
        .single();

    if (!event) notFound();

    const e = event as Event;
    const isPast = new Date(e.date) < new Date();

    return (
        <section className="max-w-4xl mx-auto px-4 pt-28 pb-20">
            {/* Status badge */}
            <span
                className={`inline-block text-xs uppercase tracking-widest px-3 py-1 rounded-full mb-6`}
                style={isPast
                    ? { background: "rgba(255,255,255,0.05)", color: "rgba(255,255,255,0.4)" }
                    : { background: "rgba(0,229,255,0.1)", color: "#00e5ff" }
                }
            >
                {isPast ? "Past Event" : "Upcoming"}
            </span>

            <h1
                className="font-display text-5xl font-bold uppercase mb-4"
                style={{ fontFamily: "'Syne', sans-serif", color: "#ffffff", lineHeight: 1.05, letterSpacing: "-0.02em" }}
            >
                {e.title}
            </h1>

            {/* Meta info */}
            <div
                className="flex flex-wrap gap-6 mb-12 py-5"
                style={{ borderTop: "1px solid rgba(255,255,255,0.08)", borderBottom: "1px solid rgba(255,255,255,0.08)" }}
            >
                <div>
                    <p className="text-xs uppercase tracking-widest mb-1" style={{ color: "rgba(255,255,255,0.3)" }}>Date</p>
                    <p className="text-white text-sm font-medium">
                        {new Date(e.date).toLocaleDateString("en-IN", {
                            weekday: "long",
                            day: "numeric",
                            month: "long",
                            year: "numeric",
                        })}
                    </p>
                </div>
                <div>
                    <p className="text-xs uppercase tracking-widest mb-1" style={{ color: "rgba(255,255,255,0.3)" }}>Location</p>
                    <p className="text-white text-sm font-medium">{e.location}</p>
                </div>
            </div>

            {/* Description */}
            <div className="text-lg leading-relaxed mb-16 max-w-2xl" style={{ color: "rgba(255,255,255,0.5)" }}>
                {e.description}
            </div>

            {/* Back link */}
            <Link
                href="/events"
                className="text-sm uppercase tracking-widest transition-colors duration-200"
                style={{ color: "#00e5ff" }}
            >
                « Back to All Events
            </Link>
        </section>
    );
}