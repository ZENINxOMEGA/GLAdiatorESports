import Link from "next/link";
import type { Event } from "@/types";
import { dateLabel } from "@/lib/fixtures";
import { ArrowRightIcon } from "./Icons";

export default function EventCard({ event, past = false }: { event: Event; past?: boolean }) {
  return (
    <article className="fixture">
      <time dateTime={event.date}>{dateLabel(event.date)}</time>
      <div>
        <h3>
          <Link href={"/events/" + event.id}>{event.title}</Link>
        </h3>
        <p>{[event.time, event.location].filter(Boolean).join(" · ")}</p>
        <p className="summary">{event.description}</p>
      </div>
      {!past && event.link ? (
        <a className="jump" href={event.link} target="_blank" rel="noopener noreferrer">
          Register <ArrowRightIcon />
        </a>
      ) : (
        <Link className="jump" href={"/events/" + event.id}>
          Details <ArrowRightIcon />
        </Link>
      )}
    </article>
  );
}
