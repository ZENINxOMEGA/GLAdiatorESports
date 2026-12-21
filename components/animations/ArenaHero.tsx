"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { motion, useReducedMotion, useSpring } from "framer-motion";
import MagneticButton from "@/components/ui/MagneticButton";
import { ArrowRightIcon } from "@/components/ui/Icons";

const spring = { stiffness: 120, damping: 22 };
const games = ["Valorant", "BGMI", "Free Fire", "FIFA"];

export default function ArenaHero() {
  const [charged, setCharged] = useState(false);
  const [paused, setPaused] = useState(false);
  const reduced = useReducedMotion();
  const field = useRef<HTMLDivElement>(null);
  const x = useSpring(0, spring);
  const y = useSpring(0, spring);

  function aim(e: React.PointerEvent<HTMLElement>) {
    if (reduced || e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    x.set((0.5 - (e.clientX - rect.left) / rect.width) * 26);
    y.set((0.5 - (e.clientY - rect.top) / rect.height) * 16);
  }

  function toggle() {
    setCharged(!charged);
    if (reduced || !field.current) return;
    const sparks = Array.from(field.current.children);
    sparks.forEach((spark, i) => {
      spark.getAnimations().forEach((animation) => animation.cancel());
      const angle = (i * 360) / sparks.length;
      const reach = 14 + (i % 7) * 4;
      spark.animate(
        [
          { transform: "rotate(" + angle + "deg) translateX(1vw)", opacity: 1 },
          {
            transform: "rotate(" + angle + "deg) translateX(" + reach + "vw) scaleX(.15)",
            opacity: 0,
          },
        ],
        { duration: 500 + (i % 4) * 60, easing: "ease-out" },
      );
    });
  }

  return (
    <>
      <section
        className={"hero" + (charged ? " charged" : "")}
        aria-labelledby="club"
        onPointerMove={aim}
        onPointerLeave={() => {
          x.set(0);
          y.set(0);
        }}
      >
        <motion.div className="art" style={reduced ? undefined : { x, y }}>
          <Image src="/images/arena.webp" alt="" fill preload unoptimized />
        </motion.div>
        <div className="wrap">
          <div className="lockup">
            <p className="kicker">
              <i />
              GLA University’s official esports club
            </p>
            <h1 id="club" aria-label="GLAdiator Esports">
              <span>
                <b>Gladiator</b>
              </span>
              <span>
                <b>Esports</b>
              </span>
            </h1>
            <div className="actions">
              <MagneticButton>
                <Link className="action hot" href="/contact">
                  Join the club <ArrowRightIcon />
                </Link>
              </MagneticButton>
              <Link className="jump" href="/teams">
                Our teams <ArrowRightIcon />
              </Link>
            </div>
          </div>
        </div>
        <div ref={field} className="impact" aria-hidden="true">
          {Array.from({ length: 36 }, (_, i) => (
            <i key={i} />
          ))}
        </div>
        <div key={String(charged)} className="cut" aria-hidden="true" />
      </section>
      <div className="ribbon">
        <div className="ticker">
          <div className="tape" style={{ animationPlayState: paused ? "paused" : "running" }}>
            {[0, 1, 2, 3].map((n) => (
              <div key={n} aria-hidden={n > 0}>
                {games.map((game) => (
                  <span key={game}>
                    <i />
                    {game}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
        <button
          className="ticker-toggle"
          aria-label={paused ? "Play game ticker" : "Pause game ticker"}
          onClick={() => setPaused(!paused)}
        >
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d={paused ? "M6 3v18l14-9z" : "M5 4h5v16H5zm9 0h5v16h-5z"} />
          </svg>
        </button>
        <button className="power" aria-pressed={charged} onClick={toggle}>
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M14 0 2 14h8L8 24 22 8h-9z" />
          </svg>
          Overdrive <span aria-hidden="true" />
        </button>
      </div>
    </>
  );
}
