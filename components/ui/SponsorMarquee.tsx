"use client";

import { useRef, useEffect, type ReactNode } from "react";

interface SponsorMarqueeProps {
    children: ReactNode;
    /** Speed in pixels per second */
    speed?: number;
    /** Gap between repeated sets in pixels */
    gap?: number;
    className?: string;
    /** Pause on hover */
    pauseOnHover?: boolean;
}

export default function SponsorMarquee({
    children,
    speed = 30,
    gap = 48,
    className = "",
    pauseOnHover = true,
}: SponsorMarqueeProps) {
    const scrollRef = useRef<HTMLDivElement>(null);
    const innerRef = useRef<HTMLDivElement>(null);
    const animRef = useRef<number>(0);
    const offsetRef = useRef(0);
    const isPausedRef = useRef(false);
    const lastTimeRef = useRef(0);

    useEffect(() => {
        const scroll = scrollRef.current;
        const inner = innerRef.current;
        if (!scroll || !inner) return;

        const animate = (time: number) => {
            if (lastTimeRef.current === 0) lastTimeRef.current = time;
            const delta = (time - lastTimeRef.current) / 1000;
            lastTimeRef.current = time;

            if (!isPausedRef.current) {
                offsetRef.current -= speed * delta;

                // Reset when first set scrolls fully out
                const setWidth = inner.scrollWidth / 2;
                if (Math.abs(offsetRef.current) >= setWidth) {
                    offsetRef.current += setWidth;
                }

                inner.style.transform = `translateX(${offsetRef.current}px)`;
            }

            animRef.current = requestAnimationFrame(animate);
        };

        animRef.current = requestAnimationFrame(animate);

        return () => cancelAnimationFrame(animRef.current);
    }, [speed]);

    return (
        <div
            ref={scrollRef}
            className={`overflow-hidden ${className}`}
            onMouseEnter={() => pauseOnHover && (isPausedRef.current = true)}
            onMouseLeave={() => pauseOnHover && (isPausedRef.current = false)}
            role="marquee"
            aria-label="Sponsor logos"
        >
            <div
                ref={innerRef}
                className="flex items-center will-change-transform"
                style={{ gap: `${gap}px` }}
            >
                {/* Original set */}
                {children}
                {/* Duplicated set for seamless loop */}
                {children}
            </div>
        </div>
    );
}
