// scenes/act3.js — The Quiet Tenant, Act 3 (s22–s34): the quiet truth & the gesture.
import { E, V, registerShot, layer, mood, S, mix, alpha, key, ease, fillRect, rr, seg, circle, glow, noise, text, FONTS, talkAmount } from '/kit/engine/core.js';
import { breathe, autoBlink, posesAt, handPos } from '/kit/engine/rig2d.js';
import { rain, haze, motes } from '/kit/engine/fx2d.js';
import { endCard } from '/kit/engine/ui2d.js';
import { drawHal, drawWren, halFace, wrenFace } from './cast.js';
import { drawFacade, drawStreetSky, drawStreetGround, drawLamp, drawRedUmbrella } from './sets/street.js';
import { drawRoom, drawCandleCU } from './sets/threeB.js';
import { drawSwitchWall } from './sets/halHome.js';

const GY = () => V(858, 1460);

// s22: POV push toward the dark window corner — closer than s21, no shoulder
registerShot('s22', {
  draw(g, t, _st, info) {
    const cam = { x: key(t, [[0, -60], [info.dur, -170]], ease.sine), y: key(t, [[0, -30], [info.dur, -80]], ease.sine), z: key(t, [[0, 1.32], [info.dur, 1.4]], ease.sine) };
    layer(g, cam, 1.0, () => drawRoom(g, t, { reveal: 1, doorGlow: true }));
  },
});

// s23: insert — the shelf: Braille books, radio, unlit candle
registerShot('s23', {
  draw(g, t, _st, info) {
    const cam = { x: key(t, [[0, 10], [info.dur, -8]], ease.sine), y: 0, z: 1.04 };
    const M = mood('night');
    layer(g, cam, 0.5, () => fillRect(g, -E.W, -E.H, E.W * 3, E.H * 3, mix(M.wall, S().ink, 0.42)));
    layer(g, cam, 1.0, () => {
      for (const [gx2, gy2] of [[E.W * 0.18, V(500, 860)], [E.W * 0.82, V(500, 860)]]) {
        const _w = g.createRadialGradient(gx2, gy2, 24, gx2, gy2, V(520, 600));
        _w.addColorStop(0, alpha(M.practical, 0.22)); _w.addColorStop(1, alpha(M.practical, 0));
        g.fillStyle = _w; g.fillRect(-E.W, -E.H, E.W * 3, E.H * 3);
      }
      const sx = E.W * 0.18, sy = V(620, 1060);
      rr(g, sx, sy, V(720, 560), 22, 6);
      g.fillStyle = mix(M.wall, S().ink, 0.34);
      g.fill();
      for (let i = 0; i < 5; i++) {
        const bx = sx + 36 + i * V(112, 88), bh = V(150, 190) - (i % 2) * 26;
        rr(g, bx, sy - bh, V(76, 58), bh, 5);
        g.fillStyle = mix(M.wall, S().ink, 0.16 + 0.1 * (i % 3));
        g.fill();
        g.strokeStyle = alpha(M.rim, 0.3);
        g.lineWidth = 2.5;
        g.stroke();
        for (let d = 0; d < 6; d++) circle(g, bx + 18 + (d % 2) * 22, sy - bh + 24 + Math.floor(d / 2) * 30, 4, alpha(M.rim, 0.55));
      }
      rr(g, sx + V(620, 480), sy - 110, V(120, 92), 110, 10);
      g.fillStyle = mix(M.wall, S().ink, 0.26);
      g.fill();
      circle(g, sx + V(650, 502), sy - 62, 12, alpha(M.practical, 0.4));
      rr(g, sx + V(560, 436), sy - 92, 26, 92, 6);
      g.fillStyle = mix(M.key, S().ink, 0.3);
      g.fill();
    });
  },
});

