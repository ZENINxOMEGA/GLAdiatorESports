"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { NewsPost } from "@/types";
import GlowCard from "@/components/ui/GlowCard";
import StaggeredGrid from "@/components/ui/StaggeredGrid";

export default function NewsClient({ posts }: { posts: NewsPost[] }) {
    const [selected, setSelected] = useState<NewsPost | null>(null);

    return (
        <>
            {posts.length > 0 ? (
                <StaggeredGrid className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
                    {posts.map((post) => (
                        <div key={post.id} onClick={() => setSelected(post)} className="cursor-pointer">
                            <GlowCard glowColor="purple">
                                <div className="p-6">
                                    {post.category_tags && post.category_tags.length > 0 && (
                                        <div className="flex flex-wrap gap-2 mb-4">
                                            {post.category_tags.map((tag: string) => (
                                                <span
                                                    key={tag}
                                                    className="chip chip-purple"
                                                    style={{ fontSize: "10px", padding: "2px 10px" }}
                                                >
                                                    {tag}
                                                </span>
                                            ))}
                                        </div>
                                    )}

                                    <h2
                                        className="font-display text-xl font-bold mb-3"
                                        style={{
                                            fontFamily: "'Syne', sans-serif",
                                            color: "#ffffff",
                                            lineHeight: 1.2,
                                        }}
                                    >
                                        {post.title}
                                    </h2>

                                    <p
                                        className="text-sm leading-relaxed mb-5"
                                        style={{
                                            color: "rgba(255,255,255,0.45)",
                                            display: "-webkit-box",
                                            WebkitLineClamp: 3,
                                            WebkitBoxOrient: "vertical",
                                            overflow: "hidden",
                                        }}
                                    >
                                        {post.content}
                                    </p>

                                    <div className="flex items-center justify-between">
                                        <p className="text-xs" style={{ color: "rgba(255,255,255,0.3)" }}>
                                            {new Date(post.date).toLocaleDateString("en-IN", {
                                                day: "numeric",
                                                month: "short",
                                                year: "numeric",
                                            })}
                                        </p>
                                        {post.author && (
                                            <p className="text-xs" style={{ color: "rgba(255,255,255,0.3)" }}>
                                                {post.author}
                                            </p>
                                        )}
                                    </div>

                                    <div className="mt-4 flex items-center gap-1.5">
                                        <span className="text-xs" style={{ color: "#a855f7" }}>
                                            Read More
                                        </span>
                                        <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="#a855f7" strokeWidth={2}>
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                        </svg>
                                    </div>
                                </div>
                            </GlowCard>
                        </div>
                    ))}
                </StaggeredGrid>
            ) : (
                <div
                    className="rounded-2xl border p-20 text-center"
                    style={{
                        background: "rgba(255,255,255,0.02)",
                        borderColor: "rgba(255,255,255,0.07)",
                    }}
                >
                    <p className="text-sm" style={{ color: "rgba(255,255,255,0.35)" }}>
                        No posts yet. Check back soon!
                    </p>
                </div>
            )}

            {/* Expanded Modal */}
            <AnimatePresence>
                {selected && (
                    <motion.div
                        className="fixed inset-0 z-50 flex items-center justify-center px-4"
                        onClick={() => setSelected(null)}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.2 }}
                    >
                        {/* Backdrop */}
                        <div
                            className="absolute inset-0"
                            style={{
                                background: "rgba(5,5,7,0.85)",
                                backdropFilter: "blur(8px)",
                                WebkitBackdropFilter: "blur(8px)",
                            }}
                        />

                        {/* Modal Card */}
                        <motion.div
                            className="relative max-w-2xl w-full max-h-[85vh] overflow-y-auto p-8 z-10 rounded-2xl border"
                            style={{
                                background: "rgba(13,13,20,0.95)",
                                borderColor: "rgba(255,255,255,0.10)",
                                backdropFilter: "blur(20px)",
                                WebkitBackdropFilter: "blur(20px)",
                            }}
                            onClick={(e) => e.stopPropagation()}
                            initial={{ opacity: 0, scale: 0.96, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.96, y: 20 }}
                            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                        >
                            {/* Close button */}
                            <button
                                onClick={() => setSelected(null)}
                                className="absolute top-4 right-4 text-xs font-medium uppercase tracking-widest transition-colors duration-200"
                                style={{ color: "rgba(255,255,255,0.35)" }}
                                onMouseEnter={(e) => (e.currentTarget.style.color = "#ffffff")}
                                onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(255,255,255,0.35)")}
                            >
                                ✕ Close
                            </button>

                            {/* Tags */}
                            {selected.category_tags && selected.category_tags.length > 0 && (
                                <div className="flex flex-wrap gap-2 mb-6">
                                    {selected.category_tags.map((tag: string) => (
                                        <span key={tag} className="chip chip-purple">
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            )}

                            <h2
                                className="font-display text-3xl font-bold mb-6 leading-tight"
                                style={{
                                    fontFamily: "'Syne', sans-serif",
                                    color: "#ffffff",
                                }}
                            >
                                {selected.title}
                            </h2>

                            <div
                                className="flex items-center gap-6 py-4 mb-8"
                                style={{
                                    borderTop: "1px solid rgba(255,255,255,0.08)",
                                    borderBottom: "1px solid rgba(255,255,255,0.08)",
                                }}
                            >
                                <div>
                                    <p className="text-xs font-semibold uppercase tracking-widest mb-1" style={{ color: "rgba(255,255,255,0.3)" }}>Date</p>
                                    <p className="text-sm text-white">
                                        {new Date(selected.date).toLocaleDateString("en-IN", {
                                            day: "numeric",
                                            month: "long",
                                            year: "numeric",
                                        })}
                                    </p>
                                </div>
                                {selected.author && (
                                    <div>
                                        <p className="text-xs font-semibold uppercase tracking-widest mb-1" style={{ color: "rgba(255,255,255,0.3)" }}>Author</p>
                                        <p className="text-sm text-white">{selected.author}</p>
                                    </div>
                                )}
                            </div>

                            <div
                                className="text-base leading-relaxed whitespace-pre-line"
                                style={{ color: "rgba(255,255,255,0.55)" }}
                            >
                                {selected.content}
                            </div>

                            <button
                                onClick={() => setSelected(null)}
                                className="mt-8 text-sm font-medium uppercase tracking-widest transition-colors duration-200"
                                style={{ color: "#a855f7" }}
                                onMouseEnter={(e) => (e.currentTarget.style.color = "#c084fc")}
                                onMouseLeave={(e) => (e.currentTarget.style.color = "#a855f7")}
                            >
                                « Back to News
                            </button>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
