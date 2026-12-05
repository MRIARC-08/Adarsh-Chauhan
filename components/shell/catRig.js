/* Cute black cat mascot, drawn by us on a 2D canvas (no third-party assets).
   Inspired by the NERRA cat: black, pointed ears, big eyes. Round head, chubby body,
   short jointed legs (two-bone IK from a footfall cycle), fluffy tail and a sunset scarf.
   Soft gradient shading, a soft rim light from above and a clean outline. */

export const LW = 220;
export const LH = 140;
const GROUND = 124;
const HX = 146;
const HY = 58;
const LIFT = 7;

const lerp = (a, b, t) => a + (b - a) * t;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

/* ---------- geometry helpers ---------- */

function smoothClosed(pts, n = 6) {
  const out = [];
  const L = pts.length;
  for (let i = 0; i < L; i++) {
    const p0 = pts[(i - 1 + L) % L], p1 = pts[i], p2 = pts[(i + 1) % L], p3 = pts[(i + 2) % L];
    for (let j = 0; j < n; j++) {
      const t = j / n, t2 = t * t, t3 = t2 * t;
      const f = (a, b, c, d) => 0.5 * (2 * b + (-a + c) * t + (2 * a - 5 * b + 4 * c - d) * t2 + (-a + 3 * b - 3 * c + d) * t3);
      out.push([f(p0[0], p1[0], p2[0], p3[0]), f(p0[1], p1[1], p2[1], p3[1])]);
    }
  }
  return out;
}

function catmullOpen(pts, rad, n = 5) {
  const out = [];
  const L = pts.length;
  for (let i = 0; i < L - 1; i++) {
    const p0 = pts[Math.max(i - 1, 0)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(i + 2, L - 1)];
    for (let j = 0; j < n; j++) {
      const t = j / n, t2 = t * t, t3 = t2 * t;
      const f = (a, b, c, d) => 0.5 * (2 * b + (-a + c) * t + (2 * a - 5 * b + 4 * c - d) * t2 + (-a + 3 * b - 3 * c + d) * t3);
      out.push({ x: f(p0[0], p1[0], p2[0], p3[0]), y: f(p0[1], p1[1], p2[1], p3[1]), r: lerp(rad[i], rad[i + 1], t) });
    }
  }
  out.push({ x: pts[L - 1][0], y: pts[L - 1][1], r: rad[L - 1] });
  return out;
}

function polyInfo(pts) {
  let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
  for (const a of pts) {
    x0 = Math.min(x0, a[0]); y0 = Math.min(y0, a[1]); x1 = Math.max(x1, a[0]); y1 = Math.max(y1, a[1]);
  }
  return { x0, y0, x1, y1 };
}

/* tapered tube along a chain of joints: legs, tail, scarf */
function tube(joints, radii, n = 5) {
  const c = catmullOpen(joints, radii, n);
  const L = c.length;
  for (let i = 0; i < L; i++) {
    const a = c[Math.max(i - 1, 0)], b = c[Math.min(i + 1, L - 1)];
    const tx = b.x - a.x, ty = b.y - a.y;
    const l = Math.hypot(tx, ty) || 1;
    c[i].tx = tx / l; c[i].ty = ty / l; c[i].nx = -ty / l; c[i].ny = tx / l;
  }
  const left = c.map((p) => [p.x + p.nx * p.r, p.y + p.ny * p.r]);
  const right = c.map((p) => [p.x - p.nx * p.r, p.y - p.ny * p.r]).reverse();
  const e = c[L - 1], s = c[0];
  const capE = [], capS = [];
  for (let j = 1; j < 6; j++) {
    const th = (Math.PI * j) / 6;
    capE.push([e.x + (e.nx * Math.cos(th) + e.tx * Math.sin(th)) * e.r, e.y + (e.ny * Math.cos(th) + e.ty * Math.sin(th)) * e.r]);
    capS.push([s.x + (-s.nx * Math.cos(th) - s.tx * Math.sin(th)) * s.r, s.y + (-s.ny * Math.cos(th) - s.ty * Math.sin(th)) * s.r]);
  }
  return [...left, ...capE, ...right, ...capS];
}

