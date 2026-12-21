import { createClient } from "@/lib/supabase/server";
import { NewsPost } from "@/types";
import SectionHeader from "@/components/layout/SectionHeader";
import NewsClient from "@/components/news/NewsClient";
import type { Metadata } from "next";

export const revalidate = 60; // ISR revalidation

export const metadata: Metadata = {
  title: "News",
  description: "Announcements, match results, and everything happening at GLAdiator Esports.",
};

export default async function NewsPage() {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("news")
    .select("*")
    .order("date", { ascending: false });

  if (error) throw new Error("Failed to load news");
  const posts = (data as NewsPost[]) ?? [];

  return (
    <section className="wrap page">
      <SectionHeader title="Club news" description="Announcements, match reports and results." />
      <NewsClient posts={posts} />
    </section>
  );
}
