"use client";

import type { ReactNode } from "react";
import BlurText from "../animations/BlurText";

interface SectionHeaderProps {
    eyebrow?: string;
    title: ReactNode;
    description?: string;
    align?: "left" | "center";
    className?: string;
}

export default function SectionHeader({
    eyebrow,
    title,
    description,
    align = "left",
    className = "",
}: SectionHeaderProps) {
    const textAlign = align === "center" ? "text-center" : "text-left";
    const maxW = align === "center" ? "mx-auto" : "";

    return (
        <div className={`mb-10 ${textAlign} ${className}`}>
            {eyebrow && (
                <div className={`flex ${align === "center" ? "justify-center" : ""} mb-4`}>
                    <span className="chip">{eyebrow}</span>
                </div>
            )}
            <h2
                className="font-display text-4xl md:text-5xl font-bold mb-4"
                style={{
                    fontFamily: "'Syne', sans-serif",
                    color: "#ffffff",
                    lineHeight: 1.05,
                    letterSpacing: "-0.02em",
                }}
            >
                <BlurText>{title}</BlurText>
            </h2>
            {description && (
                <p
                    className={`text-base leading-relaxed max-w-xl ${maxW}`}
                    style={{ color: "rgba(255,255,255,0.45)" }}
                >
                    <BlurText delay={0.15}>{description}</BlurText>
                </p>
            )}
        </div>
    );
}
