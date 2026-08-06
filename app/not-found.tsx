import Link from "next/link";

export default function NotFound() {
    return (
        <section className="min-h-screen flex items-center justify-center px-4">
            <div className="text-center">
                <span className="chip mb-6 inline-flex">Error 404</span>
                <h1
                    className="font-display text-8xl font-bold uppercase mb-4"
                    style={{
                        fontFamily: "'Syne', sans-serif",
                        background: "linear-gradient(135deg, #00e5ff 0%, #a855f7 100%)",
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                        backgroundClip: "text",
                    }}
                >
                    404
                </h1>
                <p
                    className="font-display text-2xl font-bold uppercase mb-6"
                    style={{ fontFamily: "'Syne', sans-serif", color: "rgba(255,255,255,0.5)" }}
                >
                    Page Not Found
                </p>
                <p className="max-w-md mx-auto mb-10" style={{ color: "rgba(255,255,255,0.35)" }}>
                    The page you&apos;re looking for doesn&apos;t exist or has been moved.
                </p>
                <Link href="/" className="btn-primary">
                    Back to Home
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                </Link>
            </div>
        </section>
    );
}