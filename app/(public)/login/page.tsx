"use client";

import { useState, useEffect } from "react";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";

export default function LoginPage() {
    const supabase = createClient();

    const router = useRouter();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [isUnlocked, setIsUnlocked] = useState(false);

    useEffect(() => {
        if (sessionStorage.getItem('admin_unlocked') === 'true') {
            setIsUnlocked(true);
        } else {
            router.replace("/");
        }
    }, [router]);

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError("");

        // Step 1 — attempt login
        const { data, error: signInError } = await supabase.auth.signInWithPassword({
            email,
            password,
        });

        if (signInError) {
            setError("Invalid email or password.");
            setLoading(false);
            return;
        }

        // Step 2 — check if this email is an admin
        const { data: adminCheck } = await supabase
            .from("admins")
            .select("id")
            .eq("email", data.user?.email)
            .single();

        if (!adminCheck) {
            // Not an admin — sign them out and show error
            await supabase.auth.signOut();
            setError("Access denied. You are not an admin.");
            setLoading(false);
            return;
        }

        // Step 3 — all good, go to admin dashboard
        sessionStorage.removeItem('admin_unlocked');
        router.push("/admin");
    };

    if (!isUnlocked) {
        return null; // Don't render anything while redirecting or if unauthorized
    }

    return (
        <section className="min-h-screen flex items-center justify-center px-4 relative overflow-hidden">
            {/* Ambient background glows */}
            <div
                className="absolute inset-0 pointer-events-none"
                style={{
                    background:
                        "radial-gradient(ellipse 50% 40% at 50% 30%, rgba(0,229,255,0.06) 0%, transparent 60%), radial-gradient(ellipse 40% 30% at 70% 70%, rgba(168,85,247,0.05) 0%, transparent 50%)",
                }}
            />

            <div
                className="w-full max-w-md relative"
                style={{ animation: "fadeInUp 0.5s cubic-bezier(0.16, 1, 0.3, 1) both" }}
            >
                {/* Glass card container */}
                <div
                    className="rounded-2xl p-8 md:p-10"
                    style={{
                        background: "rgba(255,255,255,0.03)",
                        border: "1px solid rgba(255,255,255,0.08)",
                        backdropFilter: "blur(16px)",
                        WebkitBackdropFilter: "blur(16px)",
                        boxShadow: "0 20px 60px rgba(0,0,0,0.4), 0 0 0 1px rgba(0,229,255,0.04)",
                    }}
                >
                    {/* Header */}
                    <div className="text-center mb-8">
                        {/* Logo icon */}
                        <div className="flex justify-center mb-5">
                            <div
                                className="w-14 h-14 rounded-2xl flex items-center justify-center"
                                style={{
                                    background: "rgba(0,229,255,0.1)",
                                    border: "1px solid rgba(0,229,255,0.2)",
                                    boxShadow: "0 0 30px rgba(0,229,255,0.1)",
                                }}
                            >
                                <svg
                                    className="w-7 h-7"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="#00e5ff"
                                    strokeWidth={1.5}
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                                    />
                                </svg>
                            </div>
                        </div>

                        <span className="chip mb-4 inline-flex">Restricted Area</span>

                        <h1
                            className="font-display text-3xl md:text-4xl font-bold text-white mt-4"
                            style={{
                                fontFamily: "'Syne', sans-serif",
                                lineHeight: 1.15,
                                letterSpacing: "-0.02em",
                            }}
                        >
                            Admin <span className="gradient-text">Login</span>
                        </h1>
                        <p className="mt-3 text-sm" style={{ color: "rgba(255,255,255,0.35)" }}>
                            Only authorised GLAdiator admins can access this panel.
                        </p>
                    </div>

                    {/* Form */}
                    <form onSubmit={handleLogin} className="space-y-5">
                        <div>
                            <label
                                className="block text-xs uppercase tracking-widest mb-2 font-medium"
                                style={{ color: "rgba(255,255,255,0.35)" }}
                            >
                                Email
                            </label>
                            <input
                                type="email"
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="input-field"
                                placeholder="admin@gla.ac.in"
                            />
                        </div>

                        <div>
                            <label
                                className="block text-xs uppercase tracking-widest mb-2 font-medium"
                                style={{ color: "rgba(255,255,255,0.35)" }}
                            >
                                Password
                            </label>
                            <input
                                type="password"
                                required
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="input-field"
                                placeholder="••••••••"
                            />
                        </div>

                        {error && (
                            <div
                                className="rounded-xl px-4 py-3"
                                style={{
                                    background: "rgba(239,68,68,0.08)",
                                    border: "1px solid rgba(239,68,68,0.2)",
                                }}
                            >
                                <p className="text-red-400 text-sm">{error}</p>
                            </div>
                        )}

                        <button
                            type="submit"
                            disabled={loading}
                            className="btn-primary w-full justify-center"
                            style={{
                                padding: "13px 28px",
                                fontSize: "14px",
                                letterSpacing: "0.08em",
                                textTransform: "uppercase" as const,
                                fontWeight: 600,
                            }}
                        >
                            {loading ? (
                                <span className="flex items-center gap-2">
                                    <span
                                        className="w-4 h-4 rounded-full border-2 animate-spin"
                                        style={{
                                            borderColor: "transparent",
                                            borderTopColor: "#050507",
                                        }}
                                    />
                                    Checking...
                                </span>
                            ) : (
                                "Login"
                            )}
                        </button>
                    </form>
                </div>

                {/* Bottom link */}
                <p className="text-center mt-6 text-xs" style={{ color: "rgba(255,255,255,0.2)" }}>
                    Not an admin?{" "}
                    <a
                        href="/"
                        className="transition-colors duration-200"
                        style={{ color: "rgba(0,229,255,0.6)" }}
                    >
                        Return to site →
                    </a>
                </p>
            </div>
        </section>
    );
}