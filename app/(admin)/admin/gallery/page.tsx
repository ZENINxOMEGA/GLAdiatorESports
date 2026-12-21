"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import AdminPageHeader from "@/components/admin/AdminPageHeader";
import Spinner from "@/components/admin/Spinner";

interface GalleryItem {
    id: number;
    title: string;
    url: string;
    description: string;
    type: string;
}

export default function AdminGalleryPage() {
    const supabase = createClient();

    const [items, setItems] = useState<GalleryItem[]>([]);
    const [loading, setLoading] = useState(true);

    const [revision, setRevision] = useState(0);

    const deleteItem = async (id: number, url: string) => {
        const confirmed = confirm("Delete this photo?");
        if (!confirmed) return;

        const path = url.split("/gallery/")[1];
        if (path) {
            await supabase.storage.from("gallery").remove([path]);
        }

        await supabase.from("gallery").delete().eq("id", id);
        setRevision(value => value + 1);
    };

    useEffect(() => {
        let active = true;
        async function load() {
                const { data } = await supabase
                    .from("gallery")
                    .select("*")
                    .order("id", { ascending: false });
                if (!active) return;
                setItems((data as GalleryItem[]) ?? []);
                setLoading(false);
        }
        void load();
        return () => { active = false; };
    }, [revision, supabase]);

    return (
        <div>
            <AdminPageHeader
                title={<>Manage <span className="admin-accent">Gallery</span></>}
                subtitle={`${items.length} photo${items.length !== 1 ? "s" : ""} uploaded`}
                newLabel="Upload Photo"
                newHref="/admin/gallery/new"
            />

            {loading ? (
                <Spinner />
            ) : items.length === 0 ? (
                <div
                    className="rounded-sm p-16 text-center"
                    style={{
                        background: "rgba(255,255,255,0.02)",
                        border: "1px solid rgba(255,255,255,0.06)",
                    }}
                >
                    <p style={{ color: "rgba(255,255,255,0.68)" }}>No photos uploaded yet.</p>
                    <p className="text-xs mt-2" style={{ color: "rgba(255,255,255,0.62)" }}>
                        Upload your first photo to get started.
                    </p>
                </div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                    {items.map((item, i) => (
                        <div
                            key={item.id}
                            className="group rounded-sm overflow-hidden transition-all duration-300"
                            style={{
                                background: "rgba(255,255,255,0.03)",
                                border: "1px solid rgba(255,255,255,0.06)",
                                animation: `fadeInUp 0.4s cubic-bezier(0.16, 1, 0.3, 1) ${i * 60}ms both`,
                            }}
                        >
                            <div className="relative aspect-video overflow-hidden">
                                <Image unoptimized width={1200} height={800}
                                    src={item.url}
                                    alt={item.title}
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                />
                                {/* Hover overlay */}
                                <div
                                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end"
                                    style={{
                                        background: "linear-gradient(to top, rgba(5,5,7,0.9) 0%, transparent 60%)",
                                    }}
                                />
                            </div>
                            <div className="p-4">
                                <p className="font-display font-bold text-white uppercase text-sm truncate">
                                    {item.title}
                                </p>
                                {item.description && (
                                    <p
                                        className="text-xs mt-1 line-clamp-2"
                                        style={{ color: "rgba(255,255,255,0.68)" }}
                                    >
                                        {item.description}
                                    </p>
                                )}
                                <button
                                    onClick={() => deleteItem(item.id, item.url)}
                                    className="mt-3 px-3 py-1.5 rounded-lg text-xs uppercase tracking-widest font-medium transition-all duration-200"
                                    style={{
                                        color: "rgba(248,113,113,0.8)",
                                        border: "1px solid rgba(248,113,113,0.15)",
                                        background: "rgba(248,113,113,0.06)",
                                    }}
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