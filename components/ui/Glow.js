// Soft blurred colored light, used behind sections for depth.
export function Glow({ color = "#7aa7ff", className = "", delay = "0s" }) {
  return (
    <div
      aria-hidden="true"
      className={`glow-blob pointer-events-none absolute rounded-full blur-[110px] ${className}`}
      style={{ background: color, opacity: 0.16, animationDelay: delay }}
    />
  );
}
