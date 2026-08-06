import { createClient } from "@/lib/supabase/server";
import { NewsPost } from "@/types";
import { notFound } from "next/navigation";
import Link from "next/link";

export default async function NewsPostPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;

    const supabase = await createClient();

    const { data: post } = await supabase
        .from("news")
        .select("*")
        .eq("id", id)
        .single();

    if (!post) notFound();

    const p = post as NewsPost;

    return (
        <section className="max-w-3xl mx-auto px-4 pt-28 pb-20">

            {p.category_tags && p.category_tags.length > 0 && (
                <div className="flex flex-wrap gap-2 mb-6">
                    {p.category_tags.map((tag: string) => (
                        <span
                            key={tag}
                            className="chip chip-purple"
                        >
                            {tag}
                        </span>
                    ))}
                </div>
            )}

            <h1
                className="font-display text-4xl md:text-5xl font-bold uppercase mb-6 leading-tight"
                style={{ fontFamily: "'Syne', sans-serif", color: "#ffffff", letterSpacing: "-0.02em" }}
            >
                {p.title}
            </h1>

            <div
                className="flex items-center gap-6 py-4 mb-12"
                style={{ borderTop: "1px solid rgba(255,255,255,0.08)", borderBottom: "1px solid rgba(255,255,255,0.08)" }}
            >
                <div>
                    <p className="text-xs font-semibold uppercase tracking-widest mb-1" style={{ color: "rgba(255,255,255,0.3)" }}>Date</p>
                    <p className="text-sm text-white">
                        {new Date(p.date).toLocaleDateString("en-IN", {
                            day: "numeric",
                            month: "long",
                            year: "numeric",
                        })}
                    </p>
                </div>
                {p.author && (
                    <div>
                        <p className="text-xs font-semibold uppercase tracking-widest mb-1" style={{ color: "rgba(255,255,255,0.3)" }}>Author</p>
                        <p className="text-sm text-white">{p.author}</p>
                    </div>
                )}
            </div>

            <div className="text-lg leading-relaxed whitespace-pre-line mb-16" style={{ color: "rgba(255,255,255,0.55)" }}>
                {p.content}
            </div>

            <Link
                href="/news"
                className="text-sm font-medium uppercase tracking-widest transition-colors duration-200"
                style={{ color: "#a855f7" }}
            >
                « Back to News
            </Link>
        </section>
    );
}