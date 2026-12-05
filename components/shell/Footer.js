import { site } from "../../lib/site";

export function Footer() {
  return (
    <footer className="px-6 pb-28 pt-4 text-center text-xs text-zinc-600">
      © {new Date().getFullYear()} {site.name} · {site.location}
    </footer>
  );
}
