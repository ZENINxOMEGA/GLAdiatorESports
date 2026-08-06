"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { Member, Team } from "@/types";
import Link from "next/link";
import AdminPageHeader from "@/components/admin/AdminPageHeader";
import Spinner from "@/components/admin/Spinner";
import EmptyState from "@/components/admin/EmptyState";

export default function AdminMembersPage() {
    const supabase = createClient();

    const [members, setMembers] = useState<Member[]>([]);
    const [teams, setTeams] = useState<Team[]>([]);
    const [loading, setLoading] = useState(true);

    const fetchData = async () => {
        const [{ data: membersData }, { data: teamsData }] = await Promise.all([
            supabase.from("members").select("*").order("name"),
            supabase.from("teams").select("*").order("name"),
        ]);
        setMembers((membersData as Member[]) ?? []);
        setTeams((teamsData as Team[]) ?? []);
        setLoading(false);
    };

    const deleteMember = async (id: number) => {
        const confirmed = confirm("Are you sure you want to delete this member?");
        if (!confirmed) return;
        await supabase.from("members").delete().eq("id", id);
        fetchData();
    };

    const getTeamName = (team_id: number) => {
        return teams.find((t) => t.id === team_id)?.name ?? "Unknown";
    };

    useEffect(() => {
        fetchData();
    }, []);

    return (
        <div>
            <AdminPageHeader
                title={<>Manage <span className="gradient-text-cyan">Members</span></>}
                subtitle={`${members.length} member${members.length !== 1 ? "s" : ""} registered`}
                newLabel="New Member"
                newHref="/admin/members/new"
            />

            {loading ? (
                <Spinner />
            ) : members.length === 0 ? (
                <div
                    className="rounded-2xl p-16 text-center"
                    style={{
                        background: "rgba(255,255,255,0.02)",
                        border: "1px solid rgba(255,255,255,0.06)",
                    }}
                >
                    <p style={{ color: "rgba(255,255,255,0.35)" }}>No members yet.</p>
                    <p className="text-xs mt-2" style={{ color: "rgba(255,255,255,0.2)" }}>
                        Add your first team member to get started.
                    </p>
                </div>
            ) : (
                <div className="space-y-3">
                    {members.map((member, i) => (
                        <div
                            key={member.id}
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
                                        background: "rgba(125,211,252,0.08)",
                                        border: "1px solid rgba(125,211,252,0.15)",
                                    }}
                                >
                                    <span className="font-display font-bold text-sm" style={{ color: "#7dd3fc" }}>
                                        {member.name.charAt(0)}
                                    </span>
                                </div>
                                <div>
                                    <p className="font-display font-bold uppercase text-white">
                                        {member.name}
                                    </p>
                                    <p className="text-sm" style={{ color: "rgba(255,255,255,0.35)" }}>
                                        {member.role} — {getTeamName(member.team_id)}
                                    </p>
                                </div>
                            </div>
                            <div className="flex gap-3">
                                <Link
                                    href={`/admin/members/${member.id}/edit`}
                                    className="btn-ghost-cyan"
                                    style={{ padding: "6px 16px", fontSize: "12px", borderRadius: "10px" }}
                                >
                                    Edit
                                </Link>
                                <button
                                    onClick={() => deleteMember(member.id)}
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