// scenes/act1.js — The Quiet Tenant, Act 1 (s01–s13): the dark window.
import { E, V, registerShot, layer, mood, S, mix, alpha, key, ease, fillRect, rr, seg, circle, glow, noise, text, FONTS, talkAmount, clamp } from '/kit/engine/core.js';
import { breathe, posesAt, autoBlink, walkPose, handPos } from '/kit/engine/rig2d.js';
import { rain, haze, beam, motes } from '/kit/engine/fx2d.js';
import { titleCard } from '/kit/engine/ui2d.js';
import { drawHal, drawWren, halFace } from './cast.js';
import { drawFacade, drawStreetSky, drawStreetGround, drawLamp, drawRedUmbrella } from './sets/street.js';
import { drawStairwell, drawIntercom } from './sets/stairwell.js';

const GY = () => V(858, 1460);
const street = (g, t, cam, { dark, rainN = 120, lamp = true } = {}) => {
  layer(g, cam, 0.25, () => drawStreetSky(g, t));
  layer(g, cam, 0.55, () => drawFacade(g, t, dark ? { dark } : {}));
  layer(g, cam, 1.0, () => {
    drawStreetGround(g, t);
    if (lamp) drawLamp(g, t);
    rain(g, t, { n: rainN, angle: 0.16, len: 40, speed: 1350, color: mood('night').rim, a: 0.17, seed: 5 });
  });
};

// s01: wide rainy façade — motion first (cold open, no title yet)
registerShot('s01', {
  draw(g, t, _st, info) {
    const cam = { x: key(t, [[0, -12], [info.dur, 10]], ease.sine), y: 0, z: key(t, [[0, 1.0], [info.dur, 1.04]], ease.sine) };
    street(g, t, cam, { dark: [2, 1], rainN: 130 });
    layer(g, cam, 1.05, () => {
      const hx = key(t, [[0, -60], [info.dur, E.W * 0.16]], ease.sine);
      drawHal(g, {
        x: hx, y: GY(), s: V(1.35, 1.45), facing: 1,
        pose: breathe(walkPose(t * 2.2), t, 0.7),
        rim: { color: mood('night').practical, dir: [0.8, -0.5], w: 3.2 },
      });
    });
  },
});

// s02: medium pan — the window lives flicker; one cell stays black
registerShot('s02', {
  draw(g, t, _st, info) {
    const cam = { x: key(t, [[0, 26], [info.dur, -22]], ease.sine), y: 0, z: 1.32 };
    layer(g, cam, 0.5, () => drawFacade(g, t, { dark: [2, 1], cols: 6, rows: 3 }));
    layer(g, cam, 1.0, () => rain(g, t, { n: 90, angle: 0.16, len: 30, speed: 1100, color: mood('night').rim, a: 0.14, seed: 8 }));
  },
});

// s03: slow push to the dark window — the title lands on it
registerShot('s03', {
  draw(g, t, _st, info) {
    const cam = { x: key(t, [[0, 10], [info.dur, -6]], ease.sine), y: key(t, [[0, -8], [info.dur, 6]], ease.sine), z: key(t, [[0, 1.02], [info.dur, 1.08]], ease.sine) };
    street(g, t, cam, { dark: [2, 1], rainN: 110 });
    titleCard(g, t, { title: 'The Quiet Tenant', sub: '', y: V(215, 340), hold: Math.min(3.6, info.dur * 0.7) });
  },
});

