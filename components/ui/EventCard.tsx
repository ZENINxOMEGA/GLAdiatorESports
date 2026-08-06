import GlowCard from "@/components/ui/GlowCard";
import { Event } from "@/types";

interface EventCardProps {
    event: Event;
    showLargeDate?: boolean;
}

export default function EventCard({ event, showLargeDate = false }: EventCardProps) {
    const dateObj = new Date(event.date);
    const isUpcoming = dateObj >= new Date();

    return (
        <GlowCard glowColor="cyan">
            <div className="p-6">
                {/* Date Header */}
                <div className="flex items-center justify-between mb-4">
                    <span className={isUpcoming ? "badge-upcoming" : "badge-inactive"}>
                        {isUpcoming ? "Upcoming" : "Past"}
                    </span>
                    <p className="text-xs font-medium" style={{ color: "rgba(255,255,255,0.35)" }}>
                        {dateObj.toLocaleDateString("en-IN", {
                            day: "numeric",
                            month: "short",
                            year: "numeric",
                        })}
                    </p>
                </div>

                {/* Large date accent (optional) */}
                {showLargeDate && (
                    <p
                        className="font-display text-5xl font-bold mb-1 leading-none"
                        style={{
                            fontFamily: "'Syne', sans-serif",
                            color: "#00e5ff",
                            opacity: 0.25,
                        }}
                    >
                        {dateObj.toLocaleDateString("en-IN", { day: "2-digit" })}
                    </p>
                )}

                <h3
                    className="font-display text-xl font-bold mb-2"
                    style={{
                        fontFamily: "'Syne', sans-serif",
                        color: "#ffffff",
                        lineHeight: 1.2,
                    }}
                >
                    {event.title}
                </h3>
                <p className="text-sm leading-relaxed mb-4" style={{ color: "rgba(255,255,255,0.45)" }}>
                    {event.description}
                </p>

                <div className="flex items-center gap-2 mb-5">
                    <svg className="w-3.5 h-3.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    <span className="text-xs" style={{ color: "rgba(255,255,255,0.35)" }}>
                        {event.location}
                    </span>
                </div>

                {event.link ? (
                    <a
                        href={event.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-primary w-full justify-center"
                        style={{ padding: "9px 20px", fontSize: "13px" }}
                    >
                        Register Now →
                    </a>
                ) : (
                    <p
                        className="text-xs text-center py-2.5 rounded-full border"
                        style={{
                            color: "rgba(255,255,255,0.25)",
                            borderColor: "rgba(255,255,255,0.08)",
                        }}
                    >
                        Registration Opening Soon
                    </p>
                )}
            </div>
        </GlowCard>
    );
}