function ik(h, f, l1, l2, bend) {
  let dx = f[0] - h[0], dy = f[1] - h[1];
  let d = Math.hypot(dx, dy) || 0.001;
  const max = l1 + l2 - 0.05;
  if (d > max) { dx *= max / d; dy *= max / d; d = max; }
  const min = Math.abs(l1 - l2) + 0.5;
  if (d < min) d = min;
  const a = (l1 * l1 - l2 * l2 + d * d) / (2 * d);
  const hh = Math.sqrt(Math.max(0, l1 * l1 - a * a));
  const dl = Math.hypot(dx, dy) || 0.001;
  const ux = dx / dl, uy = dy / dl;
  return { knee: [h[0] + ux * a - uy * hh * bend, h[1] + uy * a + ux * hh * bend], foot: [h[0] + dx, h[1] + dy] };
}

function footPath(p, duty, SL, H) {
  p = ((p % 1) + 1) % 1;
  if (p < duty) return [SL / 2 - (SL * p) / duty, 0];
  const u = (p - duty) / (1 - duty);
  const e = u * u * (3 - 2 * u);
  return [-SL / 2 + SL * e, Math.sin(Math.PI * Math.pow(u, 0.8)) * H];
}

/* ---------- static parts ---------- */

const PARTS = (() => {
  const bodyPoly = smoothClosed([
    [58, 71], [78, 62], [104, 62], [128, 68], [142, 82], [139, 100],
    [119, 109], [90, 111], [66, 108], [52, 96], [50, 82],
  ], 7);
  const headPts = [];
  for (let i = 0; i < 56; i++) {
    const a = (i / 56) * Math.PI * 2;
    let r = 1;
    // soft cheek fluff low on both sides
    for (const c of [0.62, 0.38, 2.5, 2.76]) r += 0.06 * Math.exp(-Math.pow((a - c) / 0.11, 2));
    headPts.push([HX + Math.cos(a) * 29 * r, HY + Math.sin(a) * 25 * r]);
  }
  const earPts = [[122, 47], [120, 26], [128, 18], [145, 33], [139, 44]];
  const mkEar = (mirror) => {
    const pts = earPts.map(([x, y]) => (mirror ? [2 * HX - x, y] : [x, y]));
    const poly = smoothClosed(pts, 5);
    const cx = mirror ? 2 * HX - 134 : 134;
    return {
      poly, info: polyInfo(poly),
      inner: smoothClosed(pts.map(([x, y]) => [lerp(x, cx, 0.45), lerp(y, 34, 0.4) + 2]), 4),
      base: mirror ? [2 * HX - 133, 40] : [133, 40],
    };
  };
  return { body: { poly: bodyPoly, info: polyInfo(bodyPoly) }, head: { poly: headPts, info: polyInfo(headPts) }, earL: mkEar(false), earR: mkEar(true) };
})();

/* ---------- drawing ---------- */

function pathOf(ctx, poly) {
  ctx.beginPath();
  poly.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])));
  ctx.closePath();
}

function renderSoft(ctx, poly, info, o) {
  const far = !!o.far;
  const g = ctx.createLinearGradient(0, info.y0, 0, info.y1);
  if (far) { g.addColorStop(0, "#17161e"); g.addColorStop(1, "#08080b"); }
  else { g.addColorStop(0, "#2b2a38"); g.addColorStop(0.5, "#16151d"); g.addColorStop(1, "#09090d"); }
  pathOf(ctx, poly);
  ctx.fillStyle = g;
  ctx.fill();
  ctx.save();
  ctx.clip();
  if (o.hl) {
    const h = ctx.createRadialGradient(o.hl[0], o.hl[1], 0, o.hl[0], o.hl[1], o.hl[2]);
    h.addColorStop(0, `rgba(190,170,255,${o.hl[3]})`);
    h.addColorStop(1, "rgba(190,170,255,0)");
    ctx.fillStyle = h;
    ctx.fillRect(info.x0 - 2, info.y0 - 2, info.x1 - info.x0 + 4, info.y1 - info.y0 + 4);
  }
  // soft rim light along the top edge (lilac to pink, like the banner)
  const rg = ctx.createLinearGradient(0, info.y0, 0, info.y0 + (info.y1 - info.y0) * 0.55);
  rg.addColorStop(0, far ? "rgba(214,160,255,0.25)" : "rgba(236,170,255,0.6)");
  rg.addColorStop(1, "rgba(236,170,255,0)");
  pathOf(ctx, poly);
  ctx.strokeStyle = rg;
  ctx.lineWidth = o.rimW || 5;
  ctx.lineJoin = "round";
  ctx.stroke();
  ctx.restore();
  pathOf(ctx, poly);
  ctx.strokeStyle = "#050507";
  ctx.lineWidth = 1.3;
  ctx.lineJoin = "round";
  ctx.stroke();
}