// s04: insert — lantern & keys on his hip (night rounds) — prop sockets via handPos
registerShot('s04', {
  draw(g, t, _st, info) {
    const cam = { x: key(t, [[0, -10], [info.dur, 10]], ease.sine), y: 0, z: 1.02 };
    const M = mood('night');
    layer(g, cam, 0.4, () => {
      fillRect(g, -E.W, -E.H, E.W * 3, E.H * 3, mix(M.wall, S().ink, 0.44));
      const _w = g.createRadialGradient(E.W * 0.6, V(620, 1050), 24, E.W * 0.6, V(620, 1050), V(620, 700));
      _w.addColorStop(0, alpha(M.practical, 0.24)); _w.addColorStop(1, alpha(M.practical, 0));
      g.fillStyle = _w; g.fillRect(-E.W, -E.H, E.W * 3, E.H * 3);
      seg(g, [[-E.W * 0.1, V(360, 620)], [E.W * 1.1, V(220, 400)]], 34, alpha(M.practical, 0.05));
    });
    layer(g, cam, 1.0, () => {
      const fx0 = E.W * 0.72, fy0 = V(1360, 2320), fs = V(3.6, 3.9);
      const o = { x: fx0, y: fy0, s: fs, facing: -1, pose: breathe('idle', t) };
      drawHal(g, { ...o, rim: { color: M.practical, dir: [0.8, -0.5], w: 3.4 } });
      const [hx, hy] = handPos(o, 'B');
      // lantern hanging from the far hand — warm pool of light
      glow(g, hx, hy + 70, 260, M.practical, 0.5);
      rr(g, hx - 34, hy + 36, 68, 96, 16);
      g.fillStyle = mix(M.wall, S().ink, 0.3);
      g.fill();
      rr(g, hx - 22, hy + 52, 44, 56, 10);
      g.fillStyle = alpha(M.practical, 0.9);
      g.fill();
      seg(g, [[hx, hy + 36], [hx, hy + 8]], 7, alpha(M.rim, 0.5));
      // key ring at the near hip
      const [fx2, fy2] = handPos(o, 'F');
      circle(g, fx2, fy2 + 20, 26, alpha(M.rim, 0.55));
      for (let i = 0; i < 3; i++) seg(g, [[fx2 + 14, fy2 + 30 + i * 10], [fx2 + 52 + i * 16, fy2 + 62 + i * 18]], 6, alpha(M.rim, 0.5));
      motes(g, t, { n: 12, color: M.practical, speed: 6, a: 0.18 });
    });
  },
});

// s05: lobby — Hal pauses, looks up the shaft (stripe light motif)
registerShot('s05', {
  draw(g, t, _st, info) {
    const cam = { x: key(t, [[0, 10], [info.dur, -10]], ease.sine), y: 0, z: 1.05 };
    layer(g, cam, 0.5, () => drawStairwell(g, t, { doorOpen: 0, doorLabel: false }));
    layer(g, cam, 1.0, () => {
      drawHal(g, {
        x: E.W * 0.26, y: GY(), s: V(1.75, 1.85), facing: 1,
        pose: breathe(posesAt(t, [[0, 'stand'], [1.2, 'think', ease.out]]), t),
        expr: t > 1.2 ? 'thinking' : 'neutral',
        rim: { color: mood('night').practical, dir: [1, -0.25], w: 3.5 },
      });
    });
  },
});

// s06: low angle — he studies the one dark window above (c02)
registerShot('s06', {
  draw(g, t, _st, info) {
    const cam = { x: 0, y: key(t, [[0, 10], [info.dur, -14]], ease.sine), z: 1.04 };
    const M = mood('night');
    layer(g, cam, 0.3, () => fillRect(g, -E.W, -E.H, E.W * 3, E.H * 3, mix(M.sky[0], S().ink, 0.42)));
    layer(g, cam, 0.6, () => {
      const wx = E.W * 0.56, wy = V(120, 220);
      for (let i = 0; i < 3; i++) {
        const lit = i !== 1;
        rr(g, wx + (i - 1) * V(230, 180) - V(80, 62), wy, V(160, 124), V(190, 240), 4);
        g.fillStyle = lit ? alpha(M.practical, 0.4) : mix(S().ink, M.sky[0], 0.3);
        g.fill();
        g.strokeStyle = alpha(M.rim, 0.3);
        g.lineWidth = 2.5;
        g.stroke();
      }
    });
    layer(g, cam, 1.0, () => {
      drawHal(g, {
        x: E.W * 0.38, y: V(1180, 2020), s: V(2.1, 2.25), facing: 1,
        pose: breathe('stand', t), expr: 'thinking',
        rim: { color: M.practical, dir: [0.8, -0.5], w: 3.4 },
      });
      rain(g, t, { n: 70, angle: 0.16, len: 34, speed: 1200, color: M.rim, a: 0.12, seed: 12 });
    });
  },
});

