// 👉 AQUÍ SE REEMPLAZA ESTE CONTENIDO
// ESCENA 2 — El problema (fondo azul)
// Voz: "Cada día surgen nuevas tecnologías, investigaciones, regulaciones y cambios sociales. Sin embargo,
// identificar cuáles de estas señales representan riesgos u oportunidades sigue siendo un proceso lento,
// complejo y altamente manual."
// Cuatro fichas (tecnologías, investigaciones, regulaciones, cambios sociales) llegan con su palabra y se
// acumulan papeles detrás. En "señales" se riega un campo de puntos: unos se vuelven riesgo (naranja) y otros
// oportunidad (verde). Abajo, "lento · complejo · manual" y Camila en su escritorio, con cara de duda.
import type { Frame, PostOverrides } from '../engine/scene';
import { C, Plate, Puppet, type PupKey, at, clamp, decor, ease, float, hexA, icon, inn, pop, rrect, text } from './_kit';
import { box, doc, iconChip, iconPaper, ln, rng, type DocKind } from './_foresight';

export default class F02 extends Plate {
  cami = new Puppet('camila');
  keys: PupKey[] = [];
  tTec = 0; tInv = 0; tReg = 0; tSoc = 0; tSen = 0; tRies = 0; tOpo = 0; tLen = 0; tCom = 0; tMan = 0; tSin = 0;
  dots: { x: number; y: number; kind: 0 | 1 | 2; ph: number }[] = [];
  override async load() { await this.cami.load(); }

  override setup() {
    const S = this.S, L1 = 'Cada día surgen', L2 = 'Sin embargo, identificar';
    this.prevBg = C.blanco;
    this.tTec = S.word(L1, 'tecnologías').start;
    this.tInv = S.word(L1, 'investigaciones').start;
    this.tReg = S.word(L1, 'regulaciones').start;
    this.tSoc = S.word(L1, 'cambios').start;
    this.tSin = S.line(L2).start;
    this.tSen = S.word(L2, 'señales').start;
    this.tRies = S.word(L2, 'riesgos').start;
    this.tOpo = S.word(L2, 'oportunidades').start;
    this.tLen = S.word(L2, 'lento').start;
    this.tCom = S.word(L2, 'complejo').start;
    this.tMan = S.word(L2, 'manual').start;
    const r = rng(23);
    for (let i = 0; i < 70; i++) {
      const k = r();
      this.dots.push({ x: 140 + r() * 1180, y: 380 + r() * 330, kind: k < 0.18 ? 1 : k < 0.36 ? 2 : 0, ph: r() * 6 });
    }
    this.keys = [
      { at: -1, head: 'sonrisa' },
      { at: this.tSen, head: 'duda' },
      { at: this.tLen, head: 'sorpresa' },
      { at: this.tMan, head: 'duda' },
    ];
  }

