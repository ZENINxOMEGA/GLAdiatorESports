import { ArrowRightIcon } from "@/components/ui/Icons";
import { createClient } from "@/lib/supabase/server";
import Link from "next/link";
import { Team } from "@/types";
import SectionHeader from "@/components/layout/SectionHeader";
import StaggeredGrid from "@/components/ui/StaggeredGrid";

import type { Metadata } from "next";

export const revalidate = 60; // ISR revalidation

export const metadata: Metadata = {
  title: "Teams",
  description: "Meet the GLAdiator Esports teams competing across Valorant, BGMI, FIFA and more.",
};

export default async function TeamsPage() {
  const db = await createClient();
  const { data, error } = await db.from("teams").select("*").eq("active", true).order("name");
  if (error) throw new Error("Failed to load teams");
  return (
    <section className="wrap page">
      <SectionHeader title="Our teams" description="Pick a squad to see who represents GLA." />
      {data?.length ? (
        <StaggeredGrid className="squads">
          {data.map((team: Team) => (
            <Link className="squad" key={team.id} href={"/teams/" + team.id}>
              <span className="stamp">{team.game}</span>
              <div>
                <h2>{team.name}</h2>
                <p>{team.description}</p>
              </div>
              <span className="jump">
                Roster <ArrowRightIcon />
              </span>
            </Link>
          ))}
        </StaggeredGrid>
      ) : (
        <p className="empty">No active squads right now.</p>
      )}
    </section>
  );
}
