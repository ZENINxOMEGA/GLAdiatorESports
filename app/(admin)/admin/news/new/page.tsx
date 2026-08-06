"use client";
import toast from "react-hot-toast";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
import Link from "next/link";
import AdminPageHeader from "@/components/admin/AdminPageHeader";

export default function NewNewsPage() {
    const supabase = createClient();

    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [tags, setTags] = useState("");
    const [formData, setFormData] = useState({
        title: "",
        date: "",
        author: "",
        content: "",
    });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        const category_tags = tags
            .split(",")
            .map((t) => t.trim())
            .filter(Boolean);

        const { error } = await supabase.from("news").insert([
            { ...formData, category_tags },
        ]);

        if (error) {
            toast.error("Error creating post: " + error.message);
            setLoading(false);
            return;
        }

        router.push("/admin/news");
    };

    return (
        <div className="max-w-2xl mx-auto">
            <AdminPageHeader
                title={<>New <span className="gradient-text-cyan">Post</span></>}
                subtitle="Publish a news article or announcement"
                backHref="/admin/news"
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
                        <input id="title" type="text" required value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} className="input-field" placeholder="e.g. GLAdiator wins Regional Cup!" />
                    </div>

                    <div>
                        <label htmlFor="date" className="form-label">Date</label>
                        <input id="date" type="date" required value={formData.date} onChange={(e) => setFormData({ ...formData, date: e.target.value })} className="input-field" />
                    </div>

                    <div>
                        <label htmlFor="author" className="form-label">Author</label>
                        <input id="author" type="text" value={formData.author} onChange={(e) => setFormData({ ...formData, author: e.target.value })} className="input-field" placeholder="e.g. Team GLAdiator" />
                    </div>

                    <div>
                        <label htmlFor="content" className="form-label">
                            Category Tags
                            <span className="normal-case tracking-normal ml-2" style={{ color: "rgba(255,255,255,0.2)" }}>(comma separated)</span>
                        </label>
                        <input id="content" type="text" value={tags} onChange={(e) => setTags(e.target.value)} className="input-field" placeholder="e.g. Valorant, Tournament, Win" />
                    </div>

                    <div>
                        <label htmlFor="content" className="form-label">Content</label>
                        <textarea id="content" required rows={8} value={formData.content} onChange={(e) => setFormData({ ...formData, content: e.target.value })} className="input-field resize-none" placeholder="Write the full news post here..." />
                    </div>

                    <div className="pt-2">
                        <button type="submit" disabled={loading} className="btn-primary w-full justify-center" style={{ padding: "13px 28px", fontSize: "14px", letterSpacing: "0.06em" }}>
                            {loading ? (
                                <span className="flex items-center gap-2">
                                    <span className="w-4 h-4 rounded-full border-2 animate-spin" style={{ borderColor: "transparent", borderTopColor: "#050507" }} />
                                    Publishing...
                                </span>
                            ) : "Publish Post"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}