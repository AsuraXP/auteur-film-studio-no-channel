// scenes/act2.js — The Quiet Tenant, Act 2 (s14–s21): the red umbrella & the open door (Turn @ 55%).
import { E, V, registerShot, layer, mood, S, mix, alpha, key, ease, fillRect, rr, seg, circle, glow, noise, clamp } from '/kit/engine/core.js';
import { breathe, autoBlink, posesAt, handPos, walkPose } from '/kit/engine/rig2d.js';
import { rain, haze, beam, motes } from '/kit/engine/fx2d.js';
import { drawHal, drawWren, halFace } from './cast.js';
import { drawFacade, drawStreetSky, drawStreetGround, drawLamp, drawRedUmbrella } from './sets/street.js';
import { drawStairwell } from './sets/stairwell.js';
import { drawRoom } from './sets/threeB.js';
import { drawHalWindow, drawClock } from './sets/halHome.js';

const GY = () => V(858, 1460);

// s14: insert — the umbrella stand by 3B: one empty hook
registerShot('s14', {
  draw(g, t, _st, info) {
    const cam = { x: key(t, [[0, -8], [info.dur, 6]], ease.sine), y: 0, z: key(t, [[0, 1.3], [info.dur, 1.36]], ease.sine) };
    const M = mood('night');
    layer(g, cam, 0.5, () => {
      fillRect(g, -E.W, -E.H, E.W * 3, E.H * 3, mix(M.wall, S().ink, 0.42));
      const _w = g.createRadialGradient(E.W * 0.64, V(380, 650), 24, E.W * 0.64, V(380, 650), V(600, 680));
      _w.addColorStop(0, alpha(M.practical, 0.28)); _w.addColorStop(1, alpha(M.practical, 0));
      g.fillStyle = _w; g.fillRect(-E.W, -E.H, E.W * 3, E.H * 3);
      seg(g, [[-E.W * 0.1, V(420, 720)], [E.W * 1.1, V(280, 500)]], 30, alpha(M.practical, 0.12));
    });
    layer(g, cam, 1.0, () => {
      const ux = E.W * 0.30, uy = GY();
      rr(g, ux - V(40, 30), uy - V(300, 390), V(240, 190), V(300, 390), 18);
      g.fillStyle = mix(M.wall, S().ink, 0.36);
      g.fill();
      g.strokeStyle = alpha(M.rim, 0.35);
      g.lineWidth = 4;
      g.stroke();
      // the empty hook above
      seg(g, [[ux + V(80, 62), uy - V(300, 390)], [ux + V(80, 62), uy - V(420, 540)]], 8, alpha(M.rim, 0.45));
      g.strokeStyle = alpha(M.rim, 0.55);
      g.lineWidth = 8;
      g.beginPath();
      g.arc(ux + V(102, 80), uy - V(436, 560), 26, Math.PI, 0);
      g.stroke();
    });
  },
});

// s15: wide — rain thickens at the lamp halo; the riser breathes
registerShot('s15', {
  draw(g, t, _st, info) {
    const cam = { x: key(t, [[0, 14], [info.dur, -10]], ease.sine), y: 0, z: key(t, [[0, 1.0], [info.dur, 1.04]], ease.sine) };
    const M = mood('night');
    layer(g, cam, 0.25, () => drawStreetSky(g, t));
    layer(g, cam, 0.55, () => drawFacade(g, t, { dark: [2, 1] }));
    layer(g, cam, 1.0, () => {
      drawStreetGround(g, t);
      drawLamp(g, t, E.W * 0.5);
      rain(g, t, { n: 190, angle: 0.2, len: 52, speed: 1650, color: M.rim, a: 0.22, seed: 21 });
    });
  },
});

// s16: THE ONE RED enters — a figure crosses the lamp cone (c05)
registerShot('s16', {
  draw(g, t, _st, info) {
    const cam = { x: key(t, [[0, -16], [info.dur, 12]], ease.sine), y: 0, z: 1.02 };
    const M = mood('night');
    layer(g, cam, 0.25, () => drawStreetSky(g, t));
    layer(g, cam, 0.55, () => drawFacade(g, t, { dark: [2, 1] }));
    layer(g, cam, 1.0, () => {
      drawStreetGround(g, t);
      drawLamp(g, t, E.W * 0.62);
      rain(g, t, { n: 150, angle: 0.2, len: 46, speed: 1500, color: M.rim, a: 0.18, seed: 5 });
    });
    layer(g, cam, 1.1, () => {
      // the umbrella figure: right to left under the cone, half fog
      const px = key(t, [[0, E.W * 1.12], [info.dur, E.W * 0.10]], ease.sine);
      const py = GY() + 6 + Math.sin(t * 3.1) * 3;
      drawWren(g, {
        x: px + 40, y: py, s: V(1.55, 1.65), facing: -1,
        pose: breathe(walkPose(t * 2.0), t, 0.5),
        rim: { color: M.rim, dir: [-0.8, -0.45], w: 3.2 },
      });
      drawRedUmbrella(g, px + 30, py - V(210, 230), V(1.9, 2.05), t, { tilt: -0.08 });
      haze(g, V(600, 1000), V(900, 1500), M.fog, 0.22);
    });
  },
});