/* Moods: target values for the expression and body-language parameters (blended by the caller). */
export const EMO_KEYS = ["happy", "sleepy", "curious", "surprised", "annoyed", "scared", "grumpy", "love", "crouch", "puff", "shake", "held", "lash"];
export const EMOTIONS = {
  neutral: {},
  curious: { curious: 1 },
  happy: { happy: 1 },
  love: { love: 1 },
  sleepy: { sleepy: 1 },
  surprised: { surprised: 1 },
  annoyed: { annoyed: 1, lash: 1 },
  scared: { scared: 1, puff: 1, crouch: 0.7, shake: 1 },
  grumpy: { grumpy: 1, crouch: 0.25, lash: 0.5 },
  held: { held: 1, scared: 0.55, puff: 0.25 },
};

function drawLeg(ctx, hip, phase, restX, bend, far, M, bobY, hind, idx, S) {
  const [dx, lift] = footPath(phase, M.duty, M.SL, M.H);
  const held = S.held || 0;
  let ax = hip[0] + restX + dx;
  let ay = GROUND - 4.4 - lift - bobY + M.lift + M.jump * 0.5;
  if (held > 0) {
    ax = lerp(ax, hip[0] + restX * 0.3 + Math.sin(S.t * 2.6 + idx * 1.7) * 3.5, held);
    ay = lerp(ay, hip[1] + 21.5, held);
  }
  const sol = ik(hip, [ax, ay], 12.5, 13.5, bend);
  const droop = M.H ? clamp(lift / M.H, 0, 1) : 0;
  const ang = lerp(0.02 + droop * 0.7, 0.95, held);
  const radii = hind ? [8.5, 6.4, 4.9] : [7.5, 5.8, 4.8];
  renderSoft(ctx, tube([hip, sol.knee, sol.foot], radii, 6), { x0: 0, y0: hip[1] - 8, x1: 0, y1: sol.foot[1] + 5 }, { far, rimW: 4, hl: far ? null : [hip[0], hip[1] + 4, 12, 0.1] });
  const px = sol.foot[0] + Math.cos(ang) * 2.6, py = sol.foot[1] + 1.4 + Math.sin(ang) * 2.6;
  const paw = [];
  for (let i = 0; i < 20; i++) {
    const a = (i / 20) * Math.PI * 2;
    const ex = Math.cos(a) * 6.4, ey = Math.sin(a) * 4.6;
    paw.push([px + ex * Math.cos(ang) - ey * Math.sin(ang), py + ex * Math.sin(ang) + ey * Math.cos(ang)]);
  }
  renderSoft(ctx, paw, polyInfo(paw), { far, rimW: 3 });
}

function heart(ctx, x, y, s, fill) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  ctx.beginPath();
  ctx.moveTo(0, 3);
  ctx.bezierCurveTo(-6, -1, -3.5, -6, 0, -3);
  ctx.bezierCurveTo(3.5, -6, 6, -1, 0, 3);
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
  ctx.restore();
}