// s07: insert — thumb hovering over the 3B button, then pressing
registerShot('s07', {
  draw(g, t, _st, info) {
    const cam = { x: key(t, [[0, -6], [info.dur, 5]], ease.sine), y: 0, z: 1.28 };
    const M = mood('night');
    layer(g, cam, 0.6, () => drawIntercom(g, t));
    layer(g, cam, 1.0, () => {
      // thumb descends onto the 3B button (button lives at panel center)
      const fy = key(t, [[0, V(1150, 1860)], [2.1, V(690, 1140), ease.out], [info.dur, V(682, 1130)]], ease.sine);
      rr(g, E.W * 0.44, fy, V(120, 96), V(190, 240), 44);
      g.fillStyle = mix(M.wall, S().ink, 0.25);
      g.fill();
      g.strokeStyle = alpha(M.rim, 0.5);
      g.lineWidth = 3.5;
      g.stroke();
    });
  },
});

// s08: wide — the watcher, watched: HIS lit window across the street (sonic motif 1)
registerShot('s08', {
  draw(g, t, _st, info) {
    const cam = { x: key(t, [[0, 12], [info.dur, -12]], ease.sine), y: 0, z: 1.0 };
    const M = mood('night');
    street(g, t, cam, { dark: [2, 1], rainN: 100 });
    layer(g, cam, 1.1, () => {
      const wx = E.W * 0.70, wy = V(540, 960), ww = V(230, 170), wh = V(280, 320);
      rr(g, wx, wy, ww, wh, 4);
      g.fillStyle = alpha(M.practical, 0.55);
      g.fill();
      glow(g, wx + ww / 2, wy + wh / 2, 190, M.practical, 0.32);
      drawHal(g, { x: wx + ww * 0.5, y: wy + wh * 0.94, s: 0.85, facing: 1, pose: breathe('stand', t), rim: { color: M.practical, dir: [0.8, -0.5], w: 2.6 } });
    });
  },
});

// s09: close — seven nights of tally marks
registerShot('s09', {
  draw(g, t, _st, info) {
    const cam = { x: key(t, [[0, -10], [info.dur, 8]], ease.sine), y: 0, z: 1.03 };
    const M = mood('night');
    layer(g, cam, 0.5, () => fillRect(g, -E.W, -E.H, E.W * 3, E.H * 3, mix(M.wall, S().ink, 0.42)));
    layer(g, cam, 1.0, () => {
      const _w = g.createRadialGradient(E.W * 0.30, V(430, 740), 24, E.W * 0.30, V(430, 740), V(600, 680));
      _w.addColorStop(0, alpha(M.practical, 0.26)); _w.addColorStop(1, alpha(M.practical, 0));
      g.fillStyle = _w; g.fillRect(-E.W, -E.H, E.W * 3, E.H * 3);
      for (let grp = 0; grp < 3; grp++) {
        const gx = E.W * (0.36 + grp * 0.2), gy = V(560, 960);
        const nBars = grp < 2 ? 5 : 3;
        for (let b = 0; b < nBars; b++) {
          const wob = noise(b * 2.1 + grp * 9, 3) * 6;
          seg(g, [[gx + b * V(26, 20) + wob, gy - V(70, 90)], [gx + b * V(26, 20) - wob, gy + V(70, 90)]], 5, alpha(M.rim, 0.5));
        }
        if (grp < 2) seg(g, [[gx - V(14, 10), gy + V(40, 52)], [gx + V(118, 90), gy - V(46, 60)]], 5, alpha(M.rim, 0.5));
      }
      seg(g, [[E.W * 0.14, V(680, 1150)], [E.W * 0.86, V(680, 1150)]], 3, alpha(M.practical, 0.25));
    });
  },
});

