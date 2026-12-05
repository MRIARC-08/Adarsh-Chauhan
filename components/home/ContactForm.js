"use client";

import { useState, useTransition } from "react";
import { sendEmail } from "../../app/actions/sendEmail";

const field = "w-full border-b border-white/10 bg-transparent py-2.5 text-sm text-white placeholder:text-zinc-600 outline-none transition-colors focus:border-white/40";

// Message form that uses the site's existing Resend server action (app/actions/sendEmail.js).
export function ContactForm() {
  const [pending, start] = useTransition();
  const [status, setStatus] = useState("idle");
  const [err, setErr] = useState("");

  function submit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    start(async () => {
      setStatus("idle");
      setErr("");
      const res = await sendEmail(data);
      if (res?.error) {
        setStatus("error");
        setErr(res.error);
      } else {
        setStatus("sent");
        form.reset();
      }
    });
  }

  return (
    <form onSubmit={submit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block">
          <span className="text-[0.65rem] uppercase tracking-[0.2em] text-zinc-500">Name</span>
          <input name="name" required autoComplete="name" className={field} placeholder="Your name" />
        </label>
        <label className="block">
          <span className="text-[0.65rem] uppercase tracking-[0.2em] text-zinc-500">Email</span>
          <input name="email" type="email" required autoComplete="email" className={field} placeholder="you@example.com" />
        </label>
      </div>
      <label className="block">
        <span className="text-[0.65rem] uppercase tracking-[0.2em] text-zinc-500">Message</span>
        <textarea name="message" required rows={4} className={`${field} resize-none`} placeholder="What would you like to talk about?" />
      </label>
      <div className="flex flex-wrap items-center gap-4">
        <button type="submit" disabled={pending} className="rounded-full bg-white px-5 py-2.5 text-xs font-medium text-black transition-opacity hover:opacity-90 disabled:opacity-50">
          {pending ? "Sending..." : "Send message"}
        </button>
        <p aria-live="polite" className={`text-xs ${status === "error" ? "text-red-400" : "text-zinc-400"}`}>
          {status === "sent" ? "Message sent. I will get back to you soon." : status === "error" ? err : ""}
        </p>
      </div>
    </form>
  );
}
