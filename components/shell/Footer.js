import { site } from "../../lib/site";

export function Footer() {
  return (
    <footer className="border-t border-white/10 py-8 text-center font-mono text-xs text-zinc-500">
      © {new Date().getFullYear()} {site.name} · {site.location}
    </footer>
  );
}
