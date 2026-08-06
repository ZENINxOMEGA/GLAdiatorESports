import { createClient } from "@/lib/supabase/server";
import SectionHeader from "@/components/layout/SectionHeader";
import StaggeredGrid from "@/components/ui/StaggeredGrid";
import GlowCard from "@/components/ui/GlowCard";

import type { Metadata } from "next";

export const revalidate = 60; // ISR revalidation

export const metadata: Metadata = {
    title: "Gallery",
    description: "Photos and highlights from GLAdiator Esports tournaments, events, and club activities.",
};

interface GalleryItem {
    id: number;
    title: string;
    url: string;
    description: string;
}

export default async function GalleryPage() {
    const supabase = await createClient();

    const { data, error } = await supabase
        .from("gallery")
        .select("*")
        .order("id", { ascending: false });

    if (error) {
        console.error("Error fetching gallery:", error);
        throw new Error("Failed to load gallery items");
    }

    const photos = (data as GalleryItem[]) ?? [];

    return (
        <section className="max-w-7xl mx-auto px-4 pt-28 pb-20">
            <SectionHeader
                eyebrow="Moments"
                title={
                    <>
                        Photo{" "}
                        <span className="gradient-text-cyan">Gallery</span>
                    </>
                }
                description="Highlights from our tournaments, events, and club activities."
            />

            {photos.length > 0 ? (
                <StaggeredGrid className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
                    {photos.map((photo) => (
                        <GlowCard key={photo.id} glowColor="cyan">
                            <div className="relative aspect-video overflow-hidden rounded-t-2xl">
                                <img
                                    src={photo.url}
                                    alt={photo.title}
                                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                                    loading="lazy"
                                />
                            </div>
                            <div className="p-5">
                                <h3
                                    className="font-display text-lg font-bold mb-1"
                                    style={{
                                        fontFamily: "'Syne', sans-serif",
                                        color: "#ffffff",
                                    }}
                                >
                                    {photo.title}
                                </h3>
                                {photo.description && (
                                    <p
                                        className="text-sm leading-relaxed"
                                        style={{ color: "rgba(255,255,255,0.45)" }}
                                    >
                                        {photo.description}
                                    </p>
                                )}
                            </div>
                        </GlowCard>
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
                        No photos yet.
                    </p>
                    <p className="text-xs mt-2" style={{ color: "rgba(255,255,255,0.2)" }}>
                        Check back soon for event highlights and club moments.
                    </p>
                </div>
            )}
        </section>
    );
}