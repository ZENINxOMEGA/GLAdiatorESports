"use client";

import { useRef } from "react";
import { motion, useInView, type Variants } from "framer-motion";

interface SplitTextProps {
    text: string;
    className?: string;
    delay?: number;
    tag?: "h1" | "h2" | "h3" | "h4" | "p" | "span";
}

const containerVariants: Variants = {
    hidden: {},
    visible: (staggerDelay: number) => ({
        transition: {
            staggerChildren: staggerDelay / 1000,
        },
    }),
};

const charVariants: Variants = {
    hidden: {
        opacity: 0,
        y: 20,
        filter: "blur(4px)",
    },
    visible: {
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
        transition: {
            duration: 0.4,
            ease: [0.16, 1, 0.3, 1],
        },
    },
};

export default function SplitText({
    text,
    className = "",
    delay = 30,
    tag = "p",
}: SplitTextProps) {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-50px" });

    const Tag = motion[tag as keyof typeof motion] as typeof motion.span;

    return (
        <Tag
            ref={ref}
            className={`inline-block ${className}`}
            variants={containerVariants}
            custom={delay}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
        >
            {text.split("").map((char, i) => (
                <motion.span
                    key={i}
                    className="inline-block"
                    variants={charVariants}
                    style={{ willChange: "transform, opacity, filter" }}
                >
                    {char === " " ? "\u00A0" : char}
                </motion.span>
            ))}
        </Tag>
    );
}