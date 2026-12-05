import { site } from "../../lib/site";

export function Footer() {
  return (
    <footer className="border-t border-dashed border-white/15 px-6 pb-28 pt-8 text-center text-xs text-zinc-600">
      © {new Date().getFullYear()} {site.name} · {site.location}
    </footer>
  );
}
