"use client";

import { useState, type FormEvent } from "react";

type Status = { kind: "idle" | "loading" | "success" | "error"; message: string };

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function WaitlistForm({
  id,
  placeholder,
  buttonLabel,
  platform = "Both",
  source,
  fullWidth,
}: {
  id: string;
  placeholder: string;
  buttonLabel: string;
  platform?: "iOS" | "Android" | "Both";
  source: string;
  fullWidth?: boolean;
}) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>({ kind: "idle", message: "" });

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const trimmed = email.trim();
    if (!EMAIL_PATTERN.test(trimmed)) {
      setStatus({ kind: "error", message: "Please enter a valid email address." });
      return;
    }

    setStatus({ kind: "loading", message: "" });
    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: trimmed, platform, source }),
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) throw new Error(data.error || "Something went wrong. Please try again.");
      setStatus({
        kind: "success",
        message: `You're on the early-access list (${trimmed} · ${platform}). We'll reach out soon!`,
      });
      setEmail("");
    } catch (err) {
      setStatus({ kind: "error", message: err instanceof Error ? err.message : "Something went wrong. Please try again." });
    }
  }

  return (
    <div className="waitlist-wrap">
      <form className="waitlist-form" style={fullWidth ? { maxWidth: "100%" } : undefined} onSubmit={handleSubmit} noValidate>
        <label htmlFor={id} className="sr-only">
          Email address
        </label>
        <input
          id={id}
          className="waitlist-input"
          type="email"
          required
          placeholder={placeholder}
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          aria-invalid={status.kind === "error"}
          aria-describedby={`${id}-feedback`}
        />
        <button type="submit" className="btn btn-primary" disabled={status.kind === "loading"}>
          {status.kind === "loading" ? "Joining…" : buttonLabel} <span aria-hidden="true">&rarr;</span>
        </button>
      </form>
      <div
        id={`${id}-feedback`}
        className={`waitlist-feedback${status.kind === "error" ? " is-error" : ""}`}
        role="status"
        aria-live="polite"
      >
        {status.message}
      </div>
    </div>
  );
}
