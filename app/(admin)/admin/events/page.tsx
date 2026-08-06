"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { Event } from "@/types";
import Link from "next/link";
import AdminPageHeader from "@/components/admin/AdminPageHeader";
import Spinner from "@/components/admin/Spinner";
import EmptyState from "@/components/admin/EmptyState";

export default function AdminEventsPage() {
    const supabase = createClient();

    const [events, setEvents] = useState<Event[]>([]);
    const [loading, setLoading] = useState(true);

    const fetchEvents = async () => {
        const { data } = await supabase
            .from("events")
            .select("*")
            .order("date", { ascending: false });
        setEvents((data as Event[]) ?? []);
        setLoading(false);
    };

    const deleteEvent = async (id: number) => {
        const confirmed = confirm("Are you sure you want to delete this event?");
        if (!confirmed) return;
        await supabase.from("events").delete().eq("id", id);
        fetchEvents();
    };

    useEffect(() => {
        fetchEvents();
    }, []);

    const isUpcoming = (date: string) => new Date(date) >= new Date();

    return (
        <div>
            <AdminPageHeader
                title={<>Manage <span className="gradient-text-cyan">Events</span></>}
                subtitle={`${events.length} event${events.length !== 1 ? "s" : ""} total`}
                newLabel="New Event"
                newHref="/admin/events/new"
            />

            {loading ? (
                <Spinner />
            ) : events.length === 0 ? (
                <div
                    className="rounded-2xl p-16 text-center"
                    style={{
                        background: "rgba(255,255,255,0.02)",
                        border: "1px solid rgba(255,255,255,0.06)",
                    }}
                >
                    <p style={{ color: "rgba(255,255,255,0.35)" }}>No events yet.</p>
                    <p className="text-xs mt-2" style={{ color: "rgba(255,255,255,0.2)" }}>
                        Create your first event to get started.
                    </p>
                </div>
            ) : (
                <div className="space-y-3">
                    {events.map((event, i) => (
                        <div
                            key={event.id}
                            className="group rounded-xl px-6 py-4 flex items-center justify-between transition-all duration-200"
                            style={{
                                background: "rgba(255,255,255,0.03)",
                                border: "1px solid rgba(255,255,255,0.06)",
                                animation: `fadeInUp 0.4s cubic-bezier(0.16, 1, 0.3, 1) ${i * 50}ms both`,
                            }}
                        >
                            <div className="flex items-center gap-4">
                                <div
                                    className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                                    style={{
                                        background: isUpcoming(event.date)
                                            ? "rgba(0,229,255,0.08)"
                                            : "rgba(255,255,255,0.04)",
                                        border: isUpcoming(event.date)
                                            ? "1px solid rgba(0,229,255,0.15)"
                                            : "1px solid rgba(255,255,255,0.08)",
                                    }}
                                >
                                    <svg
                                        className="w-5 h-5"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        stroke={isUpcoming(event.date) ? "#00e5ff" : "rgba(255,255,255,0.3)"}
                                        strokeWidth={1.5}
                                    >
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                    </svg>
                                </div>
                                <div>
                                    <div className="flex items-center gap-2.5">
                                        <p className="font-display font-bold uppercase text-white">
                                            {event.title}
                                        </p>
                                        {isUpcoming(event.date) ? (
                                            <span className="badge-upcoming">Upcoming</span>
                                        ) : (
                                            <span className="badge-past">Past</span>
                                        )}
                                    </div>
                                    <p className="text-sm" style={{ color: "rgba(255,255,255,0.35)" }}>
                                        {new Date(event.date).toLocaleDateString("en-IN", {
                                            day: "numeric",
                                            month: "short",
                                            year: "numeric",
                                        })}{" "}
                                        — {event.location}
                                    </p>
                                </div>
                            </div>
                            <div className="flex gap-3">
                                <Link
                                    href={`/admin/events/${event.id}/edit`}
                                    className="btn-ghost-cyan"
                                    style={{ padding: "6px 16px", fontSize: "12px", borderRadius: "10px" }}
                                >
                                    Edit
                                </Link>
                                <button
                                    onClick={() => deleteEvent(event.id)}
                                    className="btn-danger"
                                >
                                    Delete
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}