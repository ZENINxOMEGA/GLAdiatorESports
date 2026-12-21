"use client";

import Image from "next/image";
import { useState } from "react";
import Link from "next/link";
import type { NewsPost } from "@/types";
import { dateLabel } from "@/lib/fixtures";
import Viewer from "@/components/ui/Viewer";
import StaggeredGrid from "@/components/ui/StaggeredGrid";
import Story from "./Story";

export default function NewsClient({ posts }: { posts: NewsPost[] }) {
  const [post, select] = useState<NewsPost | null>(null);
  if (!posts.length) return <p className="empty">No posts published yet.</p>;
  return (
    <>
      <StaggeredGrid className="stories">
        {posts.map((item) => (
          <button
            className="story"
            key={item.id}
            onClick={() => select(item)}
            aria-haspopup="dialog"
          >
            <span className="cover">
              {item.image_url ? (
                <Image
                  unoptimized
                  width={1200}
                  height={800}
                  src={item.image_url}
                  loading="lazy"
                  alt=""
                />
              ) : (
                <span>GLA</span>
              )}
            </span>
            <time dateTime={item.date}>{dateLabel(item.date)}</time>
            <strong>{item.title}</strong>
            <span className="summary">{item.content}</span>
            <span className="jump">Read story ↗</span>
          </button>
        ))}
      </StaggeredGrid>
      {post && (
        <Viewer close={() => select(null)} label={post.title}>
          <article className="article">
            <h2>{post.title}</h2>
            <Story post={post} />
            <Link className="jump" href={"/news/" + post.id}>
              Open full story ↗
            </Link>
          </article>
        </Viewer>
      )}
    </>
  );
}
