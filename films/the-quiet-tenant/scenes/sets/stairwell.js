// scenes/sets/stairwell.js — building stairwell & 3B's door: venetian stripe key (blind-slash motif).
import { E, V, mood, S, mix, alpha, fillRect, linGrad, rr, seg, circle, glow, text, FONTS } from '/kit/engine/core.js';
import { beam, haze, motes } from '/kit/engine/fx2d.js';

// t: local time; doorOpen 0..1 cracks 3B's door into a seam of darkness.
export function drawStairwell(g, t = 0, { doorOpen = 0, doorLabel = true } = {}) {
  const M = mood('night');
  const gy = V(858, 1460);
  fillRect(g, -E.W * 0.2, -E.H * 0.2, E.W * 1.4, E.H * 0.85, mix(M.wall, S().ink, 0.4));
  fillRect(g, -E.W * 0.2, gy, E.W * 1.4, E.H, linGrad(g, 0, gy, 0, gy + 220, [mix(M.floor, S().ink, 0.34), mix(S().ink, M.floor, 0.12)]));

  // high stair window -> venetian stripe light across the wall (one key: [1, -0.25])
  const winY = V(210, 380);
  rr(g, E.W * 0.62, winY, V(300, 240), V(190, 260), 6);
  g.fillStyle = alpha(M.practical, 0.6);
  g.fill();
  beam(g, E.W * 0.72, winY + V(95, 130), Math.PI * 0.78, 0.42, V(820, 1120), M.practical, 0.34);
  const ww2 = g.createRadialGradient(E.W * 0.72, winY + V(95, 130), 30, E.W * 0.72, winY + V(95, 130), V(620, 720));
  ww2.addColorStop(0, alpha(M.practical, 0.32)); ww2.addColorStop(1, alpha(M.practical, 0));
  g.fillStyle = ww2; g.fillRect(0, -E.H * 0.2, E.W * 1.4, E.H * 1.3);
  for (let i = 0; i < 5; i++) {
    const yy = V(360, 640) + i * V(72, 96);
    seg(g, [[E.W * 0.30, yy], [E.W * 1.05, yy - V(150, 210)]], 20, alpha(M.practical, 0.4));
  }

  // stairs
  for (let i = 0; i < 5; i++) {
    const sx = -60 + i * V(150, 120), sy = gy - i * V(46, 60);
    seg(g, [[sx, sy], [sx + V(160, 130), sy]], 7, alpha(M.rim, 0.14));
    seg(g, [[sx + V(160, 130), sy], [sx + V(160, 130), sy + V(46, 60)]], 5, alpha(M.rim, 0.10));
  }
  // banister
  seg(g, [[-40, gy - V(120, 170)], [E.W * 0.52, gy - V(330, 450)]], 8, mix(M.wall, S().ink, 0.3));

  // 3B's door — right wall
  const dx = E.W * 0.52, dy = gy - V(520, 720), dw = V(330, 280), dh = V(520, 720);
  rr(g, dx, dy, dw, dh, 5);
  g.fillStyle = mix(M.wall, S().ink, 0.42);
  g.fill();
  rr(g, dx, dy, dw, dh, 5);
  g.strokeStyle = alpha(M.rim, 0.42);
  g.lineWidth = 3;
  g.stroke();
  if (doorOpen > 0) {
    // the seam of darkness — the turn image
    fillRect(g, dx + dw * 0.72, dy + 10, dw * 0.26 * doorOpen, dh - 20, S().ink);
    glow(g, dx + dw * 0.7, dy + dh * 0.4, 140, M.practical, 0.10 * doorOpen);
  }
  circle(g, dx + dw * 0.82, dy + dh * 0.52, 9, alpha(M.practical, 0.5));
  if (doorLabel) {
    text(g, '3B', dx + dw * 0.5, dy + V(64, 90), { size: 42, font: FONTS.serif, weight: 700, color: alpha(M.rim, 0.75), spacing: 6 });
  }

  // umbrella stand by the door (empty hook — dread beat)
  const ux = dx - V(120, 100);
  rr(g, ux, gy - V(88, 120), V(64, 52), V(88, 120), 8);
  g.fillStyle = mix(M.wall, S().ink, 0.38);
  g.fill();
  seg(g, [[ux + V(32, 26), gy - V(88, 120)], [ux + V(32, 26), gy - V(120, 160)]], 4, alpha(M.rim, 0.3));

  motes(g, t, { n: 14, color: M.practical, speed: 5, a: 0.18 });
  glow(g, E.W * 0.72, V(520, 900), V(520, 600), M.practical, 0.18);
}

// Intercom panel insert — the unanswered bell.
export function drawIntercom(g, t = 0) {
  const M = mood('night');
  fillRect(g, -E.W, -E.H, E.W * 3, E.H * 3, mix(S().ink, M.wall, 0.32));
  const px = E.W * 0.5, py = V(560, 980);
  rr(g, px - V(120, 96), py - V(240, 320), V(240, 192), V(480, 640), 18);
  g.fillStyle = mix(M.wall, S().ink, 0.36);
  g.fill();
  rr(g, px - V(120, 96), py - V(240, 320), V(240, 192), V(480, 640), 18);
  g.strokeStyle = alpha(M.rim, 0.5);
  g.lineWidth = 3;
  g.stroke();
  for (let i = 0; i < 4; i++) {
    circle(g, px - V(46, 36) + (i % 2) * V(92, 72), py - V(150, 210) + Math.floor(i / 2) * V(120, 150), V(26, 20), alpha(M.rim, 0.16));
  }
  // the 3B button — his thumb's target
  circle(g, px, py + V(120, 160), V(34, 27), alpha(M.practical, 0.6));
  const ig = g.createRadialGradient(px, py + V(120, 160), 20, px, py + V(120, 160), V(420, 480));
  ig.addColorStop(0, alpha(M.practical, 0.28)); ig.addColorStop(1, alpha(M.practical, 0));
  g.fillStyle = ig; g.fillRect(-E.W, -E.H, E.W * 3, E.H * 3);
  circle(g, px, py + V(120, 160), V(34, 27), alpha(M.practical, 0.7));
  g.strokeStyle = alpha(M.practical, 0.8);
  g.lineWidth = 3;
  g.beginPath();
  g.arc(px, py + V(120, 160), V(34, 27), 0, Math.PI * 2);
  g.stroke();
}
