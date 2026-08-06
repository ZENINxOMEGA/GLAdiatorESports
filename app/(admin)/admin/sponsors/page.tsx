"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { Sponsor } from "@/types";
import Link from "next/link";
import AdminPageHeader from "@/components/admin/AdminPageHeader";
import Spinner from "@/components/admin/Spinner";
import EmptyState from "@/components/admin/EmptyState";

export default function AdminSponsorsPage() {
    const supabase = createClient();

    const [sponsors, setSponsors] = useState<Sponsor[]>([]);
    const [loading, setLoading] = useState(true);

    const fetchSponsors = async () => {
        const { data } = await supabase
            .from("sponsors")
            .select("*")
            .order("tier", { ascending: true });
        setSponsors((data as Sponsor[]) ?? []);
        setLoading(false);
    };

    const deleteSponsor = async (id: number) => {
        const confirmed = confirm("Are you sure you want to delete this sponsor?");
        if (!confirmed) return;
        await supabase.from("sponsors").delete().eq("id", id);
        fetchSponsors();
    };

    useEffect(() => {
        fetchSponsors();
    }, []);

    const tierStyle = (tier: string) => {
        if (tier === "Gold") return { color: "#fbbf24", bg: "rgba(251,191,36,0.08)", border: "rgba(251,191,36,0.15)" };
        if (tier === "Silver") return { color: "#94a3b8", bg: "rgba(148,163,184,0.08)", border: "rgba(148,163,184,0.15)" };
        return { color: "#fb923c", bg: "rgba(251,146,60,0.08)", border: "rgba(251,146,60,0.15)" };
    };

    return (
        <div>
            <AdminPageHeader
                title={<>Manage <span className="gradient-text-cyan">Sponsors</span></>}
                subtitle={`${sponsors.length} sponsor${sponsors.length !== 1 ? "s" : ""} registered`}
                newLabel="New Sponsor"
                newHref="/admin/sponsors/new"
            />

            {loading ? (
                <Spinner />
            ) : sponsors.length === 0 ? (
                <div
                    className="rounded-2xl p-16 text-center"
                    style={{
                        background: "rgba(255,255,255,0.02)",
                        border: "1px solid rgba(255,255,255,0.06)",
                    }}
                >
                    <p style={{ color: "rgba(255,255,255,0.35)" }}>No sponsors yet.</p>
                    <p className="text-xs mt-2" style={{ color: "rgba(255,255,255,0.2)" }}>
                        Add your first sponsor partnership.
                    </p>
                </div>
            ) : (
                <div className="space-y-3">
                    {sponsors.map((sponsor, i) => {
                        const ts = tierStyle(sponsor.tier);
                        return (
                            <div
                                key={sponsor.id}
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
                                            background: ts.bg,
                                            border: `1px solid ${ts.border}`,
                                        }}
                                    >
                                        <svg
                                            className="w-5 h-5"
                                            fill="none"
                                            viewBox="0 0 24 24"
                                            stroke={ts.color}
                                            strokeWidth={1.5}
                                        >
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                                        </svg>
                                    </div>
                                    <div>
                                        <p className="font-display font-bold uppercase text-white">
                                            {sponsor.name}
                                        </p>
                                        <p
                                            className="text-xs uppercase tracking-widest font-medium"
                                            style={{ color: ts.color }}
                                        >
                                            {sponsor.tier}
                                        </p>
                                    </div>
                                </div>
                                <div className="flex gap-3">
                                    <Link
                                        href={`/admin/sponsors/${sponsor.id}/edit`}
                                        className="btn-ghost-cyan"
                                        style={{ padding: "6px 16px", fontSize: "12px", borderRadius: "10px" }}
                                    >
                                        Edit
                                    </Link>
                                    <button
                                        onClick={() => deleteSponsor(sponsor.id)}
                                        className="btn-danger"
                                    >
                                        Delete
                                    </button>
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}
        </div>
    );
}