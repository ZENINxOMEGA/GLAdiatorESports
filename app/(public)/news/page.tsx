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
    const { data } = await supabase
        .from("news")
        .select("*")
        .order("date", { ascending: false });

    const posts = (data as NewsPost[]) ?? [];

    return (
        <section className="max-w-7xl mx-auto px-4 pt-28 pb-20">
            <SectionHeader
                eyebrow="Latest"
                title={
                    <>
                        News &{" "}
                        <span className="gradient-text-cyan">Updates</span>
                    </>
                }
                description="Announcements, match results, and everything happening at GLAdiator Esports."
            />
            <NewsClient posts={posts} />
        </section>
    );
}