// scenes/cast.js — recurring MC v2 characters & cast variants for this film.
import { drawFigure, bigFace, handPos, headPos, COATS } from '/kit/engine/rig2d.js';

export const CAST = {
  lead: {
    coat: COATS.cream,
    outfit: { top: 'coat' },
    rim: { color: '#eea865', dir: [1, -0.32], w: 3.4 },
  },
  coStar: {
    coat: COATS.butter,
    outfit: { top: 'cardigan', shirtColor: COATS.cream },
    rim: { color: '#eea865', dir: [1, -0.32], w: 3.4 },
  },
};

export const drawLead = (g, o = {}) => drawFigure(g, { ...CAST.lead, ...o });
export const drawCoStar = (g, o = {}) => drawFigure(g, { ...CAST.coStar, ...o });
export const leadFace = (g, x, y, r, o = {}) => bigFace(g, x, y, r, { ...CAST.lead, ...o });
export { handPos, headPos, COATS };
