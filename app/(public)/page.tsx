import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { Event, NewsPost } from "@/types";
import { SITE_CONSTANTS } from "@/lib/constants";
import SoftAurora from "@/components/animations/SoftAuroraWrapper";
import SplitText from "@/components/animations/SplitText";
import GlowCard from "@/components/ui/GlowCard";
import SectionHeader from "@/components/layout/SectionHeader";
import StaggeredGrid from "@/components/ui/StaggeredGrid";
import MagneticButton from "@/components/ui/MagneticButton";
import EventCard from "@/components/ui/EventCard";
import ClickSpark from "@/components/animations/ClickSpark";
import AnimatedCounter from "@/components/animations/AnimatedCounter";

export const revalidate = 60; // ISR revalidation

export default async function Home() {
    const supabase = await createClient();

    const [eventsRes, newsRes, teamsCount, membersCount, totalEventsCount] = await Promise.all([
        supabase
            .from("events")
            .select("*")
            .gte("date", new Date().toISOString())
            .order("date", { ascending: true })
            .limit(3),
        supabase
            .from("news")
            .select("*")
            .order("date", { ascending: false })
            .limit(3),
        supabase.from("teams").select("*", { count: "exact", head: true }),
        supabase.from("members").select("*", { count: "exact", head: true }),
        supabase.from("events").select("*", { count: "exact", head: true })
    ]);

    const upcomingEvents = (eventsRes.data as Event[]) ?? [];
    const latestNews = (newsRes.data as NewsPost[]) ?? [];
    
    const stats = [
        { value: `${teamsCount.count || 3}+`, label: "Active Teams" },
        { value: `${membersCount.count || 20}+`, label: "Club Members" },
        { value: `${totalEventsCount.count || 6}+`, label: "Tournaments" },
        { value: "2024", label: "Est. Year" },
    ];

    return (
        <>
            {/* ── Hero ── */}
            <section
                className="relative min-h-[95vh] flex items-center justify-center text-center px-4 overflow-hidden"
                aria-labelledby="hero-heading"
            >
                {/* WebGL aurora background */}
                <div className="absolute inset-0 z-0">
                    <SoftAurora
                        color1="#00e5ff"
                        color2="#a855f7"
                        speed={0.35}
                        brightness={0.65}
                        bandHeight={0.48}
                        bandSpread={1.0}
                        enableMouseInteraction={true}
                    />
                </div>

                {/* Gradient overlay */}
                <div
                    className="absolute inset-0 z-10"
                    style={{
                        background:
                            "linear-gradient(to bottom, rgba(5,5,7,0.6) 0%, rgba(5,5,7,0.85) 70%, #050507 100%)",
                    }}
                />

                {/* Content */}
                <div className="relative z-20 max-w-4xl mx-auto pt-24">
                    {/* Eyebrow badge */}
                    <div className="flex justify-center mb-7 fade-in-up">
                        <span className="chip">
                            <span
                                className="w-1.5 h-1.5 rounded-full animate-pulse"
                                style={{ background: "#00e5ff" }}
                            />
                            GLA University Official Esports Club
                        </span>
                    </div>

                    {/* Headline */}
                    <h1
                        id="hero-heading"
                        className="font-display font-bold mb-6 fade-in-up-delay-1"
                        style={{
                            fontFamily: "'Syne', sans-serif",
                            fontSize: "clamp(52px, 8vw, 96px)",
                            lineHeight: 1.0,
                            letterSpacing: "-0.025em",
                        }}
                    >
                        <span className="text-white block">The esports arena</span>
                        <span className="block" style={{ fontStyle: "italic" }}>
                            <SplitText
                                text="for fiercer"
                                tag="span"
                                className="gradient-text"
                                delay={35}
                            />
                        </span>
                        <span className="text-white block">competitors.</span>
                    </h1>

                    {/* Sub */}
                    <p
                        className="text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed fade-in-up-delay-2"
                        style={{ color: "rgba(255,255,255,0.5)" }}
                    >
                        Compete at the highest level. Represent your university.
                        Join the squad that plays to win — and wins to inspire.
                    </p>

                    {/* CTAs with MagneticButton + ClickSpark */}
                    <div className="flex gap-4 justify-center flex-wrap fade-in-up-delay-3">
                        <ClickSpark>
                            <MagneticButton>
                                <Link href="/contact" className="btn-primary">
                                    Apply for Trials
                                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                    </svg>
                                </Link>
                            </MagneticButton>
                        </ClickSpark>
                        <MagneticButton>
                            <Link href="/teams" className="btn-ghost">
                                View Our Teams
                            </Link>
                        </MagneticButton>
                    </div>

                    {/* Floating stats preview card */}
                    <div
                        className="mt-16 mx-auto max-w-lg rounded-2xl p-5 fade-in-up-delay-3"
                        style={{
                            background: "rgba(255,255,255,0.03)",
                            border: "1px solid rgba(255,255,255,0.06)",
                            backdropFilter: "blur(10px)",
                            WebkitBackdropFilter: "blur(10px)",
                            willChange: "transform",
                        }}
                    >
                        <p
                            className="text-xs font-medium uppercase tracking-widest mb-4 text-left"
                            style={{ color: "rgba(255,255,255,0.3)" }}
                        >
                            Club at a glance
                        </p>
                        <div className="grid grid-cols-4 gap-4 divide-x divide-white/8">
                            {stats.map((s) => (
                                <AnimatedCounter key={s.label} value={s.value} label={s.label} />
                            ))}
                        </div>
                    </div>
                </div>
            </section>



            {/* ── Upcoming Events ── */}
            <section className="max-w-7xl mx-auto px-4 py-24" aria-labelledby="events-heading">
                <SectionHeader
                    eyebrow="Schedule"
                    title={
                        <>
                            Upcoming{" "}
                            <span className="gradient-text-cyan">Events</span>
                        </>
                    }
                    description="Stay updated with our latest tournaments, scrims, and community events."
                />

                {upcomingEvents.length > 0 ? (
                    <StaggeredGrid className="grid md:grid-cols-3 gap-5">
                        {upcomingEvents.map((event) => (
                            <EventCard key={event.id} event={event} />
                        ))}
                    </StaggeredGrid>
                ) : (
                    <div
                        className="rounded-2xl border p-14 text-center"
                        style={{
                            background: "rgba(255,255,255,0.02)",
                            borderColor: "rgba(255,255,255,0.07)",
                        }}
                    >
                        <p className="text-sm" style={{ color: "rgba(255,255,255,0.35)" }}>
                            No upcoming events right now.
                        </p>
                        <p className="text-xs mt-2" style={{ color: "rgba(255,255,255,0.2)" }}>
                            Check back soon — tournaments are being planned.
                        </p>
                    </div>
                )}

                <div className="mt-8">
                    <Link
                        href="/events"
                        className="btn-ghost-cyan"
                        style={{
                            display: "inline-flex",
                            alignItems: "center",
                            gap: "6px",
                            fontSize: "13px",
                            padding: "8px 0",
                            borderRadius: 0,
                            border: "none",
                            background: "transparent",
                        }}
                    >
                        View All Events
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                        </svg>
                    </Link>
                </div>
            </section>

            {/* ── Latest News ── */}
            <section
                className="border-y py-24"
                style={{ borderColor: "rgba(255,255,255,0.06)", background: "rgba(255,255,255,0.015)" }}
                aria-labelledby="news-heading"
            >
                <div className="max-w-7xl mx-auto px-4">
                    <SectionHeader
                        eyebrow="Latest"
                        title={
                            <>
                                Club{" "}
                                <span className="gradient-text-cyan">News</span>
                            </>
                        }
                        description="Club updates, match results, and announcements from the GLAdiator roster."
                    />

                    {latestNews.length > 0 ? (
                        <StaggeredGrid className="grid md:grid-cols-3 gap-5">
                            {latestNews.map((post) => (
                                <Link
                                    key={post.id}
                                    href={`/news/${post.id}`}
                                    aria-label={`Read: ${post.title}`}
                                >
                                    <GlowCard glowColor="purple">
                                        <div className="p-6">
                                            <div className="mb-3">
                                                <span className="chip chip-purple">
                                                    {post.author ?? "GLAdiator Esports"}
                                                </span>
                                            </div>
                                            <h3
                                                className="font-display text-lg font-bold leading-snug transition-colors duration-200"
                                                style={{
                                                    fontFamily: "'Syne', sans-serif",
                                                    color: "#ffffff",
                                                }}
                                            >
                                                {post.title}
                                            </h3>
                                            <div className="mt-4 flex items-center gap-1.5">
                                                <span className="text-xs" style={{ color: "#a855f7" }}>
                                                    Read Article
                                                </span>
                                                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="#a855f7" strokeWidth={2}>
                                                    <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                                </svg>
                                            </div>
                                        </div>
                                    </GlowCard>
                                </Link>
                            ))}
                        </StaggeredGrid>
                    ) : (
                        <div
                            className="rounded-2xl border p-14 text-center"
                            style={{
                                background: "rgba(255,255,255,0.02)",
                                borderColor: "rgba(255,255,255,0.07)",
                            }}
                        >
                            <p className="text-sm" style={{ color: "rgba(255,255,255,0.35)" }}>
                                No news posts yet.
                            </p>
                            <p className="text-xs mt-2" style={{ color: "rgba(255,255,255,0.2)" }}>
                                Announcements and updates will appear here.
                            </p>
                        </div>
                    )}

                    <div className="mt-8">
                        <Link
                            href="/news"
                            className="btn-ghost-cyan"
                            style={{
                                display: "inline-flex",
                                alignItems: "center",
                                gap: "6px",
                                fontSize: "13px",
                                padding: "8px 0",
                                borderRadius: 0,
                                border: "none",
                                background: "transparent",
                            }}
                        >
                            Read All News
                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                            </svg>
                        </Link>
                    </div>
                </div>
            </section>

            {/* ── Join CTA Banner ── */}
            <section className="relative py-32 px-4 overflow-hidden" aria-labelledby="cta-heading">
                {/* Background glow */}
                <div
                    className="absolute inset-0 pointer-events-none"
                    style={{
                        background:
                            "radial-gradient(ellipse 70% 60% at 50% 50%, rgba(0,229,255,0.07) 0%, rgba(168,85,247,0.04) 40%, transparent 70%)",
                    }}
                    aria-hidden="true"
                />
                <div
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] rounded-full pointer-events-none"
                    style={{
                        background:
                            "radial-gradient(ellipse at center, rgba(0,229,255,0.06) 0%, rgba(0,229,255,0.02) 40%, transparent 70%)",
                    }}
                    aria-hidden="true"
                />

                <div className="relative max-w-2xl mx-auto text-center">
                    <div className="flex justify-center mb-6">
                        <span className="chip">Ready to Compete?</span>
                    </div>
                    <h2
                        id="cta-heading"
                        className="font-display text-4xl md:text-6xl font-bold mb-6"
                        style={{
                            fontFamily: "'Syne', sans-serif",
                            color: "#ffffff",
                            lineHeight: 1.05,
                            letterSpacing: "-0.02em",
                        }}
                    >
                        Your{" "}
                        <span className="gradient-text">next level</span>
                        {" "}starts here.
                    </h2>
                    <p
                        className="text-base md:text-lg leading-relaxed mb-10"
                        style={{ color: "rgba(255,255,255,0.45)" }}
                    >
                        Trials are open to all GLA University students every semester.
                        Prove your skills, join a team, and compete at the national level.
                    </p>
                    <div className="flex gap-4 justify-center flex-wrap">
                        <ClickSpark>
                            <MagneticButton>
                                <Link href="/contact" className="btn-primary">
                                    Apply for Trials
                                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                    </svg>
                                </Link>
                            </MagneticButton>
                        </ClickSpark>
                        <MagneticButton>
                            <a
                                href={SITE_CONSTANTS.DISCORD_URL}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn-ghost"
                            >
                                Join our Discord
                            </a>
                        </MagneticButton>
                    </div>
                </div>
            </section>
        </>
    );
}