// s10: medium — he folds a note at the mailboxes (c03)
registerShot('s10', {
  draw(g, t, _st, info) {
    const cam = { x: key(t, [[0, 8], [info.dur, -6]], ease.sine), y: 0, z: 1.02 };
    const M = mood('night');
    layer(g, cam, 0.5, () => {
      fillRect(g, -E.W, -E.H, E.W * 3, E.H * 3, mix(M.wall, S().ink, 0.4));
      const _w = g.createRadialGradient(E.W * 0.62, V(520, 900), 24, E.W * 0.62, V(520, 900), V(640, 720));
      _w.addColorStop(0, alpha(M.practical, 0.24)); _w.addColorStop(1, alpha(M.practical, 0));
      g.fillStyle = _w; g.fillRect(-E.W, -E.H, E.W * 3, E.H * 3);
      for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) {
        rr(g, E.W * 0.52 + c * V(150, 118), V(300, 520) + r * V(140, 170), V(120, 96), V(110, 140), 6);
        g.fillStyle = mix(M.wall, S().ink, 0.32);
        g.fill();
        g.strokeStyle = alpha(M.rim, 0.22);
        g.lineWidth = 2;
        g.stroke();
        seg(g, [[E.W * 0.52 + c * V(150, 118) + V(18, 14), V(300, 520) + r * V(140, 170) + V(34, 42)], [E.W * 0.52 + c * V(150, 118) + V(102, 82), V(300, 520) + r * V(140, 170) + V(34, 42)]], 3, alpha(M.rim, 0.35));
      }
    });
    layer(g, cam, 1.0, () => {
      const o = { x: E.W * 0.28, y: GY(), s: V(1.65, 1.75), facing: 1, pose: breathe(posesAt(t, [[0, 'think'], [1.4, 'hold', ease.out]]), t, 0.8) };
      drawHal(g, { ...o, expr: 'determined', rim: { color: M.practical, dir: [1, -0.3], w: 3.3 } });
      const [hx, hy] = handPos(o, 'F');
      rr(g, hx - V(30, 24), hy - V(20, 16), V(60, 46), V(42, 32), 4);
      g.fillStyle = alpha(M.key, 0.75);
      g.fill();
    });
  },
});

// s11: insert — the note slides under 3B's door
registerShot('s11', {
  draw(g, t, _st, info) {
    const cam = { x: 0, y: key(t, [[0, 6], [info.dur, -4]], ease.sine), z: 1.02 };
    const M = mood('night');
    layer(g, cam, 0.5, () => {
      fillRect(g, -E.W, -E.H, E.W * 3, E.H * 3, mix(M.wall, S().ink, 0.44));
      fillRect(g, -E.W, V(700, 1200), E.W * 3, E.H, mix(M.floor, S().ink, 0.36));
      fillRect(g, E.W * 0.18, -V(200, 300), E.W * 0.64, V(900, 1500), mix(M.wall, S().ink, 0.26));
      fillRect(g, E.W * 0.18, V(686, 1180), E.W * 0.64, V(24, 34), alpha(M.practical, 0.75));
      const _w = g.createRadialGradient(E.W * 0.34, V(760, 1300), 24, E.W * 0.34, V(760, 1300), V(560, 620));
      _w.addColorStop(0, alpha(M.practical, 0.26)); _w.addColorStop(1, alpha(M.practical, 0));
      g.fillStyle = _w; g.fillRect(-E.W, -E.H, E.W * 3, E.H * 3);
    });
    layer(g, cam, 1.0, () => {
      const nx = key(t, [[0, E.W * 0.30], [1.6, E.W * 0.47, ease.out]], ease.sine);
      rr(g, nx, V(706, 1210), V(120, 92), V(26, 34), 3);
      g.fillStyle = alpha(M.key, 0.8);
      g.fill();
    });
  },
});

