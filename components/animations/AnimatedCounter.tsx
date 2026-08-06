"use client";

import { useRef } from "react";
import {
    motion,
    useSpring,
    useTransform,
    useInView,
    useMotionValue,
    MotionValue,
} from "framer-motion";

interface AnimatedCounterProps {
    value: string;
    label: string;
}

function parseNumericPart(val: string): { num: number; suffix: string } {
    const match = val.match(/^([\d.]+)(.*)$/);
    if (match) return { num: parseFloat(match[1]), suffix: match[2] };
    return { num: 0, suffix: val };
}

function AnimatedNumber({ motionVal, suffix }: { motionVal: MotionValue<number>; suffix: string }) {
    const display = useTransform(motionVal, (v) => `${Math.round(v)}${suffix}`);
    return <motion.span>{display}</motion.span>;
}

export default function AnimatedCounter({ value, label }: AnimatedCounterProps) {
    const ref = useRef<HTMLDivElement>(null);
    const isInView = useInView(ref, { once: true, margin: "-50px" });

    const { num, suffix } = parseNumericPart(value);
    const isNumeric = num > 0;

    const motionVal = useMotionValue(0);
    const springVal = useSpring(motionVal, {
        stiffness: 60,
        damping: 20,
        mass: 1,
    });

    // Trigger the spring when in view
    if (isInView && isNumeric && motionVal.get() === 0) {
        motionVal.set(num);
    }

    return (
        <div ref={ref} className="group text-center">
            <motion.p
                className="font-display text-3xl md:text-4xl font-bold mb-2"
                style={{
                    fontFamily: "'Syne', sans-serif",
                    background: "linear-gradient(135deg, #00e5ff 0%, #a855f7 100%)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                }}
                initial={{ opacity: 0, y: 12 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            >
                {isNumeric ? (
                    <AnimatedNumber motionVal={springVal} suffix={suffix} />
                ) : (
                    value
                )}
            </motion.p>
            <motion.p
                className="text-[10px] font-medium uppercase tracking-widest"
                style={{ color: "rgba(255,255,255,0.35)", letterSpacing: "0.12em" }}
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : { opacity: 0 }}
                transition={{ duration: 0.4, delay: 0.2 }}
            >
                {label}
            </motion.p>
        </div>
    );
}
