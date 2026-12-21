"use client";

import { Children, useEffect, useRef } from "react";

export default function StaggeredGrid({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const list = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (
      !list.current ||
      !window.IntersectionObserver ||
      matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    const observer = new IntersectionObserver((entries) => {
      entries
        .filter((entry) => entry.isIntersecting)
        .forEach(({ target }, index) => {
          observer.unobserve(target);
          target.animate(
            [
              { transform: "translateY(22px)", opacity: 0 },
              { transform: "translateY(0)", opacity: 1 },
            ],
            {
              duration: 350,
              delay: Math.min(index, 5) * 45,
              easing: "ease-out",
              fill: "backwards",
            },
          );
        });
    });
    Array.from(list.current.children).forEach((child) => observer.observe(child));
    return () => observer.disconnect();
  }, [children]);
  return (
    <div ref={list} className={className}>
      {Children.map(children, (child) => child && <div>{child}</div>)}
    </div>
  );
}