// s12: ECU — finger presses the bell, stripe light raking the hand (blind-slash)
registerShot('s12', {
  draw(g, t, _st, info) {
    const cam = { x: key(t, [[0, -6], [info.dur, 6]], ease.sine), y: 0, z: key(t, [[0, 1.0], [info.dur, 1.05]], ease.sine) };
    const M = mood('night');
    layer(g, cam, 0.5, () => {
      fillRect(g, -E.W, -E.H, E.W * 3, E.H * 3, mix(M.wall, S().ink, 0.42));
      const _w = g.createRadialGradient(E.W * 0.44, V(430, 740), 24, E.W * 0.44, V(430, 740), V(600, 680));
      _w.addColorStop(0, alpha(M.practical, 0.28)); _w.addColorStop(1, alpha(M.practical, 0));
      g.fillStyle = _w; g.fillRect(-E.W, -E.H, E.W * 3, E.H * 3);
      for (let i = 0; i < 4; i++) {
        seg(g, [[-E.W * 0.1, V(300, 520) + i * V(150, 200)], [E.W * 1.1, V(160, 300) + i * V(150, 200)]], 26, alpha(M.practical, 0.12));
      }
    });
    layer(g, cam, 1.0, () => {
      // the bell button, large — thumb rises to meet it and presses
      const bx = E.W * 0.52, by = V(560, 960);
      circle(g, bx, by, V(64, 52), alpha(M.practical, 0.42));
      g.strokeStyle = alpha(M.practical, 0.8);
      g.lineWidth = 5;
      g.beginPath();
      g.arc(bx, by, V(64, 52), 0, Math.PI * 2);
      g.stroke();
      const fy = key(t, [[0, V(1120, 1820)], [2.3, V(640, 1070), ease.out], [2.8, V(612, 1030), ease.out], [info.dur, V(604, 1022)]], ease.sine);
      rr(g, bx - V(60, 48), fy, V(130, 104), V(200, 260), 48);
      g.fillStyle = mix(M.wall, S().ink, 0.28);
      g.fill();
      g.strokeStyle = alpha(M.rim, 0.5);
      g.lineWidth = 4;
      g.stroke();
    });
  },
});

// s13: profile — he waits in the venetian dark; nothing answers (c04)
registerShot('s13', {
  draw(g, t, _st, info) {
    const cam = { x: key(t, [[0, 6], [info.dur, -6]], ease.sine), y: 0, z: key(t, [[0, 1.0], [info.dur, 1.05]], ease.sine) };
    const M = mood('night');
    layer(g, cam, 0.5, () => {
      fillRect(g, -E.W, -E.H, E.W * 3, E.H * 3, mix(M.wall, S().ink, 0.42));
      const _w = g.createRadialGradient(E.W * 0.62, V(520, 900), 24, E.W * 0.62, V(520, 900), V(620, 700));
      _w.addColorStop(0, alpha(M.practical, 0.26)); _w.addColorStop(1, alpha(M.practical, 0));
      g.fillStyle = _w; g.fillRect(-E.W, -E.H, E.W * 3, E.H * 3);
      for (let i = 0; i < 5; i++) {
        seg(g, [[E.W * 0.42, V(180, 320) + i * V(150, 200)], [E.W * 1.15, V(60, 120) + i * V(150, 200)]], 22, alpha(M.practical, 0.24));
      }
      rr(g, E.W * 0.70, V(220, 400), V(320, 260), V(600, 820), 6);
      g.fillStyle = mix(M.wall, S().ink, 0.4);
      g.fill();
      g.strokeStyle = alpha(M.rim, 0.28);
      g.lineWidth = 3;
      g.stroke();
    });
    layer(g, cam, 1.0, () => {
      drawHal(g, {
        x: E.W * 0.36, y: GY(), s: V(1.9, 2.0), facing: 1,
        pose: breathe('stand', t), expr: 'neutral',
        rim: { color: M.practical, dir: [1, -0.28], w: 3.5 },
      });
    });
  },
});
