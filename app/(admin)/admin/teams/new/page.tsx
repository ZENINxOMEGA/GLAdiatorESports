"use client";
import toast from "react-hot-toast";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
import Link from "next/link";
import AdminPageHeader from "@/components/admin/AdminPageHeader";

export default function NewTeamPage() {
    const supabase = createClient();

    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        name: "",
        game: "",
        description: "",
        active: true,
    });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        const { error } = await supabase.from("teams").insert([formData]);

        if (error) {
            toast.error("Error creating team: " + error.message);
            setLoading(false);
            return;
        }

        router.push("/admin/teams");
    };

    return (
        <div className="max-w-2xl mx-auto">
            <AdminPageHeader
                title={<>New <span className="gradient-text-cyan">Team</span></>}
                subtitle="Add a new team to the roster"
                backHref="/admin/teams"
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
                            Team Name
                        </label>
                        <input id="name"
                            type="text"
                            required
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            className="input-field"
                            placeholder="e.g. Valorant Squad"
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
                            placeholder="e.g. Valorant"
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
                            placeholder="Short description of the team..."
                        />
                    </div>

                    <div className="flex items-center gap-3">
                        <div className="relative">
                            <input
                                type="checkbox"
                                id="active"
                                checked={formData.active}
                                onChange={(e) => setFormData({ ...formData, active: e.target.checked })}
                                className="w-4 h-4 rounded accent-cyan-400"
                                style={{ accentColor: "#00e5ff" }}
                            />
                        </div>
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
                                    Creating...
                                </span>
                            ) : (
                                "Create Team"
                            )}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}