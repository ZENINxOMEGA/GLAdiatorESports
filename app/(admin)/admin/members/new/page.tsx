"use client";
import toast from "react-hot-toast";

import { useState, useEffect } from "react";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
import { Team } from "@/types";
import Link from "next/link";
import AdminPageHeader from "@/components/admin/AdminPageHeader";
import CustomSelect from "@/components/ui/CustomSelect";

export default function NewMemberPage() {
    const supabase = createClient();

    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [teams, setTeams] = useState<Team[]>([]);
    const [formData, setFormData] = useState({
        name: "",
        role: "",
        team_id: "",
        join_year: new Date().getFullYear(),
        bio: "",
    });

    useEffect(() => {
        const fetchTeams = async () => {
            const { data } = await supabase.from("teams").select("*").order("name");
            setTeams((data as Team[]) ?? []);
        };
        fetchTeams();
    }, []);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        const { error } = await supabase.from("members").insert([
            {
                ...formData,
                team_id: Number(formData.team_id),
                join_year: Number(formData.join_year),
            },
        ]);

        if (error) {
            toast.error("Error creating member: " + error.message);
            setLoading(false);
            return;
        }

        router.push("/admin/members");
    };

    return (
        <div className="max-w-2xl mx-auto">
            <AdminPageHeader
                title={<>New <span className="gradient-text-cyan">Member</span></>}
                subtitle="Add a player to the roster"
                backHref="/admin/members"
            />

            <div
                className="rounded-2xl p-6 md:p-8"
                style={{
                    background: "rgba(255,255,255,0.03)",
                    border: "1px solid rgba(255,255,255,0.06)",
                }}
            >
                <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                        <label htmlFor="name" className="form-label">
                            Full Name
                        </label>
                        <input id="name" type="text" required value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} className="input-field" placeholder="e.g. Arjun Sharma" />
                    </div>

                    <div>
                        <label htmlFor="role" className="form-label">
                            Role
                        </label>
                        <input id="role" type="text" required value={formData.role} onChange={(e) => setFormData({ ...formData, role: e.target.value })} className="input-field" placeholder="e.g. Captain, Player, Coach" />
                    </div>

                    <div>
                        <label className="form-label">
                            Team
                        </label>
                        <CustomSelect
                            required
                            placeholder="Select a team..."
                            value={String(formData.team_id)}
                            onChange={(val) => setFormData({ ...formData, team_id: val })}
                            options={teams.map(team => ({ label: team.name, value: String(team.id) }))}
                        />
                    </div>

                    <div>
                        <label htmlFor="join_year" className="form-label">
                            Join Year
                        </label>
                        <input id="join_year" type="number" required value={formData.join_year} onChange={(e) => setFormData({ ...formData, join_year: Number(e.target.value) })} className="input-field" min="2000" max="2100" />
                    </div>

                    <div>
                        <label htmlFor="bio" className="form-label">
                            Bio
                        </label>
                        <textarea id="bio" required rows={4} value={formData.bio} onChange={(e) => setFormData({ ...formData, bio: e.target.value })} className="input-field resize-none" placeholder="Short bio about the member..." />
                    </div>

                    <div className="pt-2">
                        <button type="submit" disabled={loading} className="btn-primary w-full justify-center" style={{ padding: "13px 28px", fontSize: "14px", letterSpacing: "0.06em" }}>
                            {loading ? (
                                <span className="flex items-center gap-2">
                                    <span className="w-4 h-4 rounded-full border-2 animate-spin" style={{ borderColor: "transparent", borderTopColor: "#050507" }} />
                                    Creating...
                                </span>
                            ) : "Create Member"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}