"use client";

import { useRef } from "react";
import { motion, useInView, type Variants } from "framer-motion";

interface BlurTextProps {
    children: React.ReactNode;
    className?: string;
    delay?: number;
}

const containerVariants: Variants = {
    hidden: {},
    visible: {
        transition: {
            staggerChildren: 0.04,
        },
    },
};

const wordVariants: Variants = {
    hidden: {
        opacity: 0,
        filter: "blur(8px)",
        y: 8,
    },
    visible: {
        opacity: 1,
        filter: "blur(0px)",
        y: 0,
        transition: {
            duration: 0.5,
            ease: [0.16, 1, 0.3, 1],
        },
    },
};

export default function BlurText({
    children,
    className = "",
    delay = 0,
}: BlurTextProps) {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-60px" });

    // If children is a string, split into words and animate each
    if (typeof children === "string") {
        const words = children.split(" ");
        return (
            <motion.span
                ref={ref}
                className={`inline ${className}`}
                variants={containerVariants}
                initial="hidden"
                animate={isInView ? "visible" : "hidden"}
                transition={{ delayChildren: delay }}
            >
                {words.map((word, i) => (
                    <motion.span
                        key={i}
                        className="inline-block"
                        variants={wordVariants}
                        style={{ willChange: "transform, opacity, filter" }}
                    >
                        {word}
                        {i < words.length - 1 && "\u00A0"}
                    </motion.span>
                ))}
            </motion.span>
        );
    }

    // If children is JSX, wrap in a single fade+blur
    return (
        <motion.span
            ref={ref}
            className={`inline-block ${className}`}
            initial={{ opacity: 0, filter: "blur(8px)", y: 8 }}
            animate={
                isInView
                    ? { opacity: 1, filter: "blur(0px)", y: 0 }
                    : { opacity: 0, filter: "blur(8px)", y: 8 }
            }
            transition={{
                duration: 0.6,
                delay,
                ease: [0.16, 1, 0.3, 1],
            }}
            style={{ willChange: "transform, opacity, filter" }}
        >
            {children}
        </motion.span>
    );
}