// s17: POV through his window — the red passes beneath (sonic motif 2)
registerShot('s17', {
  draw(g, t, _st, info) {
    const cam = { x: key(t, [[0, 6], [info.dur, -4]], ease.sine), y: 0, z: 1.0 };
    const M = mood('night');
    layer(g, cam, 0.8, () => drawHalWindow(g, t, { cityT: t }));
    layer(g, cam, 1.15, () => {
      const px = key(t, [[0, E.W * 1.06], [info.dur, E.W * 0.02]], ease.sine);
      drawRedUmbrella(g, px, V(810, 1280), V(1.5, 1.65), t, { tilt: 0.1 });
    });
  },
});

// s18: reverse — his face half-lit, brows working (blind-slash across the cheek)
registerShot('s18', {
  draw(g, t, _st, info) {
    const cam = { x: key(t, [[0, -8], [info.dur, 6]], ease.sine), y: 0, z: key(t, [[0, 1.02], [info.dur, 1.06]], ease.sine) };
    const M = mood('night');
    layer(g, cam, 0.4, () => fillRect(g, -E.W, -E.H, E.W * 3, E.H * 3, mix(M.wall, S().ink, 0.46)));
    layer(g, cam, 0.7, () => {
      const _w = g.createRadialGradient(E.W * 0.5, V(520, 900), 24, E.W * 0.5, V(520, 900), V(600, 680));
      _w.addColorStop(0, alpha(M.practical, 0.26)); _w.addColorStop(1, alpha(M.practical, 0));
      g.fillStyle = _w; g.fillRect(-E.W, -E.H, E.W * 3, E.H * 3);
      for (let i = 0; i < 3; i++) {
        seg(g, [[E.W * 0.52, V(320, 560) + i * V(170, 230)], [E.W * 1.15, V(180, 320) + i * V(170, 230)]], 40, alpha(M.practical, 0.11));
      }
    });
    layer(g, cam, 1.0, () => {
      halFace(g, E.W * 0.42, V(520, 900), V(175, 195), {
        facing: 1,
        browTilt: key(t, [[0, -0.2], [1.6, -0.62, ease.out], [info.dur, -0.52]]),
        brow: key(t, [[0, 0.12], [1.6, 0.34, ease.out], [info.dur, 0.26]]),
        blink: autoBlink(t, 4),
        look: [key(t, [[0, 0.1], [info.dur, 0.3]], ease.sine), -0.04],
        headTilt: key(t, [[0, 0], [1.2, -0.05, ease.out]]),
        rim: { color: M.practical, dir: [0.8, -0.5], w: 3.2 },
      });
    });
  },
});

// s19: insert — 2:14 on the wall, the master keys lift
registerShot('s19', {
  draw(g, t, _st, info) {
    const cam = { x: key(t, [[0, 8], [info.dur, -6]], ease.sine), y: 0, z: 1.02 };
    const M = mood('night');
    layer(g, cam, 0.6, () => drawClock(g, t));
    layer(g, cam, 1.0, () => {
      const ky = key(t, [[0, V(1080, 1820)], [2.2, V(960, 1620), ease.out]], ease.sine);
      circle(g, E.W * 0.74, ky, 16, alpha(M.rim, 0.55));
      for (let i = 0; i < 3; i++) seg(g, [[E.W * 0.74 + 10, ky + 8 + i * 7], [E.W * 0.74 + 44 + i * 10, ky + 30 + i * 12]], 4, alpha(M.rim, 0.5));
    });
  },
});

// s20: THE TURN — 3B's door stands ajar, red umbrella dripping by the jamb (c06)
registerShot('s20', {
  draw(g, t, _st, info) {
    const cam = { x: key(t, [[0, -40], [info.dur, -70]], ease.sine), y: 0, z: key(t, [[0, 1.3], [info.dur, 1.35]], ease.sine) };
    const M = mood('night');
    layer(g, cam, 0.5, () => drawStairwell(g, t, { doorOpen: key(t, [[0, 0.3], [2.4, 0.62, ease.out]]), doorLabel: true }));
    layer(g, cam, 1.05, () => {
      drawRedUmbrella(g, E.W * 0.28, GY() - V(150, 190), V(1.7, 1.8), t, { closed: true, tilt: 0.16 });
      for (let i = 0; i < 3; i++) {
        const dx = E.W * 0.28 + (i - 1) * V(34, 26);
        circle(g, dx, GY() + 6 + ((t * 22 + i * 13) % 18), 3.4 - ((t * 22 + i * 13) % 18) * 0.12, alpha(M.rim, 0.35));
      }
    });
  },
});

// s21: over-shoulder — the door swings open on the dark room
registerShot('s21', {
  draw(g, t, _st, info) {
    const cam = { x: key(t, [[0, -6], [info.dur, 4]], ease.sine), y: 0, z: key(t, [[0, 1.02], [info.dur, 1.06]], ease.sine) };
    const M = mood('night');
    layer(g, cam, 0.9, () => drawRoom(g, t, { reveal: key(t, [[0.8, 0], [info.dur, 1]], ease.out), doorGlow: true }));
    layer(g, cam, 1.3, () => {
      // Hal's shoulder & head, near-black silhouette with rim edge
      g.fillStyle = S().ink;
      g.beginPath();
      g.ellipse(E.W * 0.10, V(820, 1420), V(230, 180), V(330, 420), -0.12, 0, Math.PI * 2);
      g.fill();
      circle(g, E.W * 0.16, V(520, 900), V(120, 100), S().ink);
      g.strokeStyle = alpha(M.practical, 0.5);
      g.lineWidth = 4;
      g.beginPath();
      g.arc(E.W * 0.175, V(520, 900), V(120, 100), -Math.PI * 0.55, Math.PI * 0.45);
      g.stroke();
    });
  },
});
