"use client";

import { useEffect, useRef } from "react";

export default function ParticleBackground() {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        let dpr = Math.min(window.devicePixelRatio || 1, 1.5);

        const setSize = () => {
            dpr = Math.min(window.devicePixelRatio || 1, 1.5);
            canvas.width = window.innerWidth * dpr;
            canvas.height = window.innerHeight * dpr;
            ctx.scale(dpr, dpr);
        };
        setSize();

        // Reduced particle count for lighter rendering
        const particles: {
            x: number; y: number;
            vx: number; vy: number;
            size: number; opacity: number;
            color: "cyan" | "purple";
        }[] = [];

        const count = 28;
        const w = window.innerWidth;
        const h = window.innerHeight;
        for (let i = 0; i < count; i++) {
            particles.push({
                x: Math.random() * w,
                y: Math.random() * h,
                vx: (Math.random() - 0.5) * 0.2,
                vy: (Math.random() - 0.5) * 0.2,
                size: Math.random() * 1.2 + 0.3,
                opacity: Math.random() * 0.2 + 0.04,
                color: Math.random() < 0.75 ? "cyan" : "purple",
            });
        }

        let animId: number;
        let lastTime = 0;
        const frameDuration = 1000 / 30; // Cap at 30fps

        // Pre-compute connection threshold squared to avoid sqrt
        const connDistSq = 80 * 80;

        const draw = (time: number) => {
            animId = requestAnimationFrame(draw);

            // Throttle to ~30fps
            const delta = time - lastTime;
            if (delta < frameDuration) return;
            lastTime = time - (delta % frameDuration);

            const cw = canvas.width / dpr;
            const ch = canvas.height / dpr;
            ctx.clearRect(0, 0, cw, ch);

            // Connection lines — use squared distance to avoid sqrt
            for (let i = 0; i < particles.length; i++) {
                for (let j = i + 1; j < particles.length; j++) {
                    const dx = particles[i].x - particles[j].x;
                    const dy = particles[i].y - particles[j].y;
                    const distSq = dx * dx + dy * dy;
                    if (distSq < connDistSq) {
                        const alpha = 0.03 * (1 - Math.sqrt(distSq) / 80);
                        ctx.beginPath();
                        ctx.strokeStyle = `rgba(0, 229, 255, ${alpha})`;
                        ctx.lineWidth = 0.5;
                        ctx.moveTo(particles[i].x, particles[i].y);
                        ctx.lineTo(particles[j].x, particles[j].y);
                        ctx.stroke();
                    }
                }
            }

            // Particles
            for (let i = 0; i < particles.length; i++) {
                const p = particles[i];
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
                if (p.color === "cyan") {
                    ctx.fillStyle = `rgba(0, 229, 255, ${p.opacity})`;
                } else {
                    ctx.fillStyle = `rgba(168, 85, 247, ${p.opacity})`;
                }
                ctx.fill();

                p.x += p.vx;
                p.y += p.vy;

                if (p.x < 0 || p.x > cw) p.vx *= -1;
                if (p.y < 0 || p.y > ch) p.vy *= -1;
            }
        };

        animId = requestAnimationFrame(draw);

        const handleResize = () => {
            ctx.setTransform(1, 0, 0, 1, 0, 0);
            setSize();
        };
        window.addEventListener("resize", handleResize, { passive: true });

        return () => {
            cancelAnimationFrame(animId);
            window.removeEventListener("resize", handleResize);
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            className="fixed top-0 left-0 w-full h-full pointer-events-none"
            style={{ zIndex: 0, opacity: 0.25, willChange: "transform" }}
            aria-hidden="true"
        />
    );
}