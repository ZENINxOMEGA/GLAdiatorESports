"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { NewsPost } from "@/types";
import Link from "next/link";
import AdminPageHeader from "@/components/admin/AdminPageHeader";
import Spinner from "@/components/admin/Spinner";

export default function AdminNewsPage() {
    const supabase = createClient();

    const [posts, setPosts] = useState<NewsPost[]>([]);
    const [loading, setLoading] = useState(true);

    const [revision, setRevision] = useState(0);

    const deletePost = async (id: number) => {
        const confirmed = confirm("Are you sure you want to delete this post?");
        if (!confirmed) return;
        await supabase.from("news").delete().eq("id", id);
        setRevision(value => value + 1);
    };

    useEffect(() => {
        let active = true;
        async function load() {
                const { data } = await supabase
                    .from("news")
                    .select("*")
                    .order("date", { ascending: false });
                if (!active) return;
                setPosts((data as NewsPost[]) ?? []);
                setLoading(false);
        }
        void load();
        return () => { active = false; };
    }, [revision, supabase]);

    return (
        <div>
            <AdminPageHeader
                title={<>Manage <span className="admin-accent">News</span></>}
                subtitle={`${posts.length} post${posts.length !== 1 ? "s" : ""} published`}
                newLabel="New Post"
                newHref="/admin/news/new"
            />

            {loading ? (
                <Spinner />
            ) : posts.length === 0 ? (
                <div
                    className="rounded-sm p-16 text-center"
                    style={{
                        background: "rgba(255,255,255,0.02)",
                        border: "1px solid rgba(255,255,255,0.06)",
                    }}
                >
                    <p style={{ color: "rgba(255,255,255,0.68)" }}>No posts yet.</p>
                    <p className="text-xs mt-2" style={{ color: "rgba(255,255,255,0.62)" }}>
                        Publish your first news article.
                    </p>
                </div>
            ) : (
                <div className="space-y-3">
                    {posts.map((post, i) => (
                        <div
                            key={post.id}
                            className="admin-entry rounded-sm"
                            style={{
                                background: "rgba(255,255,255,0.03)",
                                border: "1px solid rgba(255,255,255,0.06)",
                                animation: `fadeInUp 0.4s cubic-bezier(0.16, 1, 0.3, 1) ${i * 50}ms both`,
                            }}
                        >
                            <div className="flex items-center gap-4">
                                <div
                                    className="w-10 h-10 rounded-sm flex items-center justify-center shrink-0"
                                    style={{
                                        background: "rgba(255,176,146,0.08)",
                                        border: "1px solid rgba(255,176,146,0.15)",
                                    }}
                                >
                                    <svg
                                        className="w-5 h-5"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        stroke="#ffb092"
                                        strokeWidth={1.5}
                                    >
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
                                    </svg>
                                </div>
                                <div>
                                    <p className="font-display font-bold uppercase text-white">
                                        {post.title}
                                    </p>
                                    <p className="text-sm" style={{ color: "rgba(255,255,255,0.68)" }}>
                                        {new Date(post.date).toLocaleDateString("en-IN", {
                                            day: "numeric",
                                            month: "short",
                                            year: "numeric",
                                        })}{" "}
                                        {post.author && `— ${post.author}`}
                                    </p>
                                </div>
                            </div>
                            <div className="flex flex-wrap gap-3">
                                <Link
                                    href={`/admin/news/${post.id}/edit`}
                                    className="btn-edit"
                                >
                                    Edit
                                </Link>
                                <button
                                    onClick={() => deletePost(post.id)}
                                    className="btn-danger"
                                >
                                    Delete
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}