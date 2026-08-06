"use client";

import { useRef, useCallback } from "react";
import type { ReactNode, CSSProperties } from "react";

interface GlowCardProps {
    children: ReactNode;
    className?: string;
    style?: CSSProperties;
    glowColor?: "cyan" | "purple";
    onClick?: () => void;
    as?: "div" | "article" | "section";
}

const MAX_TILT = 4; // degrees

export default function GlowCard({
    children,
    className = "",
    style,
    glowColor = "cyan",
    onClick,
    as: Tag = "div",
}: GlowCardProps) {
    const cardRef = useRef<HTMLDivElement>(null);
    const glowRef = useRef<HTMLDivElement>(null);
    const outerRef = useRef<HTMLDivElement>(null);

    const colors = {
        cyan: {
            glow: "rgba(0, 229, 255, 0.18)",
            border: "rgba(0, 229, 255, 0.30)",
            borderHover: "rgba(0, 229, 255, 0.30)",
            shadow: "0 0 60px rgba(0, 229, 255, 0.07)",
        },
        purple: {
            glow: "rgba(168, 85, 247, 0.18)",
            border: "rgba(168, 85, 247, 0.30)",
            borderHover: "rgba(168, 85, 247, 0.30)",
            shadow: "0 0 60px rgba(168, 85, 247, 0.07)",
        },
    };

    const c = colors[glowColor];

    const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
        const card = cardRef.current;
        const glow = glowRef.current;
        const outer = outerRef.current;
        if (!card || !glow || !outer) return;

        const rect = outer.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        // Glow effect
        glow.style.opacity = "1";
        glow.style.background = `radial-gradient(300px circle at ${x}px ${y}px, ${c.glow} 0%, transparent 65%)`;
        card.style.borderColor = c.borderHover;
        card.style.boxShadow = `0 8px 32px rgba(0,0,0,0.4), ${c.shadow}`;

        // Tilt effect — subtle 3D perspective
        const rotateX = ((y - centerY) / centerY) * -MAX_TILT;
        const rotateY = ((x - centerX) / centerX) * MAX_TILT;
        outer.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    }, [c]);

    const handleMouseLeave = useCallback(() => {
        const card = cardRef.current;
        const glow = glowRef.current;
        const outer = outerRef.current;
        if (!card || !glow || !outer) return;

        glow.style.opacity = "0";
        card.style.borderColor = "rgba(255,255,255,0.08)";
        card.style.boxShadow = "none";
        outer.style.transform = "perspective(800px) rotateX(0deg) rotateY(0deg)";
    }, []);

    return (
        <Tag
            ref={outerRef}
            onClick={onClick}
            style={{
                position: "relative",
                borderRadius: "16px",
                background: "rgba(255,255,255,0.025)",
                border: "1px solid rgba(255,255,255,0.08)",
                overflow: "hidden",
                transition: "border-color 0.3s ease, box-shadow 0.3s ease, transform 0.3s cubic-bezier(0.16,1,0.3,1)",
                ...(onClick ? { cursor: "pointer" } : {}),
                ...style,
            }}
            className={className}
        >
            {/* Inner div for mouse tracking (needs div for ref) */}
            <div
                ref={cardRef}
                className="absolute inset-0 rounded-2xl pointer-events-none"
                style={{
                    border: "1px solid rgba(255,255,255,0.08)",
                    transition: "border-color 0.3s ease, box-shadow 0.3s ease",
                }}
            />

            {/* Mouse-tracking glow layer */}
            <div
                ref={glowRef}
                className="absolute inset-0 pointer-events-none rounded-2xl transition-opacity duration-300"
                style={{ opacity: 0, zIndex: 0 }}
                aria-hidden="true"
            />

            {/* Top edge highlight */}
            <div
                className="absolute inset-x-0 top-0 h-px pointer-events-none"
                style={{
                    background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.08), transparent)",
                }}
                aria-hidden="true"
            />

            {/* Content */}
            <div
                className="relative h-full w-full"
                style={{ zIndex: 1 }}
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
            >
                {children}
            </div>
        </Tag>
    );
}