function drawEye(ctx, cx, cy, S, open, side) {
  const love = S.love || 0, hap = S.happy || 0, sur = S.surprised || 0, sca = S.scared || 0;
  const ann = S.annoyed || 0, gru = S.grumpy || 0;
  ctx.save();
  ctx.translate(cx, cy);
  if (love > 0.5) {
    const pulse = 1 + Math.sin(S.t * 9) * 0.1;
    ctx.shadowColor = "rgba(255,90,150,0.8)";
    ctx.shadowBlur = 5;
    heart(ctx, 0, 0.5, 1.5 * pulse, "#ff5c9a");
    ctx.shadowBlur = 0;
    heart(ctx, -1.6, -1.4, 0.35, "rgba(255,255,255,0.85)");
    ctx.restore();
    return;
  }
  if (hap > 0.5) {
    ctx.strokeStyle = "#ffc765";
    ctx.shadowColor = "rgba(255,170,60,0.7)";
    ctx.shadowBlur = 4;
    ctx.lineWidth = 2.8;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(-6, 3.5);
    ctx.quadraticCurveTo(0, -6.5, 6, 3.5);
    ctx.stroke();
    ctx.restore();
    return;
  }
  ctx.scale(1 + (S.curious || 0) * 0.1 + sur * 0.2 + sca * 0.18, 1 + (S.curious || 0) * 0.1 + sur * 0.22 + sca * 0.18);
  const rx = 7.2, ry = 8.8;
  const shake = sca ? Math.sin(S.t * 70) * 0.5 * sca : 0;
  const lx = S.look[0] * 2 + ann * 1.4 * (S.face || 1) * 0 + shake, ly = S.look[1] * 1.6;
  ctx.beginPath();
  ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
  ctx.save();
  ctx.clip();
  ctx.fillStyle = "#0c0709";
  ctx.fillRect(-9, -10, 18, 20);
  const ig = ctx.createRadialGradient(lx, ly + 1.5, 0.5, lx, ly, 7.4);
  ig.addColorStop(0, "#ffe7a6");
  ig.addColorStop(0.5, "#ffb347");
  ig.addColorStop(1, "#b8570c");
  ctx.fillStyle = ig;
  ctx.beginPath();
  ctx.arc(lx, ly, 7, 0, Math.PI * 2);
  ctx.fill();
  const pr = clamp(3 + (S.curious || 0) * 1.3 + hap * 0.5 + sca * 2.4 - sur * 1.2 - ann * 0.6, 1.4, 5.8);
  ctx.fillStyle = "#0b0507";
  ctx.beginPath();
  ctx.ellipse(lx, ly, pr, pr * 1.15, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "rgba(255,255,255,0.97)";
  ctx.beginPath();
  ctx.arc(lx - 2.4, ly - 2.9, 2.2 + sca * 0.4, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "rgba(255,255,255,0.7)";
  ctx.beginPath();
  ctx.arc(lx + 2.3, ly + 2.4, 1, 0, Math.PI * 2);
  ctx.fill();
  // lids: blink/sleepy cover, annoyed (slanted) and grumpy (heavy, flat)
  const inner = -side;
  const blink = (1 - open) * (ry * 2 + 1);
  const cover = Math.max(blink, ann * ry * 2 * 0.28, gru * ry * 2 * 0.42);
  const slope = (ann * 5.5 + gru * 1.4) * inner;
  if (cover > 0.2 || Math.abs(slope) > 0.2) {
    ctx.fillStyle = "#17161d";
    ctx.beginPath();
    ctx.moveTo(-10, -ry - 2);
    ctx.lineTo(10, -ry - 2);
    ctx.lineTo(10, -ry - 1 + cover + (slope * 10) / rx);
    ctx.lineTo(-10, -ry - 1 + cover - (slope * 10) / rx);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = "rgba(0,0,0,0.75)";
    ctx.lineWidth = 0.9;
    ctx.beginPath();
    ctx.moveTo(10, -ry - 1 + cover + (slope * 10) / rx);
    ctx.lineTo(-10, -ry - 1 + cover - (slope * 10) / rx);
    ctx.stroke();
  }
  ctx.restore();
  ctx.beginPath();
  ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
  ctx.strokeStyle = "rgba(0,0,0,0.85)";
  ctx.lineWidth = 1;
  ctx.stroke();
  ctx.restore();
}

function scarfFill(ctx, poly, info) {
  const g = ctx.createLinearGradient(info.x0, 0, info.x1, 0);
  g.addColorStop(0, "#7c5cf0");
  g.addColorStop(1, "#f0589c");
  pathOf(ctx, poly);
  ctx.fillStyle = g;
  ctx.fill();
  ctx.save();
  ctx.clip();
  const sh = ctx.createLinearGradient(0, info.y0, 0, info.y1);
  sh.addColorStop(0, "rgba(255,255,255,0.28)");
  sh.addColorStop(0.5, "rgba(255,255,255,0)");
  sh.addColorStop(1, "rgba(30,0,40,0.35)");
  ctx.fillStyle = sh;
  ctx.fillRect(info.x0, info.y0, info.x1 - info.x0, info.y1 - info.y0);
  ctx.restore();
  pathOf(ctx, poly);
  ctx.strokeStyle = "rgba(40,10,60,0.9)";
  ctx.lineWidth = 1.2;
  ctx.lineJoin = "round";
  ctx.stroke();
}

/* little symbols above the head so each mood reads at a glance; drawn un-mirrored */
function marks(ctx, S) {
  const face = S.face || 1;
  const put = (x, y, fn) => {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(face, 1);
    fn();
    ctx.restore();
  };
  const sur = S.surprised || 0, ann = S.annoyed || 0, sca = S.scared || 0, love = S.love || 0, sl = S.sleepy || 0;
  if (sur > 0.3) {
    put(HX + 28, HY - 19, () => {
      ctx.globalAlpha = Math.min(1, sur);
      ctx.strokeStyle = "#ffc765";
      ctx.fillStyle = "#ffc765";
      ctx.lineWidth = 3;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(0, -9); ctx.lineTo(0, 1.5);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(0, 7, 1.8, 0, Math.PI * 2);
      ctx.fill();
    });
  }
  if (ann > 0.3) {
    put(HX + 20, HY - 24, () => {
      ctx.globalAlpha = Math.min(1, ann);
      ctx.strokeStyle = "#ff5a5a";
      ctx.lineWidth = 2;
      ctx.lineCap = "round";
      ctx.beginPath();
      for (const [sx, sy] of [[-1, -1], [1, 1], [1, -1], [-1, 1]]) {
        ctx.moveTo(sx * 1.2, sy * 1.2);
        ctx.quadraticCurveTo(sx * 5, sy * 1.5, sx * 5, sy * 5);
      }
      ctx.stroke();
    });
  }
  if (sca > 0.3) {
    put(HX + 30, HY - 8, () => {
      ctx.globalAlpha = Math.min(1, sca);
      const dy = (S.t * 14) % 5;
      ctx.fillStyle = "#7fd4ff";
      ctx.strokeStyle = "rgba(10,40,70,0.9)";
      ctx.lineWidth = 0.9;
      ctx.beginPath();
      ctx.moveTo(0, -6 + dy);
      ctx.quadraticCurveTo(5, 1 + dy, 0, 4.5 + dy);
      ctx.quadraticCurveTo(-5, 1 + dy, 0, -6 + dy);
      ctx.fill();
      ctx.stroke();
    });
  }
  if (love > 0.3) {
    for (let i = 0; i < 2; i++) {
      const ph = ((S.t * 0.8 + i * 0.5) % 1);
      ctx.save();
      ctx.globalAlpha = Math.min(1, love) * (1 - ph);
      heart(ctx, HX + (i ? 26 : -22) + Math.sin(ph * 6 + i) * 3, HY - 20 - ph * 22, 1.1 - i * 0.2, "#ff6fa5");
      ctx.restore();
    }
  }
  if (sl > 0.5) {
    for (let i = 0; i < 2; i++) {
      const ph = ((S.t * 0.35 + i * 0.5) % 1);
      put(HX + 24 + ph * 12, HY - 22 - ph * 18 - i * 3, () => {
        ctx.globalAlpha = Math.min(1, sl) * (1 - ph);
        ctx.strokeStyle = "#cbb8ff";
        ctx.lineWidth = 1.6;
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        const z = 3.5 - i * 0.8;
        ctx.beginPath();
        ctx.moveTo(-z, -z); ctx.lineTo(z, -z); ctx.lineTo(-z, z); ctx.lineTo(z, z);
        ctx.stroke();
      });
    }
  }
}

export function drawCat(ctx, S) {
  const g = (k) => S[k] || 0;
  const p = S.phase, t = S.t, m = S.move, r = S.run;
  const crouch = g("crouch"), puff = g("puff"), held = g("held"), lash = g("lash"), jump = g("jump");
  const sur = g("surprised"), ann = g("annoyed"), sca = g("scared"), gru = g("grumpy"), love = g("love");
  const walkO = { LH: 0, LF: 0.25, RH: 0.5, RF: 0.75 };
  const runO = { LH: 0, LF: 0.12, RH: 0.5, RF: 0.62 };
  const off = (k) => p + lerp(walkO[k], runO[k], r);
  const lift = LIFT - 6.5 * crouch;
  const M = { SL: lerp(20, 30, r) * m, H: lerp(6, 11, r) * m, duty: lerp(0.62, 0.4, r), lift, jump };

  const bobY = lerp(Math.sin(p * Math.PI * 4 + 0.6) * 1.7, -Math.abs(Math.sin(p * Math.PI * 2 + 0.5)) * 6, r) * m;
  const pitch = lerp(Math.sin(p * Math.PI * 2) * 0.015, Math.sin(p * Math.PI * 2 + 1.2) * 0.06, r) * m - held * 0.22 - sur * 0.05 + ann * 0.02;
  const breathe = 1 + Math.sin(t * (2.1 + sca * 10 + love * 1.2)) * (0.014 + sca * 0.02) * (1 - m);

  // ground shadow shrinks when the body lifts
  ctx.save();
  ctx.translate(100, GROUND + 1.5);
  const sUp = bobY - jump * 0.9;
  ctx.globalAlpha = 1 - held;
  ctx.scale(60 * (1 + sUp * 0.03), 5.5 * (1 + sUp * 0.04));
  const sg = ctx.createRadialGradient(0, 0, 0, 0, 0, 1);
  sg.addColorStop(0, `rgba(210,190,240,${clamp(0.32 + sUp * 0.02, 0.08, 0.4)})`);
  sg.addColorStop(0.6, "rgba(210,190,240,0.12)");
  sg.addColorStop(1, "rgba(210,190,240,0)");
  ctx.fillStyle = sg;
  ctx.beginPath();
  ctx.arc(0, 0, 1, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  ctx.save();
  ctx.translate(96, GROUND);
  ctx.scale(1, breathe);
  ctx.translate(-96, -GROUND);
  ctx.translate(g("shake") * Math.sin(t * 70) * 1.1, bobY - lift - jump - held * 8);
  ctx.translate(96, 90);
  ctx.rotate(pitch);
  ctx.scale(1 + puff * 0.06, 1 + puff * 0.06);
  ctx.translate(-96, -90);

  drawLeg(ctx, [75, 101], off("RH"), 2, -1, true, M, bobY, true, 0, S);
  drawLeg(ctx, [133, 101], off("RF"), 2, 1, true, M, bobY, false, 1, S);

  // fluffy tail with a lagging wave; bristles when scared, lashes when annoyed, hangs when held
  const wave = lerp(0.2, 0.1, r) + (1 - m) * 0.04 + lash * 0.3;
  const w = lerp(2.4, 6, r) + lash * 6;
  const joints = [[54, 86]];
  const tr = [7 * (1 + puff * 0.4)];
  let ang = lerp(-2.25, -2.5, r) + S.sleepy * 0.5;
  ang = lerp(ang, -1.6, puff);
  ang = lerp(ang, 1.9, held);
  ang = lerp(ang, -2.55, gru * 0.8);
  const curl = lerp(lerp(0.2, 0.08, r), 0.02, puff);
  const tw = [7, 9.6, 11.2, 11.4, 10.2, 8, 4.6];
  for (let i = 0; i < 6; i++) {
    ang += curl + Math.sin(t * w - i * 0.8 + (m ? p * 0.5 : 0)) * wave;
    const q = joints[i];
    const sl = lerp(11, 8.2, r) * (1 - 0.3 * held - 0.15 * gru);
    joints.push([q[0] + Math.cos(ang) * sl, q[1] + Math.sin(ang) * sl]);
    tr.push(tw[i + 1] * (1 + puff * 0.45));
  }
  {
    const poly = tube(joints, tr, 4);
    renderSoft(ctx, poly, polyInfo(poly), { rimW: 5, hl: [joints[3][0], joints[3][1] - 4, 14, 0.1] });
  }

  renderSoft(ctx, PARTS.body.poly, PARTS.body.info, { hl: [100, 74, 46, 0.14], rimW: 6 });

  drawLeg(ctx, [67, 102], off("LH"), 3, -1, false, M, bobY, true, 2, S);
  drawLeg(ctx, [125, 102], off("LF"), 3, 1, false, M, bobY, false, 3, S);

  // scarf ends: cloth ribbons with a wave travelling from the neck to the tip
  {
    const ribbon = (sx, sy, segs, seg, widthA, phOff, back) => {
      const sj = [[sx, sy]];
      const sr = [widthA];
      let a = lerp(lerp(1.75, 2.75, r) + back, 1.55, held);
      for (let i = 0; i < segs; i++) {
        const k = i + 1;
        const amp = (0.05 + 0.065 * k) * (0.35 + 0.65 * m + 0.2 * r) + 0.03 * k * (1 - m);
        const wv = Math.sin(t * lerp(2.2, 9, Math.max(m, r * 1.2)) - k * 0.85 + phOff)
          + 0.45 * Math.sin(p * Math.PI * 4 - k * 0.6 + phOff) * m;
        a += wv * amp * 0.6 + (m ? Math.sin(p * Math.PI * 2 - k * 0.5) * 0.03 * k : 0);
        const q = sj[i];
        sj.push([q[0] + Math.cos(a) * seg, q[1] + Math.sin(a) * seg]);
        sr.push(widthA * (1 - 0.05 * k) + 0.4 * Math.sin(k * 1.3 + t * 3) * (m + 0.2));
      }
      const poly = tube(sj, sr, 4);
      scarfFill(ctx, poly, polyInfo(poly));
    };
    ribbon(131, 84, 4, 6, 4.2, 1.7, -0.12);
    ribbon(126, 80, 6, 6.6, 4.8, 0, 0);
  }

  const hDy = lerp(Math.sin(p * Math.PI * 4 + 1.3) * 1, -bobY * 0.5, r) * m + S.sleepy * 4
    - sur * 1.8 + ann * 1.4 + sca * 3 + gru * 2.6 + crouch * 2;
  const hRot = Math.sin(p * Math.PI * 2) * 0.025 * m - S.curious * 0.14 + S.sleepy * 0.2 - pitch * 0.5
    - sur * 0.05 + ann * 0.05 + gru * 0.1 + sca * 0.04 * Math.sin(t * 60) - love * 0.1 + Math.sin(t * 3) * 0.04 * love + held * 0.18;
  ctx.save();
  ctx.translate(132, 80 + hDy);
  ctx.rotate(hRot);
  ctx.translate(-132, -80);

  const wig = S.earWig * Math.sin(t * 20) * 0.06;
  const earBack = Math.max(sca, ann * 0.75, gru * 0.55);
  for (const [ear, sgn] of [[PARTS.earL, -1], [PARTS.earR, 1]]) {
    const er = sgn * (S.sleepy * 0.3 + wig + earBack * 0.62) + (sgn > 0 ? -S.curious * 0.14 : S.curious * 0.04)
      - sgn * sur * 0.1 + (ann > 0.3 ? sgn * Math.sin(t * 14) * 0.04 * ann : 0);
    ctx.save();
    ctx.translate(ear.base[0], ear.base[1]);
    ctx.rotate(er);
    ctx.scale(1, 1 + sur * 0.08 - earBack * 0.12);
    ctx.translate(-ear.base[0], -ear.base[1]);
    renderSoft(ctx, ear.poly, ear.info, { rimW: 4 });
    pathOf(ctx, ear.inner);
    const eg = ctx.createLinearGradient(0, 22, 0, 42);
    eg.addColorStop(0, "#f2a3c0");
    eg.addColorStop(1, "#8d3d62");
    ctx.fillStyle = eg;
    ctx.fill();
    ctx.restore();
  }

  renderSoft(ctx, PARTS.head.poly, PARTS.head.info, { hl: [HX - 4, HY - 10, 30, 0.16], rimW: 6 });

  const open = S.lid * (1 - S.sleepy * 0.8);
  drawEye(ctx, HX - 13, HY + 4, S, open, -1);
  drawEye(ctx, HX + 13, HY + 4, S, open, 1);

  // blush, nose, mouth, whiskers
  ctx.fillStyle = `rgba(255,120,170,${clamp(0.28 + S.happy * 0.3 + love * 0.4 + gru * 0.15, 0, 0.9)})`;
  const cheek = 1 + gru * 0.35;
  for (const bx of [HX - 21, HX + 21]) {
    ctx.beginPath();
    ctx.ellipse(bx, HY + 15, 5.2 * cheek, 3.2 * cheek, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = "#ff9fba";
  ctx.beginPath();
  ctx.moveTo(HX - 3.2, HY + 12.5); ctx.lineTo(HX + 3.2, HY + 12.5); ctx.lineTo(HX, HY + 16); ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = "rgba(255,190,210,0.85)";
  ctx.lineWidth = 1;
  ctx.lineCap = "round";
  ctx.beginPath();
  if (sur > 0.5) {
    ctx.fillStyle = "#c63f6d";
    ctx.beginPath();
    ctx.ellipse(HX, HY + 20.5, 2.6, 3.4, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  } else if (sca > 0.5) {
    ctx.moveTo(HX - 5.5, HY + 20);
    for (let i = 1; i <= 6; i++) ctx.lineTo(HX - 5.5 + i * 1.83, HY + 20 + (i % 2 ? -1.8 : 0.4));
    ctx.stroke();
  } else if (ann > 0.5) {
    ctx.moveTo(HX, HY + 16); ctx.lineTo(HX, HY + 18);
    ctx.moveTo(HX - 5, HY + 19.6); ctx.lineTo(HX + 5, HY + 19.6);
    ctx.stroke();
  } else if (gru > 0.5) {
    ctx.moveTo(HX, HY + 16); ctx.lineTo(HX, HY + 18);
    ctx.moveTo(HX - 5.5, HY + 21.6); ctx.quadraticCurveTo(HX, HY + 16.8, HX + 5.5, HY + 21.6);
    ctx.stroke();
  } else if (love > 0.5) {
    ctx.moveTo(HX - 5, HY + 18); ctx.quadraticCurveTo(HX - 2.5, HY + 22, HX, HY + 18.4);
    ctx.moveTo(HX, HY + 18.4); ctx.quadraticCurveTo(HX + 2.5, HY + 22, HX + 5, HY + 18);
    ctx.stroke();
  } else if (S.happy > 0.5) {
    ctx.moveTo(HX - 5, HY + 18); ctx.quadraticCurveTo(HX, HY + 26, HX + 5, HY + 18);
    ctx.stroke();
    ctx.fillStyle = "#d94b7a";
    ctx.beginPath();
    ctx.moveTo(HX - 4.4, HY + 18.4); ctx.quadraticCurveTo(HX, HY + 25, HX + 4.4, HY + 18.4); ctx.closePath();
    ctx.fill();
  } else {
    ctx.moveTo(HX, HY + 16); ctx.lineTo(HX, HY + 18);
    ctx.moveTo(HX, HY + 18); ctx.quadraticCurveTo(HX - 2.5, HY + 20.5, HX - 5, HY + 18.4);
    ctx.moveTo(HX, HY + 18); ctx.quadraticCurveTo(HX + 2.5, HY + 20.5, HX + 5, HY + 18.4);
    ctx.stroke();
  }
  ctx.strokeStyle = "rgba(235,225,250,0.4)";
  ctx.lineWidth = 0.6;
  ctx.beginPath();
  const ws = Math.sin(t * 1.3) * 0.6 + sca * Math.sin(t * 60) * 0.8 + ann * -2 - sur * 2;
  for (const [x0, dir] of [[HX - 24, -1], [HX + 24, 1]]) {
    for (let i = -1; i <= 1; i++) {
      ctx.moveTo(x0, HY + 15 + i * 2);
      ctx.quadraticCurveTo(x0 + dir * 6, HY + 14 + i * 3.5 + ws, x0 + dir * 13, HY + 15 + i * 5 + 1 + ws);
    }
  }
  ctx.stroke();

  // scarf band under the chin
  {
    const rp = Math.sin(t * 3 + p * 3) * 0.7 * (0.3 + m);
    const poly = tube([[HX - 30, HY + 22 + rp], [HX - 14, HY + 29 - rp], [HX + 8, HY + 28 + rp], [HX + 26, HY + 21 - rp]], [5.2, 6, 6, 5], 5);
    scarfFill(ctx, poly, polyInfo(poly));
    ctx.strokeStyle = "rgba(255,230,245,0.55)";
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    for (const x of [HX - 18, HX - 4, HX + 10]) {
      ctx.moveTo(x, HY + 24.5); ctx.lineTo(x + 1.5, HY + 33.5);
    }
    ctx.stroke();
  }
  marks(ctx, S);
  ctx.restore();
  ctx.restore();
}
