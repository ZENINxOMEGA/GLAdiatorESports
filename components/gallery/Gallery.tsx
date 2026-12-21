"use client";

import Image from "next/image";
import { useState } from "react";
import type { GalleryItem } from "@/types";
import Viewer from "@/components/ui/Viewer";
import StaggeredGrid from "@/components/ui/StaggeredGrid";

export default function Gallery({ items }: { items: GalleryItem[] }) {
  const [index, setIndex] = useState<number | null>(null);
  if (!items.length) return <p className="empty">No highlights published yet.</p>;
  const selected = index === null ? undefined : items[index];

  return (
    <>
      <StaggeredGrid className="photos">
        {items.map((item, i) => (
          <button
            key={item.id}
            className="photo"
            aria-haspopup="dialog"
            onClick={() => setIndex(i)}
          >
            <span className="cover">
              {item.type === "video" ? (
                <video muted preload="metadata" src={item.url} />
              ) : (
                <Image unoptimized width={1200} height={800} src={item.url} loading="lazy" alt="" />
              )}
            </span>
            <strong>{item.title} ↗</strong>
          </button>
        ))}
      </StaggeredGrid>
      {selected && index !== null && (
        <Viewer close={() => setIndex(null)} label={selected.title}>
          <figure key={selected.id}>
            {selected.type === "video" ? (
              <video controls src={selected.url} />
            ) : (
              <Image
                unoptimized
                width={1200}
                height={800}
                src={selected.url}
                alt={selected.title}
              />
            )}
            <figcaption aria-live="polite">
              <h3>{selected.title}</h3>
              {selected.description}
            </figcaption>
          </figure>
          {items.length > 1 && (
            <div className="actions">
              <button
                className="jump"
                onClick={() => setIndex((index + items.length - 1) % items.length)}
              >
                ← Previous
              </button>
              <span>
                {index + 1} / {items.length}
              </span>
              <button className="jump" onClick={() => setIndex((index + 1) % items.length)}>
                Next →
              </button>
            </div>
          )}
        </Viewer>
      )}
    </>
  );
}
