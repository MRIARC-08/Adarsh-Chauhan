import { heatSnapshot, heatSnapshotDate } from "./heat-data";

const USER = "MRIARC-08";

// Reads the public contribution calendar from GitHub (refreshed every 6 hours).
// If GitHub cannot be reached, the saved snapshot is used and marked as such.
export async function getHeat() {
  try {
    const res = await fetch(`https://github.com/users/${USER}/contributions`, { next: { revalidate: 21600 } });
    if (!res.ok) throw new Error("status " + res.status);
    const html = await res.text();
    const tips = {};
    for (const m of html.matchAll(/for="(contribution-day-component-[\d-]+)"[^>]*>([^<]*)</g)) {
      const n = m[2].match(/^(\d+) contribution/);
      tips[m[1]] = n ? Number(n[1]) : 0;
    }
    const days = [];
    for (const m of html.matchAll(/<td[^>]*data-date="([\d-]+)"[^>]*id="([^"]+)"[^>]*data-level="(\d)"/g)) {
      days.push([m[1], tips[m[2]] ?? 0, Number(m[3])]);
    }
    if (days.length < 300) throw new Error("unexpected page");
    days.sort((a, b) => (a[0] < b[0] ? -1 : 1));
    return { days, live: true, asOf: days[days.length - 1][0] };
  } catch {
    return { days: heatSnapshot, live: false, asOf: heatSnapshotDate };
  }
}