// s24: tilt down across table & hammock — bespoke low framing (distinct from s22)
registerShot('s24', {
  draw(g, t, _st, info) {
    const cam = { x: key(t, [[0, 14], [info.dur, -10]], ease.sine), y: 0, z: 1.24 };
    const M = mood('night');
    const gy = GY();
    layer(g, cam, 0.7, () => {
      fillRect(g, -E.W, -E.H, E.W * 3, E.H * 3, mix(M.wall, S().ink, 0.44));
      fillRect(g, -E.W, gy, E.W * 3, E.H, mix(M.floor, S().ink, 0.36));
      const _w = g.createRadialGradient(E.W * 0.45, V(680, 1120), 24, E.W * 0.45, V(680, 1120), V(660, 740));
      _w.addColorStop(0, alpha(M.practical, 0.28)); _w.addColorStop(1, alpha(M.practical, 0));
      g.fillStyle = _w; g.fillRect(-E.W, -E.H, E.W * 3, E.H * 3);
      // hammock arc sweeps the upper right
      g.strokeStyle = alpha(M.rim, 0.3);
      g.lineWidth = 6;
      g.beginPath();
      g.moveTo(E.W * 0.52, V(260, 430));
      g.quadraticCurveTo(E.W * 0.76, V(520, 860), E.W * 1.02, V(250, 420));
      g.stroke();
    });
    layer(g, cam, 1.0, () => {
      // low table with kettle + blanket, filling the lower two thirds
      const tx = E.W * 0.30, ty = V(620, 1040);
      rr(g, tx, ty, V(560, 440), 26, 8);
      g.fillStyle = mix(M.wall, S().ink, 0.32);
      g.fill();
      seg(g, [[tx + 46, ty + 26], [tx + 34, gy]], 9, mix(M.wall, S().ink, 0.42));
      seg(g, [[tx + V(510, 400), ty + 26], [tx + V(522, 412), gy]], 9, mix(M.wall, S().ink, 0.42));
      rr(g, tx + 60, ty - 110, 130, 116, 26);
      g.fillStyle = mix(M.wall, S().ink, 0.22);
      g.fill();
      seg(g, [[tx + 190, ty - 88], [tx + 248, ty - 108]], 8, mix(M.wall, S().ink, 0.22));
      glow(g, tx + 125, ty - 60, 170, M.practical, 0.13);
      // folded blanket right
      rr(g, E.W * 0.72, gy - 74, V(230, 180), 58, 16);
      g.fillStyle = mix(M.wall, S().ink, 0.28);
      g.fill();
      rr(g, E.W * 0.72, gy - 122, V(230, 180), 52, 16);
      g.fillStyle = mix(M.wall, S().ink, 0.22);
      g.fill();
    });
  },
});

// s25: ECU — the unlit candle; his fear finds nothing
registerShot('s25', {
  draw(g, t, _st, info) {
    const cam = { x: 0, y: key(t, [[0, -6], [info.dur, 4]], ease.sine), z: key(t, [[0, 1.5], [info.dur, 1.56]], ease.sine) };
    layer(g, cam, 1.0, () => drawCandleCU(g, t));
  },
});

// s26: a silhouette fills the doorway — Wren, cane raised
registerShot('s26', {
  draw(g, t, _st, info) {
    const cam = { x: key(t, [[0, 40], [info.dur, -20]], ease.sine), y: 0, z: 1.22 };
    const M = mood('night');
    layer(g, cam, 0.9, () => drawRoom(g, t, { reveal: 1, doorGlow: true }));
    layer(g, cam, 1.1, () => {
      const dx = key(t, [[0, E.W * 0.16], [2.6, E.W * 0.22, ease.out]], ease.sine);
      glow(g, dx, V(500, 900), V(430, 480), M.practical, 0.32);
      const o = { x: dx, y: GY(), s: V(2.15, 2.25), facing: 1, pose: breathe(posesAt(t, [[0, 'stand'], [1.8, 'reach', ease.out]]), t, 0.6) };
      drawWren(g, { ...o, expr: 'neutral', rim: { color: M.practical, dir: [-1, -0.3], w: 3.8 } });
      const [cx2, cy2] = handPos(o, 'B');
      seg(g, [[cx2, cy2], [cx2 - 10, GY()]], 6, alpha(M.rim, 0.6));
    });
  },
});

