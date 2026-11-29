// scenes/sets/threeB.js — apartment 3B: a life lived in the dark. Near-black by choice, never unreadable.
import { E, V, mood, S, mix, alpha, fillRect, linGrad, rr, circle, seg, glow, noise, text, FONTS } from '/kit/engine/core.js';
import { haze, beam, motes } from '/kit/engine/fx2d.js';

// The room, seen in slow reveal: shelf, hammock, table, unlit candles, the dark window.
export function drawRoom(g, t = 0, { reveal = 1, doorGlow = true } = {}) {
  const M = mood('night');
  const gy = V(858, 1460);
  // walls & floor — almost black, separated by rim lines only
  fillRect(g, -E.W * 0.2, -E.H * 0.2, E.W * 1.4, E.H * 0.85, mix(M.wall, S().ink, 0.42));
  fillRect(g, -E.W * 0.2, gy, E.W * 1.4, E.H, linGrad(g, 0, gy, 0, gy + 240, [mix(M.floor, S().ink, 0.34), mix(S().ink, M.floor, 0.12)]));

  // the dark window (its glass carries fog-glow from the street)
  const wx = E.W * 0.20, wy = V(260, 500), ww = V(300, 260), wh = V(360, 420);
  rr(g, wx, wy, ww, wh, 4);
  g.fillStyle = mix(S().ink, M.sky[0], 0.26);
  g.fill();
  rr(g, wx, wy, ww, wh, 4);
  g.strokeStyle = alpha(M.rim, 0.55);
  g.lineWidth = 3;
  g.stroke();
  seg(g, [[wx + ww / 2, wy], [wx + ww / 2, wy + wh]], 2.5, alpha(M.rim, 0.28));
  seg(g, [[wx, wy + wh / 2], [wx + ww, wy + wh / 2]], 2.5, alpha(M.rim, 0.28));
  glow(g, wx + ww / 2, wy + wh / 2, 260, M.fog, 0.22);
  // window light wash on wall & floor — the room's single source (Clarity Law)
  const wl = g.createRadialGradient(wx + ww / 2, wy + wh * 0.7, 20, wx + ww / 2, wy + wh * 0.7, V(560, 640));
  wl.addColorStop(0, alpha(M.practical, 0.34)); wl.addColorStop(1, alpha(M.practical, 0));
  g.fillStyle = wl; g.fillRect(wx - V(500, 560), wy - V(200, 240), ww + V(1000, 1120), wh + V(700, 860));
  const wp = g.createRadialGradient(wx + ww / 2, gy - 20, 20, wx + ww / 2, gy - 20, V(520, 600));
  wp.addColorStop(0, alpha(M.practical, 0.30)); wp.addColorStop(1, alpha(M.practical, 0));
  g.fillStyle = wp; g.fillRect(wx - V(480, 540), gy - V(300, 340), ww + V(960, 1080), V(560, 640));
  // rain trails on the glass
  for (let i = 0; i < 6; i++) {
    const bx = wx + 26 + i * (ww - 52) / 5;
    seg(g, [[bx, wy + 18 + (i % 2) * 30], [bx - 6, wy + 70 + (i % 3) * 60]], 1.8, alpha(M.rim, 0.16));
  }

  // shelf with Braille books & radio
  const sx = E.W * 0.52, sy = gy - V(300, 430);
  rr(g, sx, sy, V(360, 300), 16, 4);
  g.fillStyle = mix(M.wall, S().ink, 0.35);
  g.fill();
  for (let i = 0; i < 5; i++) {
    const bx = sx + 18 + i * V(56, 46), bh = V(64, 86) - (i % 2) * 12;
    rr(g, bx, sy - bh, V(38, 30), bh, 3);
    g.fillStyle = mix(M.wall, S().ink, 0.2 + 0.1 * (i % 3));
    g.fill();
    // Braille dots
    for (let d = 0; d < 3; d++) circle(g, bx + 10 + (d % 2) * 12, sy - bh + 16 + d * 14, 2.4, alpha(M.rim, 0.75));
  }
  // radio
  rr(g, sx + V(320, 260), sy - 52, V(64, 52), 52, 6);
  g.fillStyle = mix(M.wall, S().ink, 0.3);
  g.fill();
  circle(g, sx + V(340, 276), sy - 26, 7, alpha(M.practical, 0.35));

  // hammock arc + folded blanket
  g.strokeStyle = alpha(M.rim, 0.30);
  g.lineWidth = 5;
  g.beginPath();
  g.moveTo(E.W * 0.68, gy - V(330, 470));
  g.quadraticCurveTo(E.W * 0.84, gy - V(190, 300), E.W * 0.99, gy - V(320, 460));
  g.stroke();
  rr(g, E.W * 0.80, gy - 34, V(120, 96), 30, 8);
  g.fillStyle = mix(M.wall, S().ink, 0.30);
  g.fill();

  // low table + kettle + the unlit candle
  const tx = E.W * 0.34, ty = gy - V(96, 150);
  rr(g, tx, ty, V(210, 170), 14, 5);
  g.fillStyle = mix(M.wall, S().ink, 0.35);
  g.fill();
  seg(g, [[tx + 22, ty + 14], [tx + 16, ty + V(96, 150)]], 6, mix(M.wall, S().ink, 0.45));
  seg(g, [[tx + V(188, 148), ty + 14], [tx + V(194, 154), ty + V(96, 150)]], 6, mix(M.wall, S().ink, 0.45));
  // kettle
  rr(g, tx + 30, ty - 52, 56, 52, 12);
  g.fillStyle = mix(M.wall, S().ink, 0.25);
  g.fill();
  seg(g, [[tx + 86, ty - 42], [tx + 112, ty - 52]], 5, mix(M.wall, S().ink, 0.25));
  // unlit candle
  rr(g, tx + V(150, 118), ty - 44, 14, 44, 4);
  g.fillStyle = mix(COATS_CANDLE(), S().ink, 0.28);
  g.fill();
  seg(g, [[tx + V(157, 125), ty - 46], [tx + V(157, 125), ty - 58]], 2.5, alpha(S().ink, 0.8));

  // doorway stripe light (blind-slash motif) when the door stands open
  if (doorGlow) {
    beam(g, -60, gy - V(430, 640), 0.62, 0.18, V(760, 1040), M.practical, 0.3 * reveal);
    for (let i = 0; i < 4; i++) {
      const yy = gy - V(360, 540) + i * V(58, 78);
      seg(g, [[-40, yy], [V(300, 240), yy + V(120, 170)]], 3.2, alpha(M.practical, 0.10 * reveal));
    }
  }
  motes(g, t, { n: 16, color: M.rim, speed: 6, a: 0.2 });
  glow(g, E.W * 0.5, V(560, 950), V(620, 700), M.practical, 0.16);
  glow(g, wx + ww / 2, gy - V(80, 120), V(420, 480), M.practical, 0.14);
}

