// scenes/sets/street.js — rainy night street + window-grid façade (the film's bookend image).
import { E, V, mood, S, mix, alpha, fillRect, linGrad, rr, circle, seg, glow, noise, clamp } from '/kit/engine/core.js';
import { rain, haze, beam, motes, lensStreak } from '/kit/engine/fx2d.js';

// One lit window of the façade: warm practical interior, occasional "life" flicker.
function windowCell(g, x, y, w, h, seed, t, lit = true) {
  const M = mood('night');
  if (!lit) {
    // 3B — the dark window: glass catches only the faintest sky reflection.
    rr(g, x, y, w, h, 3);
    g.fillStyle = mix(S().ink, M.sky[0], 0.35);
    g.fill();
    rr(g, x, y, w, h, 3);
    g.strokeStyle = alpha(M.rim, 0.30);
    g.lineWidth = 2;
    g.stroke();
    return;
  }
  const flick = 0.72 + 0.22 * Math.abs(noise(t * 0.6 + seed * 7.3, seed));
  rr(g, x, y, w, h, 3);
  g.fillStyle = alpha(M.practical, 0.16 * flick);
  g.fill();
  rr(g, x, y, w, h, 3);
  g.fillStyle = linGrad(g, x, y, x, y + h, [alpha(M.practical, 0.55 * flick), alpha(M.practical, 0.10 * flick)]);
  g.fill();
  // curtain / inhabitant silhouettes — tiny lives inside
  const c = seed % 3;
  g.fillStyle = alpha(S().ink, 0.55);
  if (c === 0) g.fillRect(x + w * 0.12, y + h * 0.42, w * 0.3, h * 0.58);
  else if (c === 1) { g.beginPath(); g.arc(x + w * 0.62, y + h * 0.55, h * 0.2, 0, Math.PI * 2); g.fill(); }
  else g.fillRect(x + w * 0.55, y + h * 0.1, w * 0.32, h * 0.24);
  g.strokeStyle = alpha(S().ink, 0.7);
  g.lineWidth = 2;
  g.strokeRect(x, y, w, h);
}

// The façade wall: a grid of windows, exactly one of them dark (3B).
export function drawFacade(g, t = 0, { dark = [2, 1], cols = 6, rows = 3, y0 = null } = {}) {
  const M = mood('night');
  const wy0 = y0 ?? V(120, 320);
  const gw = E.W / cols, gh = V(215, 300);
  fillRect(g, -E.W * 0.2, wy0 - 60, E.W * 1.4, E.H, mix(M.wall, S().ink, 0.55));
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const isDark = dark[0] === c && dark[1] === r;
      const wx = c * gw + gw * 0.22, wy = wy0 + r * gh;
      windowCell(g, wx, wy, gw * 0.56, gh * 0.52, r * 11 + c * 3 + 1, t, !isDark);
    }
  }
  // cornice + stoop lines
  seg(g, [[-200, wy0 - 26], [E.W + 200, wy0 - 26]], 6, alpha(M.rim, 0.16));
  seg(g, [[-200, wy0 + rows * gh - 40], [E.W + 200, wy0 + rows * gh - 40]], 5, alpha(M.rim, 0.12));
}

export function drawStreetSky(g, t = 0) {
  const M = mood('night');
  fillRect(g, -E.W * 0.2, -E.H * 0.2, E.W * 1.4, E.H * 0.8, linGrad(g, 0, -100, 0, V(560, 900), [M.sky[0], M.sky[1], M.sky[2]]));
  haze(g, V(360, 620), V(640, 1080), M.fog, 0.16);
  rain(g, t, { n: 120, angle: 0.16, len: 40, speed: 1350, color: M.rim, a: 0.17, seed: 5 });
}

export function drawStreetGround(g, t = 0, gy = null) {
  const M = mood('night');
  const y = gy ?? V(858, 1460);
  fillRect(g, -E.W * 0.2, y, E.W * 1.4, E.H, linGrad(g, 0, y, 0, y + 220, [mix(M.floor, S().ink, 0.45), S().ink]));
  // wet reflection streaks under the windows
  for (let i = 0; i < 7; i++) {
    const x = ((i * 271) % (E.W + 300)) - 150;
    const w = 26 + (i % 3) * 18;
    fillRect(g, x, y, w, V(150, 230), linGrad(g, x, y, x, y + 160, [alpha(M.practical, 0.14), alpha(M.practical, 0)]));
  }
  seg(g, [[-200, y], [E.W + 200, y]], 3, alpha(M.rim, 0.22));
  motes(g, t, { n: 14, color: M.rim, speed: 8, area: [0, y - 120, E.W, y], a: 0.2 });
}

// The streetlamp — the single hard key of the street (one light vector: [0.8, -0.5]).
export function drawLamp(g, t = 0, x = null, y = null) {
  const M = mood('night');
  const lx = x ?? E.W * 0.78, ly = y ?? V(858, 1460);
  seg(g, [[lx, ly], [lx, ly - V(330, 470)]], 9, mix(S().ink, M.wall, 0.2));
  seg(g, [[lx, ly - V(330, 470)], [lx - 70, ly - V(330, 470)]], 8, mix(S().ink, M.wall, 0.2));
  const hx = lx - 82, hy = ly - V(330, 470) + 8;
  const flick = 0.9 + 0.1 * noise(t * 1.7, 4);
  beam(g, hx, hy + 8, Math.PI / 2, 0.5, V(320, 470), M.practical, 0.10 * flick);
  glow(g, hx, hy, 110, M.practical, 0.5 * flick);
  circle(g, hx, hy, 13, alpha('#fff6dd', 0.9 * flick));
  lensStreak(g, hx, hy, { w: 300, h: 7, color: M.practical, a: 0.4 * flick });
}

// THE ONE RED — the umbrella. The only saturated object in the film.
export function drawRedUmbrella(g, x, y, s = 1, t = 0, { closed = false, tilt = 0 } = {}) {
  const RED = S().ui.accent;
  const dark = S().ink;
  g.save();
  g.translate(x, y);
  g.rotate(tilt);
  if (!closed) {
    // canopy — soft scallops
    g.fillStyle = RED;
    g.beginPath();
    g.moveTo(-64 * s, 0);
    for (let i = 0; i <= 6; i++) {
      const px = (-64 + i * 21.3) * s;
      const py = (i % 2 ? -34 : -46) * s;
      g.quadraticCurveTo(px - 10 * s, py - 16 * s, px, py);
    }
    g.lineTo(64 * s, 0);
    g.closePath();
    g.fill();
    seg(g, [[0, -40 * s], [0, 30 * s]], 4 * s, mix(RED, dark, 0.5));
    seg(g, [[0, 30 * s], [10 * s, 34 * s]], 3.5 * s, mix(RED, dark, 0.5));
  } else {
    rr(g, -7 * s, -46 * s, 14 * s, 92 * s, 7 * s);
    g.fillStyle = RED;
    g.fill();
    seg(g, [[0, 30 * s], [9 * s, 34 * s]], 3.5 * s, mix(RED, dark, 0.5));
  }
  g.restore();
}
