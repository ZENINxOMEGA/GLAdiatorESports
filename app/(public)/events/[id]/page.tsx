import SectionHeader from "@/components/layout/SectionHeader";
import { matchDay, dateLabel } from "@/lib/fixtures";
import { createClient } from "@/lib/supabase/server";
import { Event } from "@/types";
import { notFound } from "next/navigation";

export default async function EventPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const supabase = await createClient();
  const { data: event } = await supabase.from("events").select("*").eq("id", id).single();

  if (!event) notFound();

  const e = event as Event;

  const past = e.date < matchDay();
  return (
    <article className="wrap page article">
      <SectionHeader title={e.title} back="Events" />
      <p className="stamp">
        {past ? "Past event" : "Upcoming"} / {dateLabel(e.date)} {e.time}
      </p>
      <h2>{e.location}</h2>
      <p>{e.description}</p>
      {e.results_summary && (
        <>
          <h2>Results</h2>
          <p>{e.results_summary}</p>
        </>
      )}
      <div className="actions">
        {!past &&
          (e.link ? (
            <a className="action hot" href={e.link} target="_blank" rel="noopener noreferrer">
              Register ↗
            </a>
          ) : (
            <strong>Registration hasn’t opened yet.</strong>
          ))}
        {e.bracket_link && (
          <a className="jump" href={e.bracket_link} target="_blank" rel="noopener noreferrer">
            View bracket ↗
          </a>
        )}
      </div>
    </article>
  );
}
