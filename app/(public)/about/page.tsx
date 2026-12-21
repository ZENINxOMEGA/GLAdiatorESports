import type { Metadata } from "next";
import Link from "next/link";
import SectionHeader from "@/components/layout/SectionHeader";

export const metadata: Metadata = {
  title: "About",
  description: "Meet GLA University’s official esports club.",
};

export default function AboutPage() {
  return (
    <section className="wrap page">
      <SectionHeader
        title="The club"
        description="GLAdiator Esports brings students from across GLA University together to play, train and compete for Mathura."
      />
      <div
        className="about-art"
        role="img"
        aria-label="Gladiator helmet in black ink against a scarlet sun"
      />
      <div className="about-copy">
        <div>
          <h2>On campus</h2>
          <p>
            Casual players and tournament regulars share the same practice rooms. We review matches
            together, work on calls and learn how to play as a team.
          </p>
        </div>
        <div>
          <h2>In competition</h2>
          <p>
            Our squads represent GLA at regional and national events in Valorant, BGMI, Free Fire
            and more. Every match calls for discipline and respect for our opponents.
          </p>
          <Link className="jump" href="/teams">
            Meet the teams ↗
          </Link>
        </div>
        <div>
          <h2>Try out</h2>
          <p>
            Trials run each semester. Tell us your game, preferred role and experience so we can
            point you to the right squad.
          </p>
          <Link className="jump" href="/contact">
            Ask about trials ↗
          </Link>
        </div>
      </div>
    </section>
  );
}
