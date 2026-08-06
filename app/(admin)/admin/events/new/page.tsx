"use client";
import toast from "react-hot-toast";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
import Link from "next/link";
import AdminPageHeader from "@/components/admin/AdminPageHeader";

export default function NewEventPage() {
    const supabase = createClient();

    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        title: "",
        date: "",
        location: "",
        description: "",
        link: "",
    });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        const { error } = await supabase.from("events").insert([{
            ...formData,
            link: formData.link.trim() || null,
        }]);

        if (error) {
            toast.error("Error creating event: " + error.message);
            setLoading(false);
            return;
        }

        router.push("/admin/events");
    };

    return (
        <div className="max-w-2xl mx-auto">
            <AdminPageHeader
                title={<>New <span className="gradient-text-cyan">Event</span></>}
                subtitle="Schedule a new tournament or event"
                backHref="/admin/events"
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
                        <label htmlFor="title" className="form-label">Title</label>
                        <input id="title" type="text" required value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} className="input-field" placeholder="e.g. Inter University Valorant Cup" />
                    </div>

                    <div>
                        <label htmlFor="date" className="form-label">Date</label>
                        <input id="date" type="date" required value={formData.date} onChange={(e) => setFormData({ ...formData, date: e.target.value })} className="input-field" />
                    </div>

                    <div>
                        <label htmlFor="location" className="form-label">Location</label>
                        <input id="location" type="text" required value={formData.location} onChange={(e) => setFormData({ ...formData, location: e.target.value })} className="input-field" placeholder="e.g. Online / GLA University Campus" />
                    </div>

                    <div>
                        <label htmlFor="description" className="form-label">Description</label>
                        <textarea id="description" required rows={4} value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} className="input-field resize-none" placeholder="Short description of the event..." />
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
                            {loading ? (
                                <span className="flex items-center gap-2">
                                    <span className="w-4 h-4 rounded-full border-2 animate-spin" style={{ borderColor: "transparent", borderTopColor: "#050507" }} />
                                    Creating...
                                </span>
                            ) : "Create Event"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}