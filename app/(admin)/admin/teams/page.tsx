"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { Team } from "@/types";
import Link from "next/link";
import Spinner from "@/components/admin/Spinner";
import EmptyState from "@/components/admin/EmptyState";
import AdminPageHeader from "@/components/admin/AdminPageHeader";

export default function AdminTeamsPage() {
    const supabase = createClient();

    const [teams, setTeams] = useState<Team[]>([]);
    const [loading, setLoading] = useState(true);

    const fetchTeams = async () => {
        const { data } = await supabase
            .from("teams")
            .select("*")
            .order("name");
        setTeams((data as Team[]) ?? []);
        setLoading(false);
    };

    const deleteTeam = async (id: number) => {
        const confirmed = confirm("Are you sure you want to delete this team?");
        if (!confirmed) return;
        await supabase.from("teams").delete().eq("id", id);
        fetchTeams();
    };

    useEffect(() => {
        fetchTeams();
    }, []);

    return (
        <div>
            <AdminPageHeader
                title={<>Manage <span className="gradient-text-cyan">Teams</span></>}
                subtitle={`${teams.length} team${teams.length !== 1 ? "s" : ""} registered`}
                newLabel="New Team"
                newHref="/admin/teams/new"
            />

            {loading ? (
                <Spinner />
            ) : teams.length === 0 ? (
                <EmptyState 
                    message="No teams yet."
                    hint="Create your first team to get started."
                />
            ) : (
                <div className="space-y-3">
                    {teams.map((team, i) => (
                        <div
                            key={team.id}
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
                                        background: "rgba(0,229,255,0.08)",
                                        border: "1px solid rgba(0,229,255,0.15)",
                                    }}
                                >
                                    <span className="font-display font-bold text-sm" style={{ color: "#00e5ff" }}>
                                        {team.name.charAt(0)}
                                    </span>
                                </div>
                                <div>
                                    <p className="font-display font-bold uppercase text-white">
                                        {team.name}
                                    </p>
                                    <p className="text-sm" style={{ color: "rgba(255,255,255,0.35)" }}>{team.game}</p>
                                </div>
                            </div>
                            <div className="flex gap-3">
                                <Link
                                    href={`/admin/teams/${team.id}/edit`}
                                    className="btn-ghost-cyan"
                                    style={{ padding: "6px 16px", fontSize: "12px", borderRadius: "10px" }}
                                >
                                    Edit
                                </Link>
                                <button
                                    onClick={() => deleteTeam(team.id)}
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