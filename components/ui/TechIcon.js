import { techInfo } from "../../lib/tech";

// A colored brand icon, or a colored dot when there is no icon for the name.
export function TechIcon({ name, size = 20, className = "" }) {
  const t = techInfo(name);
  if (!t.path) {
    return <span aria-hidden="true" className={`inline-block rounded-full ${className}`} style={{ width: size * 0.45, height: size * 0.45, background: t.color }} />;
  }
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" width={size} height={size} fill={t.color} className={className}>
      <path d={t.path} />
    </svg>
  );
}

export function TechChip({ name }) {
  const t = techInfo(name);
  return (
    <span
      className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs text-zinc-300 transition-colors hover:border-white/25"
      style={{ boxShadow: `0 0 18px -8px ${t.color}` }}
    >
      <TechIcon name={name} size={14} />
      {name}
    </span>
  );
}
