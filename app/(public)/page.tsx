import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { matchDay } from "@/lib/fixtures";
import type { Event, NewsPost } from "@/types";
import ArenaHero from "@/components/animations/ArenaHero";
import EventCard from "@/components/ui/EventCard";
import StaggeredGrid from "@/components/ui/StaggeredGrid";
import NewsClient from "@/components/news/NewsClient";
import { ArrowRightIcon } from "@/components/ui/Icons";

export const revalidate = 60;

export default async function Home() {
  const db = await createClient();
  const [events, news, teams, members, total] = await Promise.all([
    db.from("events").select("*").gte("date", matchDay()).order("date").limit(3),
    db.from("news").select("*").order("date", { ascending: false }).limit(3),
    db.from("teams").select("*", { count: "exact", head: true }).eq("active", true),
    db.from("members").select("*", { count: "exact", head: true }),
    db.from("events").select("*", { count: "exact", head: true }),
  ]);
  const stats = [
    { label: "Active teams", count: teams.count },
    { label: "Members", count: members.count },
    { label: "Events", count: total.count },
    { label: "Founded", count: 2024 },
  ];
  return (
    <>
      <ArenaHero />
      <section className="wrap block-space">
        <div className="section-bar">
          <h2>Up next</h2>
          <Link className="jump" href="/events">
            All events <ArrowRightIcon />
          </Link>
        </div>
        {events.data?.length ? (
          <StaggeredGrid>
            {events.data.map((event: Event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </StaggeredGrid>
        ) : (
          <p className="empty">
            {events.error
              ? "Schedule unavailable. Please check again later."
              : "No dates announced yet. Check the events archive for past tournaments."}
          </p>
        )}
      </section>
      <section className="record">
        <div className="wrap">
          <h2>Club record</h2>
          <dl>
            {stats.map(
              ({ label, count }) =>
                count !== null && (
                  <div key={label}>
                    <dt>{label}</dt>
                    <dd>{count}</dd>
                  </div>
                ),
            )}
          </dl>
        </div>
      </section>
      <section className="wrap block-space">
        <div className="section-bar">
          <h2>Latest news</h2>
          <Link className="jump" href="/news">
            All news <ArrowRightIcon />
          </Link>
        </div>
        {news.error ? (
          <p className="empty">News unavailable. Please check again later.</p>
        ) : (
          <NewsClient posts={(news.data ?? []) as NewsPost[]} />
        )}
      </section>
      <section className="recruit">
        <div className="wrap">
          <h2>Play for GLA</h2>
          <Link className="action" href="/contact">
            Ask about trials <ArrowRightIcon />
          </Link>
        </div>
      </section>
    </>
  );
}
