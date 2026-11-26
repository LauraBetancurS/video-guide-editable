// 👉 AQUÍ SE REEMPLAZA ESTE CONTENIDO
// ESCENA 8 — Más que un reporte: un ecosistema digital (fondo azul)
// Voz: "Pero nuestra solución va más allá de un reporte. Diseñamos un ecosistema digital que conecta el
// descubrimiento, la adquisición y la consulta del conocimiento estratégico."
// Un reporte grande al centro se aleja de cámara y revela la plataforma completa: landing, compra,
// workspace y visor, conectados. Debajo, descubrimiento → adquisición → consulta.
import type { Frame, PostOverrides } from '../engine/scene';
import { C, Plate, at, clamp, decor, ease, float, hexA, inn, kinetic, lerp, pop, rrect, spoken, text, type KWordT } from './_kit';
import { arrow, bars, browser, cover, rng } from './_foresight';

const WIN = [
  { x: 300, label: 'Landing', url: 'innlab.co/foresight' },
  { x: 740, label: 'Compra', url: 'innlab.co/planes' },
  { x: 1180, label: 'Workspace', url: 'innlab.co/mi-espacio' },
  { x: 1620, label: 'Visor', url: 'innlab.co/reporte' },
];
const WY = 520, WW = 390, WH = 270;

export default class F08 extends Plate {
  l1: KWordT[] = []; tDis = 0; tEco = 0; tDes = 0; tAdq = 0; tCon = 0; tRep = 0;

  override setup() {
    const S = this.S, L1 = 'Pero nuestra solución', L2 = 'Diseñamos un ecosistema';
    this.prevBg = C.blanco;
    this.l1 = spoken(S, L1);
    this.tRep = S.word(L1, 'reporte').start;
    this.tDis = S.line(L2).start;
    this.tEco = S.word(L2, 'ecosistema').start;
    this.tDes = S.word(L2, 'descubrimiento').start;
    this.tAdq = S.word(L2, 'adquisición').start;
    this.tCon = S.word(L2, 'consulta').start;
  }

  draw(c: CanvasRenderingContext2D, t: number, _f: Frame): PostOverrides {
    c.fillStyle = C.azul; c.fillRect(0, 0, 1920, 1080);
    decor(c, t, true, 81);
    const t0 = this.ctx.start;
    const z = ease.inOutCubic(clamp((t - this.tDis + 0.1) / 0.9));

    // frase 1 → "Un ecosistema digital"
    c.save(); c.globalAlpha = 1 - inn(t, this.tDis - 0.1, 0.3);
    kinetic(c, t, this.l1, 960, 140, { w: 800, size: 62, col: C.blanco, align: 'center' });
    c.restore();
    const ek = inn(t, this.tEco - 0.05, 0.4);
    if (ek > 0) {
      text(c, 'Un ecosistema digital', 960, 150 + (1 - ek) * 26, { w: 800, size: 76, col: C.blanco, align: 'center', alpha: ek });
      c.fillStyle = C.amarillo; rrect(c, 960 - 300 * ek, 175, 600 * ek, 10, 5); c.fill();
    }

    // las cuatro ventanas (aparecen al alejarse el reporte)
    WIN.forEach((w, i) => {
      const k = clamp((z - 0.35 - i * 0.12) / 0.4);
      if (k <= 0) return;
      at(c, w.x, WY + float(t, i, 4, 1.2), { s: ease.outBack(k, 1.3) }, () => browser(c, WW, WH, w.url, (cw, ch) => screen(c, i, cw, ch, t)));
      text(c, w.label, w.x, WY + WH / 2 + 50, { w: 800, size: 32, col: C.blanco, align: 'center', alpha: k });
      if (i < 3) arrow(c, w.x + WW / 2 + 8, WY, w.x + WW / 2 + 42, WY, clamp((z - 0.6 - i * 0.1) / 0.3), C.amarillo, 6);
    });

    // el reporte: grande al centro → se aleja hacia el visor
    const rk = pop(t, t0 + 0.15, 0.5);
    if (z < 0.98) {
      const s = lerp(1, 0.25, z), x = lerp(960, 1620, z), y = lerp(600, WY + 20, z);
      at(c, x, y + float(t, 9, 5, 1.1) * (1 - z), { s: rk * s, r: lerp(-0.04, 0, z), a: 1 - clamp((z - 0.75) / 0.23) }, () => cover(c, 520, 'Reporte Foresight', 'Inteligencia estratégica', C.blanco, { ink: C.azul, seed: 8 }));
    }
    if (z < 0.2) {
      const mk = pop(t, this.tRep + 0.1, 0.35);
      at(c, 1330, 640, { s: mk * (1 - z * 5), r: 0.06 }, () => {
        c.fillStyle = C.amarillo; c.beginPath(); c.roundRect(-170, -40, 340, 80, 40); c.fill();
        text(c, 'Más que un reporte', 0, 12, { w: 800, size: 32, col: C.azul, align: 'center' });
      });
    }

    // descubrimiento → adquisición → consulta
    const steps: [number, string, number][] = [[this.tDes, 'Descubrimiento', 300], [this.tAdq, 'Adquisición', 740], [this.tCon, 'Consulta', 1400]];
    steps.forEach(([tw, s, x], i) => {
      const k = pop(t, tw - 0.05, 0.42);
      at(c, x, 860, { s: k }, () => {
        const w = i === 2 ? 820 : 360;
        c.fillStyle = C.blanco; c.beginPath(); c.roundRect(-w / 2, -42, w, 84, 42); c.fill();
        text(c, s, 0, 13, { w: 800, size: 36, col: C.azul, align: 'center' });
      });
    });
    return {};
  }
}

