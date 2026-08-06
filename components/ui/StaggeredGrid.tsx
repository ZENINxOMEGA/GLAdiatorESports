"use client";

import { useRef } from "react";
import { motion, useInView, type Variants } from "framer-motion";

interface StaggeredGridProps {
    children: React.ReactNode;
    className?: string;
    /** Delay between each child animation in seconds */
    stagger?: number;
    /** Direction children animate from */
    direction?: "up" | "down" | "left" | "right";
}

const containerVariants: Variants = {
    hidden: {},
    visible: (stagger: number) => ({
        transition: {
            staggerChildren: stagger,
        },
    }),
};

const itemVariants = (direction: string): Variants => ({
    hidden: {
        opacity: 0,
        y: direction === "up" ? 24 : direction === "down" ? -24 : 0,
        x: direction === "left" ? 24 : direction === "right" ? -24 : 0,
        scale: 0.97,
    },
    visible: {
        opacity: 1,
        y: 0,
        x: 0,
        scale: 1,
        transition: {
            duration: 0.5,
            ease: [0.16, 1, 0.3, 1],
        },
    },
});

export default function StaggeredGrid({
    children,
    className = "",
    stagger = 0.08,
    direction = "up",
}: StaggeredGridProps) {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-40px" });

    const variants = itemVariants(direction);

    return (
        <motion.div
            ref={ref}
            className={className}
            variants={containerVariants}
            custom={stagger}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
        >
            {Array.isArray(children)
                ? children.map((child, i) => (
                    <motion.div key={i} variants={variants}>
                        {child}
                    </motion.div>
                ))
                : <motion.div variants={variants}>{children}</motion.div>
            }
        </motion.div>
    );
}
