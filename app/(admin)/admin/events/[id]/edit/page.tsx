"use client";
import toast from "react-hot-toast";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
import { Event } from "@/types";
import AdminPageHeader from "@/components/admin/AdminPageHeader";
import Spinner from "@/components/admin/Spinner";
import EmptyState from "@/components/admin/EmptyState";

export default function EditEventPage({ params }: { params: Promise<{ id: string }> }) {
    const supabase = createClient();

    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");
    const [formData, setFormData] = useState({
        title: "",
        date: "",
        location: "",
        description: "",
        link: "",
    });

    useEffect(() => {
        let active = true;
        const fetchEvent = async () => {
            const { id } = await params;
            const { data } = await supabase.from("events").select("*").eq("id", id).single();

            if (!active) return;
            if (data) {
                const event = data as Event;
                setFormData({
                    title: event.title,
                    date: event.date,
                    location: event.location,
                    description: event.description,
                    link: event.link ?? "",
                });
            }
            setStatus(data ? "ready" : "error");
        };

        void fetchEvent();
        return () => { active = false; };
    }, [params, supabase]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        const { id } = await params;

        const { error } = await supabase
            .from("events")
            .update({ ...formData, link: formData.link.trim() || null })
            .eq("id", id);

        if (error) {
            toast.error("Error updating event: " + error.message);
            setLoading(false);
            return;
        }

        router.push("/admin/events");
    };

    if (status === "loading") return <Spinner />;
    if (status === "error") {
        return (
            <>
                <AdminPageHeader title="Edit event" subtitle="Unable to load this event." backHref="/admin/events" />
                <EmptyState message="Go back to the list and try again." hint="The record may have been removed or the connection interrupted." />
            </>
        );
    }

    return (
        <div className="max-w-2xl mx-auto">
            <AdminPageHeader
                title={<>Edit <span className="admin-accent">Event</span></>}
                subtitle="Update event details"
                backHref="/admin/events"
            />

            <div className="rounded-sm p-6 md:p-8" style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)" }}>
                <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                        <label htmlFor="title" className="form-label">Title</label>
                        <input id="title" type="text" required value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} className="input-field" />
                    </div>
                    <div>
                        <label htmlFor="date" className="form-label">Date</label>
                        <input id="date" type="date" required value={formData.date} onChange={(e) => setFormData({ ...formData, date: e.target.value })} className="input-field" />
                    </div>
                    <div>
                        <label htmlFor="location" className="form-label">Location</label>
                        <input id="location" type="text" required value={formData.location} onChange={(e) => setFormData({ ...formData, location: e.target.value })} className="input-field" />
                    </div>
                    <div>
                        <label htmlFor="description" className="form-label">Description</label>
                        <textarea id="description" required rows={4} value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} className="input-field resize-none" />
                    </div>
                    <div>
                        <label htmlFor="link" className="form-label">
                            Registration Link
                            <span className="normal-case tracking-normal ml-2" style={{ color: "rgba(255,255,255,0.2)" }}>(optional)</span>
                        </label>
                        <input id="link" type="url" value={formData.link} onChange={(e) => setFormData({ ...formData, link: e.target.value })} className="input-field" placeholder="https://forms.google.com/..." />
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