import { matchDay } from "@/lib/fixtures";
import { createClient } from "@/lib/supabase/server";
import { Event } from "@/types";
import SectionHeader from "@/components/layout/SectionHeader";
import StaggeredGrid from "@/components/ui/StaggeredGrid";
import EventCard from "@/components/ui/EventCard";

import type { Metadata } from "next";

export const revalidate = 60; // ISR revalidation

export const metadata: Metadata = {
  title: "Events",
  description: "Upcoming and past esports tournaments and events at GLA University.",
};

export default async function EventsPage() {
  const supabase = await createClient();
  const { data: events, error } = await supabase
    .from("events")
    .select("*")
    .order("date", { ascending: true });

  if (error) throw new Error("Failed to load events");
  const today = matchDay();
  const list = (events ?? []) as Event[];
  const upcoming = list.filter((e) => e.date >= today);
  const past = list.filter((e) => e.date < today).reverse();
  return (
    <section className="wrap page">
      <SectionHeader
        title="Events"
        description="Tournaments, scrims and community matches at GLA."
      />
      <div className="section-bar">
        <h2>Upcoming</h2>
        {past.length > 0 && (
          <a className="jump" href="#archive">
            Past events ↓
          </a>
        )}
      </div>
      {upcoming.length ? (
        <StaggeredGrid>
          {upcoming.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </StaggeredGrid>
      ) : (
        <p className="empty">No upcoming events announced yet.</p>
      )}
      {past.length > 0 && (
        <section className="grouping" id="archive">
          <h2>Past events</h2>
          <StaggeredGrid>
            {past.map((event) => (
              <EventCard key={event.id} event={event} past />
            ))}
          </StaggeredGrid>
        </section>
      )}
    </section>
  );
}