// s27: she sets the kettle down — a home, not a scene (held tableau, c08)
registerShot('s27', {
  draw(g, t, _st, info) {
    const cam = { x: key(t, [[0, -30], [info.dur, 20]], ease.sine), y: 0, z: 1.48 };
    const M = mood('night');
    layer(g, cam, 0.9, () => drawRoom(g, t, { reveal: 1, doorGlow: true }));
    layer(g, cam, 1.1, () => {
      drawWren(g, {
        x: E.W * 0.42, y: GY(), s: V(1.9, 2.0), facing: 1,
        pose: breathe(posesAt(t, [[0, 'reach'], [1.7, 'stand', ease.out]]), t, 0.5),
        expr: 'neutral',
        rim: { color: M.rim, dir: [-1, -0.32], w: 3.5 },
      });
      const ky = key(t, [[0, V(660, 1150)], [1.6, V(724, 1246), ease.out]], ease.sine);
      rr(g, E.W * 0.58, ky, V(110, 84), 100, 22);
      g.fillStyle = mix(M.wall, S().ink, 0.24);
      g.fill();
      glow(g, E.W * 0.58 + V(55, 42), ky + 30, 130, M.practical, 0.16);
    });
  },
});

// s28: two-shot — the lantern lowers; the fog-glow window between them
registerShot('s28', {
  draw(g, t, _st, info) {
    const cam = { x: key(t, [[0, -6], [info.dur, 5]], ease.sine), y: 0, z: 1.02 };
    const M = mood('night');
    layer(g, cam, 0.9, () => drawRoom(g, t, { reveal: 1, doorGlow: true }));
    layer(g, cam, 1.1, () => {
      const o1 = { x: E.W * 0.22, y: GY(), s: V(1.3, 1.4), facing: 1, pose: breathe('hold', t, 0.7) };
      drawHal(g, { ...o1, expr: 'neutral', rim: { color: M.practical, dir: [0.8, -0.5], w: 3.2 } });
      const [hx, hy] = handPos(o1, 'B');
      glow(g, hx, hy + 30, 120, M.practical, 0.32);
      drawWren(g, {
        x: E.W * 0.76, y: GY(), s: V(1.28, 1.38), facing: -1,
        pose: breathe('stand', t, 0.6), expr: 'neutral',
        rim: { color: M.rim, dir: [-1, -0.32], w: 3.4 },
      });
    });
  },
});

// s29: close profile — Wren at the dark window, speaking (c09)
registerShot('s29', {
  draw(g, t, _st, info) {
    const cam = { x: key(t, [[0, -6], [info.dur, 5]], ease.sine), y: 0, z: key(t, [[0, 1.02], [info.dur, 1.06]], ease.sine) };
    const M = mood('night');
    layer(g, cam, 0.5, () => {
      fillRect(g, -E.W, -E.H, E.W * 3, E.H * 3, mix(M.wall, S().ink, 0.44));
      const _w = g.createRadialGradient(E.W * 0.4, V(520, 900), 24, E.W * 0.4, V(520, 900), V(620, 700));
      _w.addColorStop(0, alpha(M.practical, 0.26)); _w.addColorStop(1, alpha(M.practical, 0));
      g.fillStyle = _w; g.fillRect(-E.W, -E.H, E.W * 3, E.H * 3);
      rr(g, -V(140, 100), V(180, 320), V(420, 320), V(620, 830), 6);
      g.fillStyle = mix(S().ink, M.sky[0], 0.22);
      g.fill();
      g.strokeStyle = alpha(M.rim, 0.32);
      g.lineWidth = 3.5;
      g.stroke();
    });
    layer(g, cam, 1.0, () => {
      wrenFace(g, E.W * 0.54, V(470, 830), V(170, 188), {
        facing: -1,
        brow: key(t, [[0, 0.1], [1.4, 0.2, ease.out]]),
        browTilt: key(t, [[0, -0.08], [info.dur, -0.16]], ease.sine),
        blink: autoBlink(t, 7),
        openMouth: talkAmount(info.globalT, info.start + 1.35, info.start + 4.9) * 0.55,
        look: [-0.18, -0.02],
        headTilt: key(t, [[0, 0.02], [info.dur, -0.02]], ease.sine),
        rim: { color: M.rim, dir: [-1, -0.32], w: 3.6 },
      });
    });
  },
});

