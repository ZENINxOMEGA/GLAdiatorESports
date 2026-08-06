import { createClient } from "@/lib/supabase/server";
import { Team, Member } from "@/types";
import { notFound } from "next/navigation";
import Link from "next/link";
import GlowCard from "@/components/ui/GlowCard";

export default async function TeamPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const teamId = parseInt(id, 10);

    const supabase = await createClient();

    const { data: team, error } = await supabase
        .from("teams")
        .select("*")
        .eq("id", teamId)
        .maybeSingle();

    if (error || !team) notFound();

    const { data: membersRaw } = await supabase
        .from("members")
        .select("*")
        .eq("team_id", teamId);

    const allMembers = (membersRaw ?? []) as Member[];

    // ── Role classification ──────────────────────────────────────────
    const isSupremeLeader = (role: string) => {
        const r = role.toLowerCase().trim();
        return r === "president" || r === "vice president" || r === "management head";
    };

    const isDomainHead = (role: string) => {
        const r = role.toLowerCase().trim();
        return r.includes("head") && !isSupremeLeader(role);
    };

    const leaderOrder: Record<string, number> = {
        "president": 1,
        "vice president": 2,
        "management head": 3,
    };

    const supremeLeaders = allMembers
        .filter(m => isSupremeLeader(m.role))
        .sort((a, b) =>
            (leaderOrder[a.role.toLowerCase().trim()] ?? 9) -
            (leaderOrder[b.role.toLowerCase().trim()] ?? 9)
        );

    const domainHeads = allMembers.filter(m => isDomainHead(m.role));
    const regularMembers = allMembers.filter(m => !isSupremeLeader(m.role) && !isDomainHead(m.role));

    // ── Reusable card renderer ───────────────────────────────────────
    const MemberCard = ({
        member,
        category,
    }: {
        member: Member;
        category: "supreme" | "head" | "member";
    }) => {
        const glowColor = category === "supreme" ? "cyan" : category === "head" ? "purple" : "cyan";
        
        const avatarStyle = category === "supreme"
            ? { background: "rgba(0,229,255,0.12)", border: "2px solid rgba(0,229,255,0.4)", color: "#00e5ff" }
            : category === "head"
                ? { background: "rgba(168,85,247,0.1)", border: "1px solid rgba(168,85,247,0.3)", color: "#a855f7" }
                : { background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", color: "rgba(255,255,255,0.6)" };
        
        const badgeStyle = category === "supreme"
            ? { background: "rgba(0,229,255,0.1)", color: "#00e5ff" }
            : category === "head"
                ? { background: "rgba(168,85,247,0.1)", color: "#a855f7" }
                : { background: "rgba(255,255,255,0.05)", color: "rgba(255,255,255,0.5)" };

        return (
            <GlowCard glowColor={glowColor} className="h-full">
                <div className="p-7 h-full flex flex-col items-center text-center">
                    <div
                        className="w-16 h-16 text-xl rounded-full flex items-center justify-center font-display font-bold mx-auto mb-4"
                        style={{ fontFamily: "'Syne', sans-serif", ...avatarStyle }}
                    >
                        {member.name.charAt(0)}
                    </div>
                    <h3
                        className="font-display text-base font-bold uppercase mb-2"
                        style={{ fontFamily: "'Syne', sans-serif", color: "#ffffff" }}
                    >
                        {member.name}
                    </h3>
                    <span
                        className="inline-block text-[11px] font-bold uppercase tracking-widest px-3 py-1 rounded-full mb-3"
                        style={badgeStyle}
                    >
                        {member.role}
                    </span>
                    {member.bio && (
                        <p className="text-xs leading-relaxed mt-1 flex-1 flex items-center" style={{ color: "rgba(255,255,255,0.4)" }}>
                            <span>{member.bio}</span>
                        </p>
                    )}
                    {member.join_year && (
                        <p className="text-xs mt-4 uppercase tracking-widest w-full" style={{ color: "rgba(255,255,255,0.2)" }}>
                            Joined {member.join_year}
                        </p>
                    )}
                </div>
            </GlowCard>
        );
    };

    return (
        <section className="max-w-7xl mx-auto px-4 pt-28 pb-20">
            {/* Team Header */}
            <p className="uppercase tracking-widest text-sm mb-3" style={{ color: "#a855f7" }}>
                {(team as Team).game}
            </p>
            <h1
                className="font-display text-5xl font-bold uppercase mb-4"
                style={{ fontFamily: "'Syne', sans-serif", color: "#ffffff", lineHeight: 1.05, letterSpacing: "-0.02em" }}
            >
                {(team as Team).name}
            </h1>
            <p className="text-lg max-w-2xl mb-16" style={{ color: "rgba(255,255,255,0.45)" }}>
                {(team as Team).description}
            </p>

            <h2
                className="font-display text-3xl font-bold uppercase mb-2"
                style={{ fontFamily: "'Syne', sans-serif", color: "#ffffff" }}
            >
                Team <span style={{ color: "#00e5ff" }}>Roster</span>
            </h2>
            <p className="mb-12" style={{ color: "rgba(255,255,255,0.4)" }}>Current active members of the team.</p>

            {allMembers.length === 0 ? (
                <div className="text-center py-20">
                    <p className="text-gray-500">Roster coming soon!</p>
                </div>
            ) : (
                <div className="space-y-16">

                    {/* SUPREME LEADERS */}
                    {supremeLeaders.length > 0 && (
                        <div>
                            <p className="text-xs uppercase tracking-widest mb-6 border-l-2 pl-3" style={{ color: "#00e5ff", borderColor: "#00e5ff" }}>
                                Supreme Leaders
                            </p>
                            <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5">
                                {supremeLeaders.map(m => (
                                    <MemberCard key={m.id} member={m} category="supreme" />
                                ))}
                            </div>
                        </div>
                    )}

                    {/* DOMAIN HEADS */}
                    {domainHeads.length > 0 && (
                        <div>
                            <p className="text-xs uppercase tracking-widest mb-6 border-l-2 pl-3" style={{ color: "#a855f7", borderColor: "#a855f7" }}>
                                Heads
                            </p>
                            <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5">
                                {domainHeads.map(m => (
                                    <MemberCard key={m.id} member={m} category="head" />
                                ))}
                            </div>
                        </div>
                    )}

                    {/* MEMBERS */}
                    {regularMembers.length > 0 && (
                        <div>
                            <p className="text-xs uppercase tracking-widest mb-6 border-l-2 pl-3" style={{ color: "rgba(255,255,255,0.4)", borderColor: "rgba(255,255,255,0.2)" }}>
                                Members
                            </p>
                            <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5">
                                {regularMembers.map(m => (
                                    <MemberCard key={m.id} member={m} category="member" />
                                ))}
                            </div>
                        </div>
                    )}

                </div>
            )}

            <div className="mt-16">
                <Link
                    href="/teams"
                    className="text-sm uppercase tracking-widest transition-colors duration-200"
                    style={{ color: "#00e5ff" }}
                >
                    « Back to All Teams
                </Link>
            </div>
        </section>
    );
}