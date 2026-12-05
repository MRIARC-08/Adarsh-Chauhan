"use client";

import { usePathname } from "next/navigation";
import { site } from "../../lib/site";

export function Footer() {
  // The home page ends with the pixel banner and carries its own copyright line.
  if (usePathname() === "/") return null;
  return (
    <footer className="px-6 pb-28 pt-4 text-center text-xs text-zinc-600">
      © {new Date().getFullYear()} {site.name} · {site.location}
    </footer>
  );
}
