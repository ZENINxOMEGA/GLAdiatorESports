import Image from "next/image";
import { createClient } from "@/lib/supabase/server";
import { Sponsor } from "@/types";
import Link from "next/link";
import SectionHeader from "@/components/layout/SectionHeader";
import StaggeredGrid from "@/components/ui/StaggeredGrid";

import type { Metadata } from "next";

export const revalidate = 60; // ISR revalidation

export const metadata: Metadata = {
  title: "Sponsors",
  description: "Our partners and sponsors who power GLAdiator Esports at GLA University.",
};

export default async function SponsorsPage() {
  const db = await createClient();
  const { data, error } = await db.from("sponsors").select("*").order("tier");
  if (error) throw new Error("Failed to load sponsors");
  const sponsors = (data ?? []) as Sponsor[];
  return (
    <section className="wrap page">
      <SectionHeader title="Sponsors" description="The partners behind GLAdiator Esports." />
      {["Gold", "Silver", "Bronze"].map((tier) => {
        const list = sponsors.filter((s) => s.tier === tier);
        return list.length ? (
          <section key={tier} className="grouping">
            <h2>{tier} partners</h2>
            <StaggeredGrid className="partners">
              {list.map((s) => (
                <a
                  href={s.website}
                  className="sponsor"
                  key={s.id}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {s.logo_url && (
                    <Image
                      unoptimized
                      width={1200}
                      height={800}
                      loading="lazy"
                      src={s.logo_url}
                      alt=""
                    />
                  )}
                  {s.name} ↗
                </a>
              ))}
            </StaggeredGrid>
          </section>
        ) : null;
      })}
      <div className="section-bar">
        <h2>Back the club</h2>
        <Link className="action hot" href="/contact">
          Become a sponsor ↗
        </Link>
      </div>
    </section>
  );
}
