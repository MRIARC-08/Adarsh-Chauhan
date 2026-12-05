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

function drawLeg(ctx, hip, phase, restX, bend, far, M, bobY, hind) {
  const [dx, lift] = footPath(phase, M.duty, M.SL, M.H);
  const ankle = [hip[0] + restX + dx, GROUND - 4.4 - lift - bobY + LIFT];
  const sol = ik(hip, ankle, 12.5, 13.5, bend);
  const droop = M.H ? clamp(lift / M.H, 0, 1) : 0;
  const ang = 0.02 + droop * 0.7;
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

function drawEye(ctx, cx, cy, S, open, hap) {
  ctx.save();
  ctx.translate(cx, cy);
  const sc = 1 + S.curious * 0.1;
  if (hap) {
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
  ctx.scale(sc, sc);
  const rx = 7.2, ry = 8.8;
  const lx = S.look[0] * 2, ly = S.look[1] * 1.6;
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
  const pr = 3 + S.curious * 1.3 + S.happy * 0.5;
  ctx.fillStyle = "#0b0507";
  ctx.beginPath();
  ctx.ellipse(lx, ly, pr, pr * 1.15, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "rgba(255,255,255,0.97)";
  ctx.beginPath();
  ctx.arc(lx - 2.4, ly - 2.9, 2.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "rgba(255,255,255,0.7)";
  ctx.beginPath();
  ctx.arc(lx + 2.3, ly + 2.4, 1, 0, Math.PI * 2);
  ctx.fill();
  const cover = (1 - open) * (ry * 2 + 1);
  if (cover > 0.2) {
    ctx.fillStyle = "#17161d";
    ctx.fillRect(-10, -ry - 1, 20, cover);
    ctx.fillStyle = "rgba(0,0,0,0.7)";
    ctx.fillRect(-10, -ry - 1 + cover - 0.8, 20, 0.9);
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

export function drawCat(ctx, S) {
  const p = S.phase, t = S.t, m = S.move, r = S.run;
  const walkO = { LH: 0, LF: 0.25, RH: 0.5, RF: 0.75 };
  const runO = { LH: 0, LF: 0.12, RH: 0.5, RF: 0.62 };
  const off = (k) => p + lerp(walkO[k], runO[k], r);
  const M = { SL: lerp(20, 30, r) * m, H: lerp(6, 11, r) * m, duty: lerp(0.62, 0.4, r) };

  const bobY = lerp(Math.sin(p * Math.PI * 4 + 0.6) * 1.7, -Math.abs(Math.sin(p * Math.PI * 2 + 0.5)) * 6, r) * m;
  const pitch = lerp(Math.sin(p * Math.PI * 2) * 0.015, Math.sin(p * Math.PI * 2 + 1.2) * 0.06, r) * m;
  const breathe = 1 + Math.sin(t * 2.1) * 0.014 * (1 - m);

  // ground shadow shrinks when the body lifts
  ctx.save();
  ctx.translate(100, GROUND + 1.5);
  ctx.scale(60 * (1 + bobY * 0.03), 5.5 * (1 + bobY * 0.04));
  const sg = ctx.createRadialGradient(0, 0, 0, 0, 0, 1);
  sg.addColorStop(0, `rgba(210,190,240,${0.32 + bobY * 0.02})`);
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
  ctx.translate(0, bobY - LIFT);
  ctx.translate(96, 90);
  ctx.rotate(pitch);
  ctx.translate(-96, -90);

  drawLeg(ctx, [75, 101], off("RH"), 2, -1, true, M, bobY, true);
  drawLeg(ctx, [133, 101], off("RF"), 2, 1, true, M, bobY, false);

  // fluffy tail with a lagging wave
  const wave = lerp(0.2, 0.1, r) + (1 - m) * 0.04;
  const w = lerp(2.4, 6, r);
  const joints = [[54, 86]];
  const tr = [7];
  let ang = lerp(-2.25, -2.5, r) + S.sleepy * 0.5;
  const tw = [7, 9.6, 11.2, 11.4, 10.2, 8, 4.6];
  for (let i = 0; i < 6; i++) {
    ang += lerp(0.2, 0.08, r) + Math.sin(t * w - i * 0.8 + (m ? p * 0.5 : 0)) * wave;
    const q = joints[i];
    joints.push([q[0] + Math.cos(ang) * lerp(11, 8.2, r), q[1] + Math.sin(ang) * lerp(11, 8.2, r)]);
    tr.push(tw[i + 1]);
  }
  {
    const poly = tube(joints, tr, 4);
    renderSoft(ctx, poly, polyInfo(poly), { rimW: 5, hl: [joints[3][0], joints[3][1] - 4, 14, 0.1] });
  }

  renderSoft(ctx, PARTS.body.poly, PARTS.body.info, { hl: [100, 74, 46, 0.14], rimW: 6 });

  drawLeg(ctx, [67, 102], off("LH"), 3, -1, false, M, bobY, true);
  drawLeg(ctx, [125, 102], off("LF"), 3, 1, false, M, bobY, false);

  // scarf ends: cloth ribbons. A wave travels from the neck to the tip, growing along the length;
  // the tip lags behind the stride and streams back when running.
  {
    const ribbon = (sx, sy, segs, seg, widthA, phOff, back) => {
      const sj = [[sx, sy]];
      const sr = [widthA];
      let a = lerp(1.75, 2.75, r) + back;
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

  const hDy = lerp(Math.sin(p * Math.PI * 4 + 1.3) * 1, -bobY * 0.5, r) * m + S.sleepy * 4;
  const hRot = Math.sin(p * Math.PI * 2) * 0.025 * m - S.curious * 0.14 + S.sleepy * 0.2 - pitch * 0.5;
  ctx.save();
  ctx.translate(132, 80 + hDy);
  ctx.rotate(hRot);
  ctx.translate(-132, -80);

  const wig = S.earWig * Math.sin(t * 20) * 0.06;
  for (const [ear, sgn] of [[PARTS.earL, -1], [PARTS.earR, 1]]) {
    const er = sgn * (S.sleepy * 0.3 + wig) + (sgn > 0 ? -S.curious * 0.14 : S.curious * 0.04);
    ctx.save();
    ctx.translate(ear.base[0], ear.base[1]);
    ctx.rotate(er);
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
  const hap = S.happy > 0.5;
  drawEye(ctx, HX - 13, HY + 4, S, open, hap);
  drawEye(ctx, HX + 13, HY + 4, S, open, hap);

  // blush, nose, mouth, whiskers
  ctx.fillStyle = `rgba(255,120,170,${0.28 + S.happy * 0.3})`;
  for (const bx of [HX - 21, HX + 21]) {
    ctx.beginPath();
    ctx.ellipse(bx, HY + 15, 5.2, 3.2, 0, 0, Math.PI * 2);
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
  if (S.happy > 0.5) {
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
  const ws = Math.sin(t * 1.3) * 0.6;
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
  ctx.restore();
  ctx.restore();
}
