import SectionHeader from "@/components/layout/SectionHeader";
import Story from "@/components/news/Story";
import { createClient } from "@/lib/supabase/server";
import { NewsPost } from "@/types";
import { notFound } from "next/navigation";

export default async function NewsPostPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  const supabase = await createClient();

  const { data: post } = await supabase.from("news").select("*").eq("id", id).single();

  if (!post) notFound();

  const p = post as NewsPost;

  return (
    <article className="wrap page article">
      <SectionHeader title={p.title} back="News" />
      <Story post={p} />
    </article>
  );
}
