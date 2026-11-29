// scenes/sets/halHome.js — Hal's post: his own lit window across the street, wall clock, glass.
import { E, V, mood, S, mix, alpha, fillRect, linGrad, rr, seg, circle, glow, noise, text, FONTS } from '/kit/engine/core.js';
import { rain, haze } from '/kit/engine/fx2d.js';

// Interior, looking out his window at the façade (window-frame vignette = POV motif).
export function drawHalWindow(g, t = 0, { cityT = 0 } = {}) {
  const M = mood('night');
  // interior wall around the glass
  fillRect(g, -E.W * 0.2, -E.H * 0.2, E.W * 1.4, E.H * 1.4, mix(M.wall, S().ink, 0.46));
  const wx = E.W * 0.14, wy = V(170, 320), ww = E.W * 0.72, wh = V(600, 980);
  // glass: the street beyond, small and cold
  g.save();
  rr(g, wx, wy, ww, wh, 8);
  g.clip();
  fillRect(g, wx, wy, ww, wh, mix(M.sky[0], S().ink, 0.1));
  // tiny lit façade + the dark one
  for (let r = 0; r < 2; r++) {
    for (let c = 0; c < 5; c++) {
      const gx = wx + 70 + c * (ww - 140) / 4, gy2 = wy + wh * 0.28 + r * V(120, 160);
      const lit = !(c === 3 && r === 1);
      rr(g, gx, gy2, V(56, 44), V(66, 78), 3);
      g.fillStyle = lit ? alpha(M.practical, 0.5 + 0.25 * Math.abs(noise(t * 0.7 + c * 3, c + r))) : mix(S().ink, M.sky[0], 0.2);
      g.fill();
      g.strokeStyle = alpha(S().ink, 0.6);
      g.lineWidth = 2;
      g.stroke();
    }
  }
  // streetlamp halo + rain on the glass
  glow(g, wx + ww * 0.8, wy + wh * 0.72, 320, M.practical, 0.65);
  rain(g, cityT, { n: 60, angle: 0.12, len: 26, speed: 700, x0: wx, x1: wx + ww, y0: wy, y1: wy + wh, color: M.rim, a: 0.22, seed: 9 });
  g.restore();
  // mullions + sill
  seg(g, [[wx + ww / 2, wy], [wx + ww / 2, wy + wh]], 10, mix(M.wall, S().ink, 0.5));
  seg(g, [[wx, wy + wh * 0.52], [wx + ww, wy + wh * 0.52]], 8, mix(M.wall, S().ink, 0.5));
  rr(g, wx - 18, wy - 18, ww + 36, wh + 36, 10);
  g.strokeStyle = alpha(M.rim, 0.22);
  g.lineWidth = 4;
  g.stroke();
  seg(g, [[wx - 30, wy + wh + 22], [wx + ww + 30, wy + wh + 22]], 12, mix(M.wall, S().ink, 0.42));
}

// Wall clock insert — 2:14, the hour of the umbrella.
export function drawClock(g, t = 0, hourAngle = null) {
  const M = mood('night');
  fillRect(g, -E.W, -E.H, E.W * 3, E.H * 3, mix(S().ink, M.wall, 0.3));
  const cx = E.W * 0.5, cy = V(520, 880), r = V(190, 240);
  circle(g, cx, cy, r + 16, mix(M.wall, S().ink, 0.4));
  circle(g, cx, cy, r, mix(M.wall, S().ink, 0.02));
  g.strokeStyle = alpha(M.rim, 0.5);
  g.lineWidth = 5;
  g.beginPath();
  g.arc(cx, cy, r, 0, Math.PI * 2);
  g.stroke();
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    seg(g, [[cx + Math.cos(a) * (r - 18), cy + Math.sin(a) * (r - 18)], [cx + Math.cos(a) * (r - 34), cy + Math.sin(a) * (r - 34)]], 4, alpha(M.rim, 0.5));
  }
  // hands at 2:14 (or animated toward it)
  const ha = hourAngle ?? (Math.PI / 6) * 2 + Math.PI / 2;
  const ma = (14 / 60) * Math.PI * 2 + Math.PI / 2;
  seg(g, [[cx, cy], [cx + Math.cos(ha) * (r * 0.5), cy + Math.sin(ha) * (r * 0.5)]], 9, alpha(M.rim, 0.85));
  seg(g, [[cx, cy], [cx + Math.cos(ma) * (r * 0.74), cy + Math.sin(ma) * (r * 0.74)]], 6, alpha(M.rim, 0.85));
  circle(g, cx, cy, 10, M.practical);
  glow(g, cx, cy, r * 1.8, M.practical, 0.3);
  const cg = g.createRadialGradient(cx, cy, r * 0.6, cx, cy, r * 3.1);
  cg.addColorStop(0, alpha(M.practical, 0.26)); cg.addColorStop(1, alpha(M.practical, 0));
  g.fillStyle = cg; g.fillRect(-E.W, -E.H, E.W * 3, E.H * 3);
}

// The hallway light switch — the film's closing gesture.
export function drawSwitchWall(g, t = 0, { flipped = 0 } = {}) {
  const M = mood('night');
  fillRect(g, -E.W, -E.H, E.W * 3, E.H * 3, mix(M.wall, S().ink, 0.42));
  // stripe light from the stair window grazes the wall
  for (let i = 0; i < 3; i++) {
    seg(g, [[-E.W * 0.1, V(300, 520) + i * V(150, 200)], [E.W * 1.1, V(160, 300) + i * V(150, 200)]], 30, alpha(M.practical, 0.11));
  }
  const px = E.W * 0.52, py = V(520, 900);
  rr(g, px - V(70, 56), py - V(96, 78), V(140, 112), V(192, 156), 12);
  g.fillStyle = mix(M.wall, S().ink, 0.18);
  g.fill();
  rr(g, px - V(70, 56), py - V(96, 78), V(140, 112), V(192, 156), 12);
  g.strokeStyle = alpha(M.rim, 0.55);
  g.lineWidth = 3;
  g.stroke();
  // the toggle
  rr(g, px - V(30, 24), py - V(52, 42) + flipped * V(64, 52), V(60, 48), V(72, 58), 8);
  g.fillStyle = alpha(M.key, 0.5 + 0.3 * flipped);
  g.fill();
  const sw = g.createRadialGradient(px, py, 30, px, py, V(520, 600));
  sw.addColorStop(0, alpha(M.practical, 0.26 + 0.14 * flipped)); sw.addColorStop(1, alpha(M.practical, 0));
  g.fillStyle = sw; g.fillRect(-E.W, -E.H, E.W * 3, E.H * 3);
  if (flipped > 0.5) glow(g, px, py, 220, M.practical, 0.3 * flipped);
}
