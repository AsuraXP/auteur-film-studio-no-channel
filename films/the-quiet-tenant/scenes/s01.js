// scenes/s01.js — opening shot (shot-local t in seconds: 0 .. info.dur).
import { E, V, registerShot, layer, mood, key, ease, talkAmount } from '/kit/engine/core.js';
import { breathe } from '/kit/engine/rig2d.js';
import { titleCard } from '/kit/engine/ui2d.js';
import { drawLead } from './cast.js';
import { drawStageBg } from './sets/mainStage.js';

registerShot('s01', {
  draw(g, t, _st, info) {
    const M = mood('dusk');
    const cam = { x: key(t, [[0, 0], [info.dur, 18]], ease.sine), y: 0, z: key(t, [[0, 1.0], [info.dur, 1.05]], ease.sine) };
    layer(g, cam, 0.35, () => drawStageBg(g, t, 'dusk'));
    layer(g, cam, 1.0, () => {
      drawLead(g, {
        x: E.W * 0.5, y: V(845, 1380), s: V(1.35, 1.5),
        pose: breathe(t > 1.2 ? 'wave' : 'stand', t),
        expr: t > 1.2 ? 'joy' : 'neutral',
        talk: talkAmount(info.globalT, info.start + 0.4, info.start + info.dur - 0.3),
        rim: { color: M.rim, dir: [1, -0.32], w: 3.5 },
      });
    });
    titleCard(g, t, { title: E.cfg.title || 'Untitled Film', sub: '', y: V(230, 380), hold: Math.min(2.4, info.dur * 0.65) });
  },
});
