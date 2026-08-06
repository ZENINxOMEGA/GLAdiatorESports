import type { Metadata } from "next";
import GlowCard from "@/components/ui/GlowCard";
import SectionHeader from "@/components/layout/SectionHeader";
import StaggeredGrid from "@/components/ui/StaggeredGrid";

/* ── SVG Icon Components ── */
const IconSwords = () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
    </svg>
);
const IconLightbulb = () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 18v-5.25m0 0a6.01 6.01 0 001.5-.189m-1.5.189a6.01 6.01 0 01-1.5-.189m3.75 7.478a12.06 12.06 0 01-4.5 0m3.75 2.383a14.406 14.406 0 01-3 0M14.25 18v-.192c0-.983.658-1.823 1.508-2.316a7.5 7.5 0 10-7.517 0c.85.493 1.509 1.333 1.509 2.316V18" />
    </svg>
);
const IconUsers = () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z" />
    </svg>
);
const IconTrophy = () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 18.75h-9m9 0a3 3 0 013 3h-15a3 3 0 013-3m9 0v-3.375c0-.621-.503-1.125-1.125-1.125h-.871M7.5 18.75v-3.375c0-.621.504-1.125 1.125-1.125h.872m5.007 0H9.497m5.007 0a7.454 7.454 0 01-.982-3.172M9.497 14.25a7.454 7.454 0 00.981-3.172M5.25 4.236c-.982.143-1.954.317-2.916.52A6.003 6.003 0 007.73 9.728M5.25 4.236V4.5c0 2.108.966 3.99 2.48 5.228M5.25 4.236V2.721C7.456 2.41 9.71 2.25 12 2.25c2.291 0 4.545.16 6.75.47v1.516M18.75 4.236c.982.143 1.954.317 2.916.52A6.003 6.003 0 0016.27 9.728M18.75 4.236V4.5c0 2.108-.966 3.99-2.48 5.228m0 0a6.003 6.003 0 01-3.77 1.522m3.77-1.522c.216-.258.413-.536.588-.83m-5.358.83a6.003 6.003 0 01-3.77-1.522m3.77 1.522c-.216-.258-.413-.536-.588-.83" />
    </svg>
);

export const metadata: Metadata = {
    title: "About",
    description: "Learn about GLAdiator Esports — GLA University's official esports club.",
};

const pillars = [
    {
        icon: <IconSwords />,
        title: "Competition",
        desc: "We compete at regional and national levels across multiple titles, pushing every player to their peak performance.",
        glow: "cyan" as const,
        iconColor: "#00e5ff",
    },
    {
        icon: <IconLightbulb />,
        title: "Innovation",
        desc: "We embrace technology, data-driven strategy, and modern training methodologies to stay ahead of the competition.",
        glow: "purple" as const,
        iconColor: "#a855f7",
    },
    {
        icon: <IconUsers />,
        title: "Community",
        desc: "Beyond the game, we are a brotherhood — supporting each other through wins, losses, and everything in between.",
        glow: "cyan" as const,
        iconColor: "#00e5ff",
    },
    {
        icon: <IconTrophy />,
        title: "Professionalism",
        desc: "We carry ourselves with discipline, sportsmanship, and respect — on and off the server.",
        glow: "purple" as const,
        iconColor: "#a855f7",
    },
];

const cards = [
    {
        title: "Our Mission",
        desc: "To build a world-class esports program that represents GLA University with skill, discipline, and sportsmanship.",
    },
    {
        title: "Our Vision",
        desc: "To become the most dominant university esports club in India, producing professional-level players and teams.",
    },
    {
        title: "Join Us",
        desc: "Trials are held every semester. Follow our social media for announcements and be ready to prove your skills.",
    },
];

export default function AboutPage() {
    return (
        <section className="max-w-7xl mx-auto px-4 pt-28 pb-20">
            {/* Header */}
            <SectionHeader
                eyebrow="Who we are"
                title={
                    <>
                        About{" "}
                        <span className="gradient-text-cyan">GLAdiator</span>
                    </>
                }
                description="GLAdiator Esports is the official competitive gaming club of GLA University. Founded to give students a platform to compete, collaborate, and grow in the world of esports."
            />

            {/* About body */}
            <div className="max-w-3xl mb-16 space-y-5">
                <p className="text-base leading-relaxed" style={{ color: "rgba(255,255,255,0.55)" }}>
                    We represent our university across multiple titles at regional and national levels,
                    bringing together passionate players from every department and year. Our teams
                    compete in games like Valorant, BGMI, FreeFire and more.
                </p>
                <p className="text-base leading-relaxed" style={{ color: "rgba(255,255,255,0.55)" }}>
                    Whether you&apos;re a casual player or a seasoned competitor, there&apos;s a place for you here.
                    We develop players, build careers, and represent GLA with pride on every stage.
                </p>
            </div>

            {/* Mission / Vision / Join */}
            <StaggeredGrid className="grid md:grid-cols-3 gap-5 mb-20" stagger={0.1}>
                {cards.map((item) => (
                    <GlowCard key={item.title} glowColor="cyan" className="h-full">
                        <div className="p-7 h-full flex flex-col">
                            <h3
                                className="font-display text-xl font-bold mb-3"
                                style={{
                                    fontFamily: "'Syne', sans-serif",
                                    color: "#00e5ff",
                                }}
                            >
                                {item.title}
                            </h3>
                            <p className="text-sm leading-relaxed flex-1" style={{ color: "rgba(255,255,255,0.5)" }}>
                                {item.desc}
                            </p>
                        </div>
                    </GlowCard>
                ))}
            </StaggeredGrid>

            {/* Values / Pillars */}
            <div className="mb-4">
                <SectionHeader
                    eyebrow="Our Values"
                    title={
                        <>
                            What drives{" "}
                            <span className="gradient-text-cyan">us forward</span>
                        </>
                    }
                />
            </div>

            <StaggeredGrid className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5" stagger={0.1}>
                {pillars.map((p) => (
                    <GlowCard key={p.title} glowColor={p.glow} className="h-full">
                        <div className="p-6 h-full flex flex-col">
                            <div
                                className="mb-4 w-12 h-12 rounded-xl flex items-center justify-center"
                                style={{ background: "rgba(255,255,255,0.05)", color: p.iconColor }}
                            >
                                {p.icon}
                            </div>
                            <h3
                                className="font-display text-lg font-bold mb-2"
                                style={{
                                    fontFamily: "'Syne', sans-serif",
                                    color: "#ffffff",
                                }}
                            >
                                {p.title}
                            </h3>
                            <p className="text-sm leading-relaxed flex-1" style={{ color: "rgba(255,255,255,0.45)" }}>
                                {p.desc}
                            </p>
                        </div>
                    </GlowCard>
                ))}
            </StaggeredGrid>
        </section>
    );
}