"use client";
import toast from "react-hot-toast";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
import { Member, Team } from "@/types";
import AdminPageHeader from "@/components/admin/AdminPageHeader";
import Spinner from "@/components/admin/Spinner";
import EmptyState from "@/components/admin/EmptyState";
import CustomSelect from "@/components/ui/CustomSelect";

export default function EditMemberPage({ params }: { params: Promise<{ id: string }> }) {
    const supabase = createClient();

    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");
    const [teams, setTeams] = useState<Team[]>([]);
    const [formData, setFormData] = useState({
        name: "",
        role: "",
        team_id: "",
        join_year: new Date().getFullYear(),
        bio: "",
    });

    useEffect(() => {
        let active = true;
        const fetchData = async () => {
            const { id } = await params;
            const [{ data: memberData }, { data: teamsData }] = await Promise.all([
                supabase.from("members").select("*").eq("id", id).single(),
                supabase.from("teams").select("*").order("name"),
            ]);

            if (!active) return;
            if (memberData) {
                const member = memberData as Member;
                setFormData({
                    name: member.name,
                    role: member.role,
                    team_id: String(member.team_id),
                    join_year: member.join_year,
                    bio: member.bio,
                });
            }

            setTeams((teamsData as Team[]) ?? []);
            setStatus(memberData && teamsData ? "ready" : "error");
        };

        void fetchData();
        return () => { active = false; };
    }, [params, supabase]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        const { id } = await params;

        const { error } = await supabase
            .from("members")
            .update({
                ...formData,
                team_id: Number(formData.team_id),
                join_year: Number(formData.join_year),
            })
            .eq("id", id);

        if (error) {
            toast.error("Error updating member: " + error.message);
            setLoading(false);
            return;
        }

        router.push("/admin/members");
    };

    if (status === "loading") return <Spinner />;
    if (status === "error") {
        return (
            <>
                <AdminPageHeader title="Edit member" subtitle="Unable to load this member." backHref="/admin/members" />
                <EmptyState message="Go back to the list and try again." hint="The record may have been removed or the connection interrupted." />
            </>
        );
    }

    return (
        <div className="max-w-2xl mx-auto">
            <AdminPageHeader
                title={<>Edit <span className="admin-accent">Member</span></>}
                subtitle="Update member details"
                backHref="/admin/members"
            />

            <div className="rounded-sm p-6 md:p-8" style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)" }}>
                <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                        <label htmlFor="name" className="form-label">Full Name</label>
                        <input id="name" type="text" required value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} className="input-field" />
                    </div>
                    <div>
                        <label htmlFor="role" className="form-label">Role</label>
                        <input id="role" type="text" required value={formData.role} onChange={(e) => setFormData({ ...formData, role: e.target.value })} className="input-field" />
                    </div>
                    <div>
                        <label className="form-label">Team</label>
                        <CustomSelect
                            required
                            placeholder="Select a team..."
                            value={String(formData.team_id)}
                            onChange={(val) => setFormData({ ...formData, team_id: val })}
                            options={teams.map(team => ({ label: team.name, value: String(team.id) }))}
                        />
                    </div>
                    <div>
                        <label htmlFor="join_year" className="form-label">Join Year</label>
                        <input id="join_year" type="number" required value={formData.join_year} onChange={(e) => setFormData({ ...formData, join_year: Number(e.target.value) })} className="input-field" min="2000" max="2100" />
                    </div>
                    <div>
                        <label htmlFor="bio" className="form-label">Bio</label>
                        <textarea id="bio" required rows={4} value={formData.bio} onChange={(e) => setFormData({ ...formData, bio: e.target.value })} className="input-field resize-none" />
                    </div>
                    <div className="pt-2">
                        <button type="submit" disabled={loading} className="btn-primary w-full justify-center" style={{ padding: "13px 28px", fontSize: "14px", letterSpacing: "0.06em" }}>
                            {loading ? (<span className="flex items-center gap-2"><span className="w-4 h-4 rounded-full border-2 animate-spin" style={{ borderColor: "transparent", borderTopColor: "#050507" }} />Saving...</span>) : "Save Changes"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}