/** Contenido de cada pantalla (dibujo simplificado de la plataforma). */
function screen(c: CanvasRenderingContext2D, i: number, w: number, h: number, t: number) {
  c.fillStyle = C.blanco; c.fillRect(0, 0, w, h);
  if (i === 0) {
    c.fillStyle = C.azul; c.fillRect(0, 0, w, h * 0.6);
    c.fillStyle = C.blanco; rrect(c, 24, 34, w * 0.6, 18, 9); c.fill(); rrect(c, 24, 64, w * 0.45, 18, 9); c.fill();
    c.fillStyle = C.amarillo; rrect(c, 24, 104, 110, 30, 15); c.fill();
    for (let k = 0; k < 3; k++) { c.fillStyle = '#EEEEF8'; rrect(c, 24 + k * (w - 48) / 3, h * 0.66, (w - 48) / 3 - 12, h * 0.28, 10); c.fill(); }
  } else if (i === 1) {
    for (let k = 0; k < 3; k++) {
      const x = 20 + k * (w - 40) / 3, cw = (w - 40) / 3 - 12, hi = k === 1;
      c.fillStyle = hi ? C.azul : '#EEEEF8'; rrect(c, x, 22, cw, h - 44, 12); c.fill();
      c.fillStyle = hi ? C.blanco : C.azul; rrect(c, x + 14, 40, cw * 0.5, 14, 7); c.fill();
      text(c, ['$', '$$', '$$$'][k]!, x + 14, 96, { w: 800, size: 26, col: hi ? C.blanco : C.azul });
      c.fillStyle = hi ? C.amarillo : C.azul; rrect(c, x + 14, h - 80, cw - 28, 28, 14); c.fill();
    }
  } else if (i === 2) {
    c.fillStyle = '#EEEEF8'; c.fillRect(0, 0, 80, h);
    for (let k = 0; k < 4; k++) { c.fillStyle = k === 0 ? C.azul : C.gris2; rrect(c, 16, 20 + k * 34, 48, 14, 7); c.fill(); }
    const cols = [C.azul, C.verde, C.morado, C.naranja, C.azul, C.verde];
    for (let k = 0; k < 6; k++) { const x = 100 + (k % 3) * 92, y = 18 + Math.floor(k / 3) * 112; c.fillStyle = cols[k]!; rrect(c, x, y, 78, 98, 8); c.fill(); }
  } else {
    bars(c, 24, 26, w * 0.5, 2, 26, hexA(C.negro, 0.7), 4, 14);
    const r = rng(3);
    for (let k = 0; k < 7; k++) { const bh = 30 + r() * 90 * (0.7 + 0.3 * Math.sin(t * 2 + k)); c.fillStyle = k === 4 ? C.amarillo : C.azul; rrect(c, 24 + k * 34, h - 30 - bh, 24, bh, 5); c.fill(); }
    bars(c, 280, 90, w - 300, 5, 24, C.gris2, 7, 10);
  }
}
