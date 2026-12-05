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
    <div className="mt-6 flex flex-wrap items-center gap-3">
      <a href={`mailto:${email}`} className="break-all rounded-full bg-white px-5 py-2.5 text-xs font-medium text-black transition-transform hover:scale-[1.03]">
        {email}
      </a>
      <button type="button" onClick={copy} className="rounded-full border border-white/20 px-4 py-2.5 text-xs transition-colors hover:border-white/60">
        {done ? "Copied" : "Copy"}
      </button>
    </div>
  );
}