// s30: insert — her hand on the glass, rain vibration (sonic motif 3)
registerShot('s30', {
  draw(g, t, _st, info) {
    const cam = { x: key(t, [[0, 6], [info.dur, -5]], ease.sine), y: 0, z: 1.03 };
    const M = mood('night');
    layer(g, cam, 0.5, () => {
      // the glass fills the frame
      fillRect(g, -E.W, -E.H, E.W * 3, E.H * 3, mix(S().ink, M.sky[0], 0.2));
      const _w = g.createRadialGradient(E.W * 0.30, V(430, 740), 24, E.W * 0.30, V(430, 740), V(600, 680));
      _w.addColorStop(0, alpha(M.practical, 0.28)); _w.addColorStop(1, alpha(M.practical, 0));
      g.fillStyle = _w; g.fillRect(-E.W, -E.H, E.W * 3, E.H * 3);
      for (let i = 0; i < 9; i++) {
        const bx = (i * V(230, 180)) - V(60, 40);
        seg(g, [[bx, -V(100, 160) + (i % 3) * 120], [bx - 18, V(500, 820) + (i % 4) * 160]], 3, alpha(M.rim, 0.22));
      }
      seg(g, [[E.W * 0.5, -V(100, 160)], [E.W * 0.5, V(1180, 1980)]], 10, alpha(M.rim, 0.3));
    });
    layer(g, cam, 1.0, () => {
      // her hand pressed flat on the glass — palm + four fingers
      const hx = E.W * 0.42, hy = V(560, 960);
      rr(g, hx - V(120, 96), hy - V(40, 32), V(240, 190), V(150, 120), 40);
      g.fillStyle = mix(M.wall, S().ink, 0.3);
      g.fill();
      g.strokeStyle = alpha(M.rim, 0.55);
      g.lineWidth = 4.5;
      g.stroke();
      for (let i = 0; i < 4; i++) {
        const fx = hx - V(80, 62) + i * V(56, 44);
        rr(g, fx, hy - V(150, 122), V(38, 30), V(130, 106), 18);
        g.fillStyle = mix(M.wall, S().ink, 0.3);
        g.fill();
        g.strokeStyle = alpha(M.rim, 0.5);
        g.lineWidth = 3.5;
        g.stroke();
      }
    });
  },
});

// s31: wide — two silhouettes sit across the dark room, keeping watch (c10)
registerShot('s31', {
  draw(g, t, _st, info) {
    const cam = { x: key(t, [[0, 8], [info.dur, -8]], ease.sine), y: 0, z: key(t, [[0, 1.0], [info.dur, 1.04]], ease.sine) };
    const M = mood('night');
    layer(g, cam, 0.9, () => {
      drawRoom(g, t, { reveal: 1, doorGlow: false });
      // backlit watch: a tall fog-glow window centered behind them
      glow(g, E.W * 0.5, V(520, 900), V(560, 620), M.fog, 0.3);

      const _w = g.createRadialGradient(E.W * 0.5, V(560, 950), 24, E.W * 0.5, V(560, 950), V(680, 760));
      _w.addColorStop(0, alpha(M.practical, 0.3)); _w.addColorStop(1, alpha(M.practical, 0));
      g.fillStyle = _w; g.fillRect(-E.W, -E.H, E.W * 3, E.H * 3);
    });
    layer(g, cam, 1.1, () => {
      drawHal(g, {
        x: E.W * 0.38, y: GY(), s: V(1.3, 1.4), facing: 1,
        pose: breathe('sit', t, 0.5), expr: 'neutral',
        rim: { color: M.rim, dir: [0.6, -0.4], w: 3.2 },
      });
      drawWren(g, {
        x: E.W * 0.62, y: GY(), s: V(1.28, 1.38), facing: -1,
        pose: breathe('sit', t + 1.1, 0.5), expr: 'neutral',
        rim: { color: M.rim, dir: [-1, -0.32], w: 3.4 },
      });
    });
  },
});

