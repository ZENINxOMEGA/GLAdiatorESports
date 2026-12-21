import type { GalleryItem } from "@/types";
import Gallery from "@/components/gallery/Gallery";
import { createClient } from "@/lib/supabase/server";
import SectionHeader from "@/components/layout/SectionHeader";

import type { Metadata } from "next";

export const revalidate = 60; // ISR revalidation

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Photos and highlights from GLAdiator Esports tournaments, events, and club activities.",
};

export default async function GalleryPage() {
  const db = await createClient();
  const { data, error } = await db.from("gallery").select("*").order("id", { ascending: false });
  if (error) throw new Error("Failed to load gallery");
  return (
    <section className="wrap page">
      <SectionHeader title="Gallery" description="Match days and moments from campus." />
      <Gallery items={(data ?? []) as GalleryItem[]} />
    </section>
  );
}
