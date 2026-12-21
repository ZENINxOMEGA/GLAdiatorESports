"use client";
import toast from "react-hot-toast";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
import { Sponsor } from "@/types";
import AdminPageHeader from "@/components/admin/AdminPageHeader";
import Spinner from "@/components/admin/Spinner";
import EmptyState from "@/components/admin/EmptyState";
import CustomSelect from "@/components/ui/CustomSelect";

export default function EditSponsorPage({ params }: { params: Promise<{ id: string }> }) {
    const supabase = createClient();

    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");
    const [formData, setFormData] = useState({
        name: "",
        website: "",
        logo_url: "",
        tier: "Gold",
    });

    useEffect(() => {
        let active = true;
        const fetchSponsor = async () => {
            const { id } = await params;
            const { data } = await supabase.from("sponsors").select("*").eq("id", id).single();

            if (!active) return;
            if (data) {
                const sponsor = data as Sponsor;
                setFormData({
                    name: sponsor.name,
                    website: sponsor.website,
                    logo_url: sponsor.logo_url ?? "",
                    tier: sponsor.tier,
                });
            }
            setStatus(data ? "ready" : "error");
        };

        void fetchSponsor();
        return () => { active = false; };
    }, [params, supabase]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        const { id } = await params;

        const { error } = await supabase.from("sponsors").update(formData).eq("id", id);

        if (error) {
            toast.error("Error updating sponsor: " + error.message);
            setLoading(false);
            return;
        }

        router.push("/admin/sponsors");
    };

    if (status === "loading") return <Spinner />;
    if (status === "error") {
        return (
            <>
                <AdminPageHeader title="Edit sponsor" subtitle="Unable to load this sponsor." backHref="/admin/sponsors" />
                <EmptyState message="Go back to the list and try again." hint="The record may have been removed or the connection interrupted." />
            </>
        );
    }

    return (
        <div className="max-w-2xl mx-auto">
            <AdminPageHeader
                title={<>Edit <span className="admin-accent">Sponsor</span></>}
                subtitle="Update sponsor details"
                backHref="/admin/sponsors"
            />

            <div className="rounded-sm p-6 md:p-8" style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)" }}>
                <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                        <label htmlFor="name" className="form-label">Sponsor Name</label>
                        <input id="name" type="text" required value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} className="input-field" />
                    </div>
                    <div>
                        <label htmlFor="website" className="form-label">Website URL</label>
                        <input id="website" type="url" required value={formData.website} onChange={(e) => setFormData({ ...formData, website: e.target.value })} className="input-field" />
                    </div>
                    <div>
                        <label htmlFor="logo_url" className="form-label">
                            Logo URL
                            <span className="normal-case tracking-normal ml-2" style={{ color: "rgba(255,255,255,0.2)" }}>(optional)</span>
                        </label>
                        <input id="logo_url" type="text" value={formData.logo_url} onChange={(e) => setFormData({ ...formData, logo_url: e.target.value })} className="input-field" />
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
                            {loading ? (<span className="flex items-center gap-2"><span className="w-4 h-4 rounded-full border-2 animate-spin" style={{ borderColor: "transparent", borderTopColor: "#050507" }} />Saving...</span>) : "Save Changes"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}