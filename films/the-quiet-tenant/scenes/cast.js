// scenes/cast.js — The Quiet Tenant: MC v2 house figures, noir rim discipline.
import { drawFigure, bigFace, handPos, headPos, COATS } from '/kit/engine/rig2d.js';
import { S, mood, mix, alpha } from '/kit/engine/core.js';

// Hal — night caretaker. Charcoal coat, lantern hand. Narrator of the film.
export const CAST = {
  hal: {
    coat: mix(COATS.cream, S().ink, 0.72),
    outfit: { top: 'coat', pants: S().ink, shoes: S().ink },
    rim: { color: mood('night').practical, dir: [0.8, -0.5], w: 3.4 },
  },
  // Wren — the quiet tenant. Light cardigan, cane. Only ever partially lit.
  wren: {
    coat: mix(COATS.cream, S().ink, 0.35),
    outfit: { top: 'cardigan', shirtColor: mix(COATS.cream, S().ink, 0.15), pants: S().ink, shoes: S().ink },
    rim: { color: mood('night').rim, dir: [-1, -0.32], w: 3.6 },
  },
};

export const drawHal = (g, o = {}) => drawFigure(g, { ...CAST.hal, ...o, rim: { ...CAST.hal.rim, ...(o.rim || {}) } });
export const drawWren = (g, o = {}) => drawFigure(g, { ...CAST.wren, ...o, rim: { ...CAST.wren.rim, ...(o.rim || {}) } });

export const halFace = (g, x, y, r, o = {}) => bigFace(g, x, y, r, { ...CAST.hal, ...o });
export const wrenFace = (g, x, y, r, o = {}) => bigFace(g, x, y, r, { ...CAST.wren, ...o });

export { handPos, headPos, COATS };
