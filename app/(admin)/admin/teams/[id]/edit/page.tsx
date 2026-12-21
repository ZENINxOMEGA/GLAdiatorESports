"use client";
import toast from "react-hot-toast";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
import { Team } from "@/types";
import AdminPageHeader from "@/components/admin/AdminPageHeader";
import Spinner from "@/components/admin/Spinner";
import EmptyState from "@/components/admin/EmptyState";

export default function EditTeamPage({ params }: { params: Promise<{ id: string }> }) {
    const supabase = createClient();

    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");
    const [formData, setFormData] = useState({
        name: "",
        game: "",
        description: "",
        active: true,
    });

    useEffect(() => {
        let active = true;
        const fetchTeam = async () => {
            const { id } = await params;
            const { data } = await supabase
                .from("teams")
                .select("*")
                .eq("id", id)
                .single();

            if (!active) return;
            if (data) {
                const team = data as Team;
                setFormData({
                    name: team.name,
                    game: team.game,
                    description: team.description,
                    active: team.active,
                });
            }
            setStatus(data ? "ready" : "error");
        };

        void fetchTeam();
        return () => { active = false; };
    }, [params, supabase]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        const { id } = await params;

        const { error } = await supabase
            .from("teams")
            .update(formData)
            .eq("id", id);

        if (error) {
            toast.error("Error updating team: " + error.message);
            setLoading(false);
            return;
        }

        router.push("/admin/teams");
    };

    if (status === "loading") return <Spinner />;
    if (status === "error") {
        return (
            <>
                <AdminPageHeader title="Edit team" subtitle="Unable to load this team." backHref="/admin/teams" />
                <EmptyState message="Go back to the list and try again." hint="The record may have been removed or the connection interrupted." />
            </>
        );
    }

    return (
        <div className="max-w-2xl mx-auto">
            <AdminPageHeader
                title={<>Edit <span className="admin-accent">Team</span></>}
                subtitle="Update team details"
                backHref="/admin/teams"
            />

            <div
                className="rounded-sm p-6 md:p-8"
                style={{
                    background: "rgba(255,255,255,0.03)",
                    border: "1px solid rgba(255,255,255,0.06)",
                }}
            >
                <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                        <label htmlFor="name" className="form-label">
                            Team Name
                        </label>
                        <input id="name"
                            type="text"
                            required
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            className="input-field"
                        />
                    </div>

                    <div>
                        <label htmlFor="game" className="form-label">
                            Game
                        </label>
                        <input id="game"
                            type="text"
                            required
                            value={formData.game}
                            onChange={(e) => setFormData({ ...formData, game: e.target.value })}
                            className="input-field"
                        />
                    </div>

                    <div>
                        <label htmlFor="description" className="form-label">
                            Description
                        </label>
                        <textarea id="description"
                            required
                            rows={4}
                            value={formData.description}
                            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                            className="input-field resize-none"
                        />
                    </div>

                    <div className="flex items-center gap-3">
                        <input
                            type="checkbox"
                            id="active"
                            checked={formData.active}
                            onChange={(e) => setFormData({ ...formData, active: e.target.checked })}
                            className="w-4 h-4 rounded"
                            style={{ accentColor: "#ff775d" }}
                        />
                        <label
                            htmlFor="active"
                            className="text-sm"
                            style={{ color: "rgba(255,255,255,0.5)" }}
                        >
                            Active (visible on public site)
                        </label>
                    </div>

                    <div className="pt-2">
                        <button
                            type="submit"
                            disabled={loading}
                            className="btn-primary w-full justify-center"
                            style={{ padding: "13px 28px", fontSize: "14px", letterSpacing: "0.06em" }}
                        >
                            {loading ? (
                                <span className="flex items-center gap-2">
                                    <span
                                        className="w-4 h-4 rounded-full border-2 animate-spin"
                                        style={{ borderColor: "transparent", borderTopColor: "#050507" }}
                                    />
                                    Saving...
                                </span>
                            ) : (
                                "Save Changes"
                            )}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}