  draw(c: CanvasRenderingContext2D, t: number, _f: Frame): PostOverrides {
    c.fillStyle = C.azul; c.fillRect(0, 0, 1920, 1080);
    decor(c, t, true, 31);
    const t0 = this.ctx.start;

    // papeles que se acumulan al fondo (collage)
    const r = rng(5);
    const kinds: DocKind[] = ['paper', 'patente', 'noticia', 'reporte'];
    for (let i = 0; i < 18; i++) {
      const x = 120 + r() * 1680, y = 330 + r() * 420, rot = (r() - 0.5) * 0.6, ta = t0 + 0.5 + i * 0.32;
      const k = pop(t, ta, 0.35) * (1 - 0.65 * inn(t, this.tSen - 0.3, 0.5));
      if (k <= 0) continue;
      at(c, x, y + float(t, i, 5, 1.1), { s: k * 0.75, r: rot, a: 0.55 }, () => doc(c, 120, kinds[i % 4]!, i, C.azul));
    }

    // las cuatro fichas
    const tiles: [number, string, (s: number) => void][] = [
      [this.tTec, 'Tecnologías', (s) => iconChip(c, s, C.azul)],
      [this.tInv, 'Investigaciones', (s) => iconPaper(c, s, C.azul)],
      [this.tReg, 'Regulaciones', (s) => icon.scale(c, s, C.azul)],
      [this.tSoc, 'Cambios sociales', (s) => icon.group(c, s, C.azul)],
    ];
    tiles.forEach(([tw, label, ic], i) => {
      const k = pop(t, tw - 0.08, 0.42);
      at(c, 285 + i * 450, 190 + float(t, i, 4, 1.3), { s: k, r: (i % 2 ? 1 : -1) * 0.02 }, () => {
        box(c, -210, -62, 420, 124, 28, C.blanco);
        at(c, -150, 0, {}, () => ic(64));
        text(c, label, -98, 12, { w: 800, size: 31, col: C.azul });
      });
    });

    // señales: campo de puntos; riesgos (naranja) y oportunidades (verde)
    const sk = inn(t, this.tSen - 0.1, 0.5);
    if (sk > 0) {
      this.dots.forEach((d, i) => {
        const di = clamp((t - this.tSen + 0.1 - (i % 14) * 0.025) / 0.35);
        if (di <= 0) return;
        let col = hexA(C.blanco, 0.75), rad = 9;
        if (d.kind === 1) { const k = inn(t, this.tRies + (i % 5) * 0.05, 0.3); col = k > 0.5 ? C.naranja : col; rad = 9 + 6 * k; }
        if (d.kind === 2) { const k = inn(t, this.tOpo + (i % 5) * 0.05, 0.3); col = k > 0.5 ? C.verde : col; rad = 9 + 6 * k; }
        c.fillStyle = col; c.beginPath();
        c.arc(d.x + Math.sin(t * 0.8 + d.ph) * 8, d.y + Math.cos(t * 0.7 + d.ph) * 6, rad * ease.outBack(di, 2), 0, Math.PI * 2); c.fill();
      });
      // etiquetas
      const lab = (tw: number, s: string, x: number, y: number, col: string) => {
        const k = pop(t, tw, 0.4);
        if (k <= 0) return;
        at(c, x, y + float(t, x, 4, 1.4), { s: k }, () => {
          c.fillStyle = col; rrect(c, -150, -36, 300, 72, 36); c.fill();
          text(c, s, 0, 12, { w: 800, size: 34, col: C.blanco, align: 'center' });
        });
      };
      lab(this.tRies, '¿Riesgos?', 470, 540, C.naranja);
      lab(this.tOpo, '¿Oportunidades?', 1010, 540, C.verde);
    }

    // proceso lento · complejo · manual
    const pills: [number, string, (s: number) => void][] = [
      [this.tLen, 'Lento', (s) => icon.clock(c, s, C.azul)],
      [this.tCom, 'Complejo', (s) => tangle(c, s, C.azul, t)],
      [this.tMan, 'Manual', (s) => hand(c, s, C.azul)],
    ];
    const hk = inn(t, this.tLen - 0.35, 0.4);
    if (hk > 0) text(c, 'Un proceso…', 170, 820 + (1 - hk) * 20, { w: 700, size: 34, col: hexA(C.blanco, 0.9 * hk) });
    pills.forEach(([tw, s, ic], i) => {
      const k = pop(t, tw - 0.05, 0.4);
      at(c, 300 + i * 360, 895 + float(t, i + 7, 3, 1.5), { s: k, r: (i - 1) * 0.02 }, () => {
        c.fillStyle = C.blanco; rrect(c, -160, -44, 320, 88, 44); c.fill();
        at(c, -100, 0, {}, () => ic(54));
        text(c, s, -60, 13, { w: 800, size: 38, col: C.azul });
      });
    });

    // Camila en su escritorio
    at(c, 1610, 1000, { s: pop(t, this.tSin - 0.3, 0.5) }, () => this.cami.draw(c, 0, 0, 470, t, this.keys, { seed: 3 }));
    return {};
  }
}

/** Ícono: hilo enredado (complejo). */
function tangle(c: CanvasRenderingContext2D, s: number, col: string, t: number) {
  ln(c, col, s * 0.07);
  c.beginPath();
  for (let i = 0; i <= 60; i++) {
    const u = (i / 60) * Math.PI * 4, r = s * (0.18 + 0.2 * Math.sin(u * 1.3 + t));
    const x = Math.cos(u) * r, y = Math.sin(u * 1.1) * r;
    if (i) c.lineTo(x, y); else c.moveTo(x, y);
  }
  c.stroke();
}
/** Ícono: mano (manual). */
function hand(c: CanvasRenderingContext2D, s: number, col: string) {
  ln(c, col, s * 0.07);
  c.beginPath();
  c.moveTo(-s * 0.2, s * 0.45); c.lineTo(-s * 0.3, s * 0.05); c.lineTo(-s * 0.36, -s * 0.12);
  for (const [x, h] of [[-0.18, 0.42], [-0.04, 0.48], [0.1, 0.44], [0.24, 0.32]] as const) { c.moveTo(x * s, s * 0.05); c.lineTo(x * s, -h * s); }
  c.moveTo(-s * 0.2, s * 0.45); c.lineTo(s * 0.2, s * 0.45); c.lineTo(s * 0.26, s * 0.05); c.lineTo(s * 0.26, -s * 0.2);
  c.stroke();
}