// s32: insert — the red umbrella drying by the door: the clue, resolved
registerShot('s32', {
  draw(g, t, _st, info) {
    const cam = { x: key(t, [[0, -8], [info.dur, 6]], ease.sine), y: 0, z: 1.03 };
    const M = mood('night');
    layer(g, cam, 0.5, () => {
      fillRect(g, -E.W, -E.H, E.W * 3, E.H * 3, mix(M.wall, S().ink, 0.42));
      fillRect(g, -E.W, GY(), E.W * 3, E.H, mix(M.floor, S().ink, 0.36));
      const _w = g.createRadialGradient(E.W * 0.52, V(820, 1420), 24, E.W * 0.52, V(820, 1420), V(620, 700));
      _w.addColorStop(0, alpha(M.practical, 0.3)); _w.addColorStop(1, alpha(M.practical, 0));
      g.fillStyle = _w; g.fillRect(-E.W, -E.H, E.W * 3, E.H * 3);
    });
    layer(g, cam, 1.0, () => {
      drawRedUmbrella(g, E.W * 0.42, GY() - V(240, 300), V(2.6, 2.8), t, { closed: true, tilt: -0.12 });
      for (let i = 0; i < 3; i++) {
        const u = ((t * 0.7 + i * 0.33) % 1);
        circle(g, E.W * 0.52 + (i - 1) * V(46, 36), GY() + 10, 3 + u * 3, alpha(M.rim, 0.3 * (1 - u)));
      }
    });
  },
});

// s33: medium — he pauses at the hall light switch
registerShot('s33', {
  draw(g, t, _st, info) {
    const cam = { x: key(t, [[0, 6], [info.dur, -6]], ease.sine), y: 0, z: 1.02 };
    const M = mood('night');
    const flip = key(t, [[0, 0], [2.3, 0], [2.7, 1, ease.out]], ease.sine);
    layer(g, cam, 0.7, () => drawSwitchWall(g, t, { flipped: flip }));
    layer(g, cam, 1.0, () => {
      drawHal(g, {
        x: E.W * 0.24, y: GY(), s: V(1.6, 1.7), facing: 1,
        pose: breathe(posesAt(t, [[0, 'stand'], [1.6, 'reach', ease.out]]), t, 0.6),
        expr: 'determined',
        rim: { color: M.practical, dir: [1, -0.3], w: 3.3 },
      });
    });
  },
});

// s34: RETURN — the façade again; his hall light glows (held tableau, c11)
registerShot('s34', {
  draw(g, t, _st, info) {
    const cam = { x: key(t, [[0, -10], [info.dur, 8]], ease.sine), y: 0, z: key(t, [[0, 1.03], [info.dur, 1.0]], ease.sine) };
    const M = mood('night');
    layer(g, cam, 0.25, () => drawStreetSky(g, t));
    layer(g, cam, 0.55, () => drawFacade(g, t, { dark: [2, 1] }));
    layer(g, cam, 1.0, () => {
      drawStreetGround(g, t);
      drawLamp(g, t, E.W * 0.82);
      rain(g, t, { n: 70, angle: 0.12, len: 30, speed: 900, color: M.rim, a: 0.11, seed: 5 });
      // THE CHANGE: the hall window now glows warm — one state changed since s01
      const hx = E.W * 0.16, hy = V(555, 950);
      rr(g, hx, hy, V(150, 116), V(112, 142), 4);
      g.fillStyle = alpha(M.practical, 0.75);
      g.fill();
      glow(g, hx + V(75, 58), hy + V(56, 71), 190, M.practical, 0.4);
      // the red umbrella, small at the stoop
      drawRedUmbrella(g, E.W * 0.42, GY() - 6, 0.85, t, { closed: true, tilt: 0.1 });
    });
    endCard(g, t, {
      title: 'the dark listens back',
      question: '',
      y: V(240, 380),
      cta: false,
    });
  },
});
