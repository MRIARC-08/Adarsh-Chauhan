import { techInfo } from "../../lib/tech";

// A brand icon in its own color. Names with no icon get a small grey dot.
export function TechIcon({ name, size = 20, className = "" }) {
  const t = techInfo(name);
  if (!t.path) {
    return <span aria-hidden="true" className={`inline-block rounded-full bg-zinc-500 ${className}`} style={{ width: size * 0.4, height: size * 0.4 }} />;
  }
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" width={size} height={size} fill={t.color} className={className}>
      <path d={t.path} />
    </svg>
  );
}

// Small black pill with a thin border, like the tags in the reference.
export function TechChip({ name, icon = true }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-black px-2.5 py-1 text-[0.65rem] text-zinc-300">
      {icon ? <TechIcon name={name} size={12} /> : null}
      {name}
    </span>
  );
}
