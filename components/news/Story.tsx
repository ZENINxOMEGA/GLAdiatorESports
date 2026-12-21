import Image from "next/image";
import { dateLabel } from "@/lib/fixtures";
import type { NewsPost } from "@/types";

export default function Story({ post }: { post: NewsPost }) {
  return (
    <>
      <p className="stamp">
        {[dateLabel(post.date), post.author, ...(post.category_tags ?? [])]
          .filter(Boolean)
          .join(" / ")}
      </p>
      {post.image_url && (
        <Image unoptimized width={1200} height={800} src={post.image_url} alt="" />
      )}
      <p>{post.content}</p>
    </>
  );
}
