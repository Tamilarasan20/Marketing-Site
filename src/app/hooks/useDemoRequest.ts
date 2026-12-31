import { useState, type FormEvent } from "react";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Where a visitor goes to agree a time, once their email is saved. */
export const DEMO_X_URL = "https://x.com/TKtamilarasan2";

/**
 * A demo request: one work email, saved through api/book-demo.ts. Then the visitor can message
 * us on X (DEMO_X_URL) to set a time; without X, the team answers by email.
 * The free Meta ads audit uses it too, with its own plan and goal.
 * The form needs a hidden "website" field: people never see it, bots fill it in.
 */
export function useDemoRequest(location: string, plan = "enterprise", goal = "book_demo_submit") {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"form" | "saving" | "done">("form");
  const [error, setError] = useState("");

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const value = email.trim();
    if (!EMAIL_RE.test(value)) {
      setError("Please enter a valid work email.");
      return;
    }
    const website = (new FormData(e.currentTarget).get("website") as string) || "";
    setError("");
    setStatus("saving");
    try {
      const res = await fetch("/api/book-demo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: value, plan, page: window.location.pathname, lang: document.documentElement.lang || navigator.language, website }),
      });
      if (!res.ok) throw new Error(String(res.status));
      window.minilytics?.("goal", goal, { location });
      setStatus("done");
    } catch {
      setError("Something went wrong. Please try again.");
      setStatus("form");
    }
  };

  const reset = () => {
    setStatus("form");
    setEmail("");
  };

  const trackX = () => window.minilytics?.("goal", "book_demo_x", { location });

  return { email, setEmail, status, error, submit, reset, trackX };
}
