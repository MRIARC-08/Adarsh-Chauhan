"use client";

import { useState } from "react";

export function CopyEmail({ email }) {
  const [done, setDone] = useState(false);
  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setDone(true);
      setTimeout(() => setDone(false), 2000);
    } catch {}
  }
  return (
    <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
      <a href={`mailto:${email}`} className="rounded-full bg-white px-6 py-3 text-sm font-medium text-black shadow-[0_0_40px_-8px_#7aa7ff] transition-transform hover:scale-105">
        {email}
      </a>
      <button type="button" onClick={copy} className="rounded-full border border-white/20 px-5 py-3 text-sm transition-colors hover:border-white/60">
        {done ? "Copied" : "Copy"}
      </button>
    </div>
  );
}