function COATS_CANDLE() { return mood('night').key; }

// ECU helper: the unlit candle on the table (ordeal beat).
export function drawCandleCU(g, t = 0) {
  const M = mood('night');
  fillRect(g, -E.W, -E.H, E.W * 3, E.H * 3, mix(S().ink, M.wall, 0.3));
  const cx = E.W * 0.5, cy = V(620, 1020);
  rr(g, cx - 26, cy - 190, 52, 190, 10);
  g.fillStyle = mix(M.key, S().ink, 0.18);
  g.fill();
  seg(g, [[cx, cy - 196], [cx, cy - 224]], 4, alpha(S().ink, 0.9));
  // faintest rim so the phone-screen test passes
  g.strokeStyle = alpha(M.rim, 0.4);
  g.lineWidth = 3;
  g.beginPath();
  g.moveTo(cx + 26, cy - 180);
  g.lineTo(cx + 26, cy - 8);
  g.stroke();
  glow(g, cx, cy - 210, 320, M.practical, 0.3 + 0.04 * noise(t * 0.8, 2));
  const ch = g.createRadialGradient(cx, cy - 120, 30, cx, cy - 120, V(560, 620));
  ch.addColorStop(0, alpha(M.practical, 0.3)); ch.addColorStop(1, alpha(M.practical, 0));
  g.fillStyle = ch; g.fillRect(-E.W, -E.H, E.W * 3, E.H * 3);
}
