"use client";

import { useState, useEffect, useSyncExternalStore } from "react";
import { createClient } from "@/lib/supabase/client";
import Link from "next/link";
import { useRouter } from "next/navigation";

const subscribe = () => () => {};
const readUnlock = () => sessionStorage.getItem("admin_unlocked") === "true";

export default function LoginPage() {
  const supabase = createClient();

  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const isUnlocked = useSyncExternalStore(subscribe, readUnlock, () => false);

  useEffect(() => {
    if (!readUnlock()) router.replace("/");
  }, [router]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    // Step 1 — attempt login
    const { data, error: signInError } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (signInError) {
      setError("Invalid email or password.");
      setLoading(false);
      return;
    }

    // Step 2 — check if this email is an admin
    const { data: adminCheck } = await supabase
      .from("admins")
      .select("id")
      .eq("email", data.user?.email)
      .single();

    if (!adminCheck) {
      // Not an admin — sign them out and show error
      await supabase.auth.signOut();
      setError("Access denied. You are not an admin.");
      setLoading(false);
      return;
    }

    // Step 3 — all good, go to admin dashboard
    sessionStorage.removeItem("admin_unlocked");
    router.push("/admin");
  };

  if (!isUnlocked) {
    return null; // Don't render anything while redirecting or if unauthorized
  }

  return (
    <section className="wrap page login">
      <h1>Admin login</h1>
      <form onSubmit={handleLogin}>
        <label>
          Email
          <input
            required
            type="email"
            autoComplete="username"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </label>
        <label>
          Password
          <input
            required
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </label>
        {error && <p role="alert">{error}</p>}
        <button className="action hot" disabled={loading}>
          {loading ? "Checking…" : "Sign in ↗"}
        </button>
        <Link className="jump" href="/">
          Return to site
        </Link>
      </form>
    </section>
  );
}
