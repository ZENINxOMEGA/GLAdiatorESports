"use client";

import { useState } from "react";
import emailjs from "@emailjs/browser";
import toast from "react-hot-toast";
import { createClient } from "@/lib/supabase/client";
import { SITE_CONSTANTS } from "@/lib/constants";
import SectionHeader from "@/components/layout/SectionHeader";

export default function ContactPage() {
  const supabase = createClient();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const dbPromise = supabase.from("contact").insert([formData]);

      const emailPromise = emailjs.send(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID!,
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID!,
        {
          from_name: formData.name,
          from_email: formData.email,
          subject: formData.subject,
          message: formData.message,
        },
        process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY!,
      );

      const results = await Promise.allSettled([dbPromise, emailPromise]);

      const dbResult = results[0];
      const emailResult = results[1];

      if (dbResult.status === "rejected" && emailResult.status === "rejected") {
        throw new Error("Both database and email services failed. Please try again later.");
      }

      if (dbResult.status === "fulfilled" && dbResult.value.error) {
        console.error("Database insert error:", dbResult.value.error);
        if (emailResult.status === "rejected") {
          throw new Error("Failed to send message. Please try again.");
        }
      }

      setSubmitted(true);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : JSON.stringify(err);
      console.error("Full error:", err);
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="wrap page contact">
      <div>
        <SectionHeader
          title="Contact us"
          description="Tell us which game you play, ask about trials or propose a partnership."
        />
        <address>
          GLA University, Mathura, UP
          <br />
          <a href="mailto:esports@gla.ac.in">esports@gla.ac.in</a>
        </address>
        <div className="social">
          <a href={SITE_CONSTANTS.INSTAGRAM_URL}>Instagram ↗</a>
          <a href={SITE_CONSTANTS.DISCORD_URL}>Discord ↗</a>
        </div>
      </div>
      {submitted ? (
        <div role="status" className="receipt">
          <h2>Message sent</h2>
          <p>We’ll reply to {formData.email}.</p>
          <button
            className="jump"
            onClick={() => {
              setFormData({ name: "", email: "", subject: "", message: "" });
              setSubmitted(false);
            }}
          >
            Send another message ↗
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit}>
          {(["name", "email", "subject"] as const).map((key) => (
            <label key={key}>
              {key}
              <input
                name={key}
                required
                type={key === "email" ? "email" : "text"}
                value={formData[key]}
                autoComplete={key === "subject" ? "off" : key}
                onChange={(e) => setFormData({ ...formData, [key]: e.target.value })}
              />
            </label>
          ))}
          <label>
            Message
            <textarea
              name="message"
              rows={5}
              required
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
            />
          </label>
          <button className="action hot" disabled={loading}>
            {loading ? "Sending…" : "Send message ↗"}
          </button>
        </form>
      )}
    </section>
  );
}
