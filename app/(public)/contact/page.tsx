"use client";

import { useState } from "react";
import emailjs from "@emailjs/browser";
import toast from "react-hot-toast";
import { createClient } from "@/lib/supabase/client";
import { SITE_CONSTANTS } from "@/lib/constants";
import GlowCard from "@/components/ui/GlowCard";
import SectionHeader from "@/components/layout/SectionHeader";

export default function ContactPage() {
    const supabase = createClient();

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        subject: "",
        message: "",
    });
    const [submitted, setSubmitted] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            const dbPromise = supabase.from("contact").insert([formData]);
            
            const emailPromise = emailjs.send(
                process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID!,
                process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID!,
                {
                    from_name: formData.name,
                    from_email: formData.email,
                    subject: formData.subject,
                    message: formData.message,
                },
                process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY!
            );

            const results = await Promise.allSettled([dbPromise, emailPromise]);
            
            const dbResult = results[0];
            const emailResult = results[1];

            if (dbResult.status === 'rejected' && emailResult.status === 'rejected') {
                throw new Error("Both database and email services failed. Please try again later.");
            }

            if (dbResult.status === 'fulfilled' && dbResult.value.error) {
                console.error("Database insert error:", dbResult.value.error);
                if (emailResult.status === 'rejected') {
                    throw new Error("Failed to send message. Please try again.");
                }
            }
            
            setSubmitted(true);
        } catch (err: unknown) {
            const message = err instanceof Error ? err.message : JSON.stringify(err);
            console.error("Full error:", err);
            toast.error(message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <section className="max-w-7xl mx-auto px-4 pt-28 pb-20">
            <div className="flex flex-col lg:flex-row gap-16 items-start">

                {/* ── Left column ── */}
                <div className="w-full lg:w-1/2 space-y-10">
                    <SectionHeader
                        eyebrow="Get In Touch"
                        title={
                            <>
                                Contact{" "}
                                <span className="gradient-text-cyan">Us</span>
                            </>
                        }
                        description="Questions, sponsorships, or just want to join? Drop us a message and we'll get back to you."
                    />

                    {/* Contact info */}
                    <div className="space-y-6">
                        <div>
                            <p className="text-xs font-semibold uppercase tracking-widest mb-1.5" style={{ color: "rgba(255,255,255,0.3)" }}>Email</p>
                            <a href="mailto:esports@gla.ac.in" className="text-white text-lg hover:text-cyan-400 transition-colors">
                                esports@gla.ac.in
                            </a>
                        </div>
                        <div>
                            <p className="text-xs font-semibold uppercase tracking-widest mb-1.5" style={{ color: "rgba(255,255,255,0.3)" }}>Location</p>
                            <p className="text-white">GLA University, Mathura, UP</p>
                        </div>
                        <div>
                            <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: "rgba(255,255,255,0.3)" }}>Follow Us</p>
                            <div className="flex gap-3">
                                <a
                                    href="https://www.instagram.com/glau_esports/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="btn-ghost"
                                    style={{ padding: "8px 18px", fontSize: "13px" }}
                                >
                                    Instagram
                                </a>
                                <a
                                    href={SITE_CONSTANTS.DISCORD_URL}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="btn-ghost"
                                    style={{ padding: "8px 18px", fontSize: "13px" }}
                                >
                                    Discord
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* Join CTA card */}
                    <GlowCard glowColor="purple">
                        <div className="p-7">
                            <h3
                                className="font-display text-xl font-bold text-white mb-3"
                                style={{ fontFamily: "'Syne', sans-serif" }}
                            >
                                Want to{" "}
                                <span style={{ color: "#a855f7" }}>Join?</span>
                            </h3>
                            <p className="text-sm leading-relaxed mb-4" style={{ color: "rgba(255,255,255,0.5)" }}>
                                Trials are open to all GLA University students. Fill out the form
                                and mention the game you want to try out for in your message.
                            </p>
                            <span className="chip chip-purple">Next trials: June 2026</span>
                        </div>
                    </GlowCard>
                </div>

                {/* ── Right column — Form ── */}
                <div className="w-full lg:w-1/2 lg:pt-4">
                    {submitted ? (
                        <GlowCard glowColor="cyan">
                            <div className="p-12 text-center">
                                <div
                                    className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-5"
                                    style={{ background: "rgba(0,229,255,0.12)", border: "1px solid rgba(0,229,255,0.3)" }}
                                >
                                    <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="#00e5ff" strokeWidth={2.5}>
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                    </svg>
                                </div>
                                <h3
                                    className="font-display text-2xl font-bold text-white mb-3"
                                    style={{ fontFamily: "'Syne', sans-serif" }}
                                >
                                    Message <span className="text-cyan">Sent!</span>
                                </h3>
                                <p className="text-sm" style={{ color: "rgba(255,255,255,0.45)" }}>
                                    Thanks for reaching out. We&apos;ll get back to you soon.
                                </p>
                            </div>
                        </GlowCard>
                    ) : (
                        <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                            <div>
                                <label
                                    htmlFor="contact-name"
                                    className="block text-xs font-semibold uppercase tracking-widest mb-2"
                                    style={{ color: "rgba(255,255,255,0.4)" }}
                                >
                                    Name
                                </label>
                                <input
                                    id="contact-name"
                                    type="text"
                                    required
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    className="input-field"
                                    placeholder="Your name"
                                    autoComplete="name"
                                />
                            </div>

                            <div>
                                <label
                                    htmlFor="contact-email"
                                    className="block text-xs font-semibold uppercase tracking-widest mb-2"
                                    style={{ color: "rgba(255,255,255,0.4)" }}
                                >
                                    Email
                                </label>
                                <input
                                    id="contact-email"
                                    type="email"
                                    required
                                    value={formData.email}
                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                    className="input-field"
                                    placeholder="your@email.com"
                                    autoComplete="email"
                                />
                            </div>

                            <div>
                                <label
                                    htmlFor="contact-subject"
                                    className="block text-xs font-semibold uppercase tracking-widest mb-2"
                                    style={{ color: "rgba(255,255,255,0.4)" }}
                                >
                                    Subject
                                </label>
                                <input
                                    id="contact-subject"
                                    type="text"
                                    required
                                    value={formData.subject}
                                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                                    className="input-field"
                                    placeholder="What is this about?"
                                />
                            </div>

                            <div>
                                <label
                                    htmlFor="contact-message"
                                    className="block text-xs font-semibold uppercase tracking-widest mb-2"
                                    style={{ color: "rgba(255,255,255,0.4)" }}
                                >
                                    Message
                                </label>
                                <textarea
                                    id="contact-message"
                                    required
                                    rows={6}
                                    value={formData.message}
                                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                    className="input-field"
                                    placeholder="Tell us more..."
                                    style={{ resize: "none" }}
                                />
                            </div>

                            <button
                                type="submit"
                                disabled={loading}
                                className="btn-primary w-full justify-center"
                                style={{ opacity: loading ? 0.6 : 1, cursor: loading ? "not-allowed" : "pointer" }}
                                aria-busy={loading}
                            >
                                {loading ? (
                                    <>
                                        <svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24" fill="none">
                                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                                        </svg>
                                        Sending...
                                    </>
                                ) : (
                                    "Send Message"
                                )}
                            </button>
                        </form>
                    )}
                </div>
            </div>
        </section>
    );
}