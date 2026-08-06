"use client";
import toast from "react-hot-toast";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
import Link from "next/link";
import AdminPageHeader from "@/components/admin/AdminPageHeader";
import CustomSelect from "@/components/ui/CustomSelect";

export default function NewSponsorPage() {
    const supabase = createClient();

    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        name: "",
        website: "",
        logo_url: "",
        tier: "Gold",
    });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        const { error } = await supabase.from("sponsors").insert([formData]);

        if (error) {
            toast.error("Error creating sponsor: " + error.message);
            setLoading(false);
            return;
        }

        router.push("/admin/sponsors");
    };

    return (
        <div className="max-w-2xl mx-auto">
            <AdminPageHeader
                title={<>New <span className="gradient-text-cyan">Sponsor</span></>}
                subtitle="Add a new sponsor partnership"
                backHref="/admin/sponsors"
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
                        <label htmlFor="name" className="form-label">Sponsor Name</label>
                        <input id="name" type="text" required value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} className="input-field" placeholder="e.g. TechCorp India" />
                    </div>

                    <div>
                        <label htmlFor="website" className="form-label">Website URL</label>
                        <input id="website" type="url" required value={formData.website} onChange={(e) => setFormData({ ...formData, website: e.target.value })} className="input-field" placeholder="https://example.com" />
                    </div>

                    <div>
                        <label htmlFor="logo_url" className="form-label">
                            Logo URL
                            <span className="normal-case tracking-normal ml-2" style={{ color: "rgba(255,255,255,0.2)" }}>(optional — add later)</span>
                        </label>
                        <input id="logo_url" type="text" value={formData.logo_url} onChange={(e) => setFormData({ ...formData, logo_url: e.target.value })} className="input-field" placeholder="https://example.com/logo.png" />
                    </div>

                    <div>
                        <label className="form-label">Tier</label>
                        <CustomSelect
                            required
                            placeholder="Select tier..."
                            value={formData.tier}
                            onChange={(val) => setFormData({ ...formData, tier: val })}
                            options={[
                                { label: "Gold", value: "Gold" },
                                { label: "Silver", value: "Silver" },
                                { label: "Bronze", value: "Bronze" }
                            ]}
                        />
                    </div>

                    <div className="pt-2">
                        <button type="submit" disabled={loading} className="btn-primary w-full justify-center" style={{ padding: "13px 28px", fontSize: "14px", letterSpacing: "0.06em" }}>
                            {loading ? (
                                <span className="flex items-center gap-2">
                                    <span className="w-4 h-4 rounded-full border-2 animate-spin" style={{ borderColor: "transparent", borderTopColor: "#050507" }} />
                                    Creating...
                                </span>
                            ) : "Create Sponsor"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}