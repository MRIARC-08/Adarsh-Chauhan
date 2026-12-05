"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ContactForm } from "./ContactForm";

// "Connect with me" button. Opens a dialog with the message form (same sendEmail action).
export function ConnectModal({ email }) {
  const [open, setOpen] = useState(false);
  const back = useRef(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    const t = setTimeout(() => back.current?.querySelector("input")?.focus(), 50);
    return () => {
      clearTimeout(t);
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="pointer-events-auto rounded-full border border-white/30 bg-black/50 px-6 py-3 text-sm font-medium text-white backdrop-blur-md transition-colors hover:bg-white hover:text-black"
      >
        Connect with me
      </button>
      {open &&
        createPortal(
          <div
            ref={back}
            role="dialog"
            aria-modal="true"
            aria-label="Send a message"
            onMouseDown={(e) => e.target === e.currentTarget && setOpen(false)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 px-4 backdrop-blur-sm"
          >
            <div className="relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-white/15 bg-[#0b0b0b] p-6 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.9)] sm:p-8">
              <button type="button" onClick={() => setOpen(false)} aria-label="Close" className="absolute right-4 top-4 flex size-8 items-center justify-center rounded-full text-zinc-400 transition-colors hover:bg-white/10 hover:text-white">
                <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M6 6l12 12M18 6 6 18" /></svg>
              </button>
              <h3 className="font-serif text-3xl text-white">Connect with me</h3>
              <p className="mt-2 mb-6 text-xs leading-6 text-zinc-500">Send a message, or email <a href={`mailto:${email}`} className="text-zinc-300 underline decoration-white/30 underline-offset-4 hover:decoration-white">{email}</a>.</p>
              <ContactForm />
            </div>
          </div>,
          document.body
        )}
    </>
  );
}
