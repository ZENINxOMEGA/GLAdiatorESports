"use client";

import { motion, useReducedMotion, useSpring } from "framer-motion";

export default function MagneticButton({ children }: { children: React.ReactNode }) {
  const reduced = useReducedMotion();
  const x = useSpring(0, { stiffness: 200, damping: 20 });
  const y = useSpring(0, { stiffness: 200, damping: 20 });
  return (
    <motion.div
      style={reduced ? undefined : { x, y }}
      onPointerMove={(e) => {
        if (reduced || e.pointerType !== "mouse") return;
        const box = e.currentTarget.getBoundingClientRect();
        x.set((e.clientX - box.left - box.width / 2) * 0.08);
        y.set((e.clientY - box.top - box.height / 2) * 0.16);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </motion.div>
  );
}
