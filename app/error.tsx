"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function Error({
    error,
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    useEffect(() => {
        console.error(error);
    }, [error]);

    return (
        <section className="min-h-screen flex items-center justify-center px-4">
            <div className="text-center">
                <span className="chip mb-6 inline-flex" style={{ color: "#ef4444", background: "rgba(239,68,68,0.1)", borderColor: "rgba(239,68,68,0.2)" }}>
                    Something went wrong
                </span>
                <h1
                    className="font-display text-8xl font-bold uppercase mb-4"
                    style={{
                        fontFamily: "'Syne', sans-serif",
                        color: "rgba(255,255,255,0.1)",
                    }}
                >
                    Error
                </h1>
                <p
                    className="font-display text-2xl font-bold uppercase mb-6"
                    style={{ fontFamily: "'Syne', sans-serif", color: "rgba(255,255,255,0.5)" }}
                >
                    Unexpected Error
                </p>
                <p className="max-w-md mx-auto mb-10" style={{ color: "rgba(255,255,255,0.35)" }}>
                    Something went wrong on our end. You can try again or head back home.
                </p>
                <div className="flex gap-4 justify-center">
                    <button
                        onClick={reset}
                        className="btn-ghost"
                    >
                        Try Again
                    </button>
                    <Link href="/" className="btn-primary">
                        Back to Home
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                        </svg>
                    </Link>
                </div>
            </div>
        </section>
    );
}