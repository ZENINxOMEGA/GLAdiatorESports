import Image from "next/image";
import SectionHeader from "@/components/layout/SectionHeader";
import StaggeredGrid from "@/components/ui/StaggeredGrid";
import { createClient } from "@/lib/supabase/server";
import { Team, Member } from "@/types";
import { notFound } from "next/navigation";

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

  const { data: membersRaw } = await supabase.from("members").select("*").eq("team_id", teamId);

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
    president: 1,
    "vice president": 2,
    "management head": 3,
  };

  const supremeLeaders = allMembers
    .filter((m) => isSupremeLeader(m.role))
    .sort(
      (a, b) =>
        (leaderOrder[a.role.toLowerCase().trim()] ?? 9) -
        (leaderOrder[b.role.toLowerCase().trim()] ?? 9),
    );

  const domainHeads = allMembers.filter((m) => isDomainHead(m.role));
  const regularMembers = allMembers.filter(
    (m) => !isSupremeLeader(m.role) && !isDomainHead(m.role),
  );

  const groups = [
    { label: "Leadership", players: supremeLeaders },
    { label: "Domain heads", players: domainHeads },
    { label: "Members", players: regularMembers },
  ];
  const squad = team as Team;
  return (
    <section className="wrap page">
      <SectionHeader title={squad.name} description={squad.description} back="Teams" />
      <p className="stamp">{squad.game} / Roster</p>
      {!allMembers.length && <p className="empty">Roster coming soon.</p>}
      {groups.map(({ label, players }) =>
        players.length ? (
          <section className="grouping" key={label}>
            <h2>{label}</h2>
            <StaggeredGrid className="people">
              {players.map((m) => (
                <article className="player" key={m.id}>
                  {m.photo_url ? (
                    <Image
                      unoptimized
                      width={74}
                      height={92}
                      loading="lazy"
                      src={m.photo_url}
                      alt=""
                    />
                  ) : (
                    <span aria-hidden="true">{m.name.charAt(0)}</span>
                  )}
                  <div>
                    <h3>{m.name}</h3>
                    <strong>{m.role}</strong>
                    {m.bio && <p>{m.bio}</p>}
                    {m.join_year && <small>Joined {m.join_year}</small>}
                  </div>
                </article>
              ))}
            </StaggeredGrid>
          </section>
        ) : null,
      )}
    </section>
  );
}
