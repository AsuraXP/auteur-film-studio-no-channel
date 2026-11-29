// scenes/sets/mainStage.js — reusable location background, midground, and foreground layers.
import { E, mood, backdrop, fillRect, linGrad, mix } from '/kit/engine/core.js';
import { hills, skyStreaks, bokeh, motes } from '/kit/engine/fx2d.js';

export function drawStageBg(g, t = 0, moodName = 'dusk') {
  const M = mood(moodName);
  backdrop(g, M.sky);
  skyStreaks(g, { n: 6, y0: 90, y1: 520, color: M.key, a: 0.14, t });
  hills(g, E.H * 0.68, 120, mix(M.ambient, M.dark, 0.25), 4);
  bokeh(g, { n: 18, y0: E.H * 0.60, y1: E.H * 0.80, color: M.practical, a: 0.24, t });
  fillRect(g, -400, E.H * 0.78, E.W + 800, E.H * 0.4, linGrad(g, 0, E.H * 0.78, 0, E.H, [M.floor, M.dark]));
  motes(g, t, { n: 26, color: M.key, speed: 12 });
}
