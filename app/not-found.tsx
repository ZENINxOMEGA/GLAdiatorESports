import Link from "next/link";

export default function NotFound() {
  return (
    <section className="fault">
      <h1>404 / Out of bounds</h1>
      <p>We couldn’t find this page.</p>
      <Link className="btn-primary" href="/">
        Back to home ↗
      </Link>
    </section>
  );
}
