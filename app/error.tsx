"use client";

import Link from "next/link";

export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <section className="fault">
      <h1>Connection lost</h1>
      <p>We couldn’t load this page. Try again in a moment.</p>
      <div>
        <button onClick={reset} className="btn-primary">
          Try again
        </button>
        <Link href="/" className="btn-ghost">
          Back to home
        </Link>
      </div>
    </section>
  );
}
