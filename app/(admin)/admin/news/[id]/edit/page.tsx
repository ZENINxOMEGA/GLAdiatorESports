"use client";
import toast from "react-hot-toast";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
import { NewsPost } from "@/types";
import AdminPageHeader from "@/components/admin/AdminPageHeader";
import Spinner from "@/components/admin/Spinner";
import EmptyState from "@/components/admin/EmptyState";

export default function EditNewsPage({ params }: { params: Promise<{ id: string }> }) {
    const supabase = createClient();

    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");
    const [tags, setTags] = useState("");
    const [formData, setFormData] = useState({
        title: "",
        date: "",
        author: "",
        content: "",
    });

    useEffect(() => {
        let active = true;
        const fetchPost = async () => {
            const { id } = await params;
            const { data } = await supabase.from("news").select("*").eq("id", id).single();

            if (!active) return;
            if (data) {
                const post = data as NewsPost;
                setFormData({
                    title: post.title,
                    date: post.date,
                    author: post.author ?? "",
                    content: post.content,
                });
                setTags(post.category_tags?.join(", ") ?? "");
            }
            setStatus(data ? "ready" : "error");
        };

        void fetchPost();
        return () => { active = false; };
    }, [params, supabase]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        const { id } = await params;

        const category_tags = tags.split(",").map((t) => t.trim()).filter(Boolean);

        const { error } = await supabase
            .from("news")
            .update({ ...formData, category_tags })
            .eq("id", id);

        if (error) {
            toast.error("Error updating post: " + error.message);
            setLoading(false);
            return;
        }

        router.push("/admin/news");
    };

    if (status === "loading") return <Spinner />;
    if (status === "error") {
        return (
            <>
                <AdminPageHeader title="Edit post" subtitle="Unable to load this post." backHref="/admin/news" />
                <EmptyState message="Go back to the list and try again." hint="The record may have been removed or the connection interrupted." />
            </>
        );
    }

    return (
        <div className="max-w-2xl mx-auto">
            <AdminPageHeader
                title={<>Edit <span className="admin-accent">Post</span></>}
                subtitle="Update article content"
                backHref="/admin/news"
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
                        <label htmlFor="author" className="form-label">Author</label>
                        <input id="author" type="text" value={formData.author} onChange={(e) => setFormData({ ...formData, author: e.target.value })} className="input-field" />
                    </div>
                    <div>
                        <label htmlFor="content" className="form-label">
                            Category Tags
                            <span className="normal-case tracking-normal ml-2" style={{ color: "rgba(255,255,255,0.2)" }}>(comma separated)</span>
                        </label>
                        <input id="content" type="text" value={tags} onChange={(e) => setTags(e.target.value)} className="input-field" />
                    </div>
                    <div>
                        <label htmlFor="content" className="form-label">Content</label>
                        <textarea id="content" required rows={8} value={formData.content} onChange={(e) => setFormData({ ...formData, content: e.target.value })} className="input-field resize-none" />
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