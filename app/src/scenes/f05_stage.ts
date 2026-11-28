// 👉 AQUÍ SE REEMPLAZA ESTE CONTENIDO
// ESCENA 5 — El método STAGE (fondo papel)
// Voz: "La primera: experiencias vivas, con un método propio llamado STAGE. Cinco fases: plantear el escenario,
// armar grupos que mezclan niveles, vivir el futuro en escena, aterrizarlo en compromisos… y evaluar, en la
// misma sesión."
// Arriba, "1 · experiencias vivas" con la máscara. Con "STAGE" cae el título en una tira morada. Luego cinco
// tarjetas, una por fase, cada una en su palabra: S plantear, T armar, A vivir, G aterrizar, E evaluar. La letra
// del título se ilumina cuando llega su tarjeta.
import type { Frame, PostOverrides } from '../engine/scene';
import { C, Plate, Puppet, type PupKey, at, burst, clamp, decor, doodle, ease, float, hexA, inn, labelPill, measureText, pop, tape, text, tornPaper } from './_kit';
import { mask } from './_fv';

const PH: [string, string, string, string][] = [
  // letra, palabra de la voz (para el tiempo), texto grande, texto pequeño
  ['S', 'plantear', 'plantear', 'el escenario'],
  ['T', 'armar', 'armar', 'grupos que mezclan niveles'],
  ['A', 'vivir', 'vivir', 'el futuro en escena'],
  ['G', 'aterrizarlo', 'aterrizar', 'en compromisos'],
  ['E', 'evaluar', 'evaluar', 'en la misma sesión'],
];
const COLS = [C.azul, C.verde, C.naranja, C.morado, C.azul];

export default class F05 extends Plate {
  vale = new Puppet('valentina');
  keys: PupKey[] = [];
  tPrim = 0; tExp = 0; tMet = 0; tStage = 0; tCinco = 0; tSesion = 0;
  tPh: number[] = [];
  override async load() { await this.vale.load(); }

  override setup() {
    const S = this.S, L1 = 'La primera: experiencias', L2 = 'Cinco fases';
    this.prevBg = C.azul;
    this.tPrim = S.word(L1, 'primera').start;
    this.tExp = S.word(L1, 'experiencias').start;
    this.tMet = S.word(L1, 'método').start;
    this.tStage = S.word(L1, 'STAGE').start;
    this.tCinco = S.word(L2, 'Cinco').start;
    this.tSesion = S.word(L2, 'sesión').start;
    this.tPh = PH.map(([, w]) => S.word(L2, w).start);
    this.keys = [
      { at: -1, pose: 'saluda', head: 'feliz' },
      { at: this.tMet, pose: 'explica', head: 'habla' },
      { at: this.tStage, pose: 'idea', head: 'sorpresa' },
      { at: this.tCinco, pose: 'neutral', head: 'sonrisa' },
      { at: this.tPh[2]!, pose: 'celebra', head: 'feliz' },
      { at: this.tPh[3]!, pose: 'neutral', head: 'sonrisa' },
    ];
  }

  draw(c: CanvasRenderingContext2D, t: number, _f: Frame): PostOverrides {
    const t0 = this.ctx.start;
    decor(c, t, false, 501);
    const up = ease.inOutCubic(clamp((t - this.tCinco + 0.2) / 0.6)); // el encabezado sube cuando llegan las fases

    // ---- "1 · experiencias vivas" con la máscara
    const ek = inn(t, this.tExp - 0.1, 0.4);
    at(c, 960, 170 - 60 * up, { a: ek * (1 - 0.3 * up), dy: (1 - ek) * 20 }, () => {
      labelPill(c, '1', -330, -14, { fill: C.morado, col: C.amarillo, size: 40, padX: 22 });
      text(c, 'experiencias vivas', -270, 2, { w: 800, size: 58, col: C.azul });
      at(c, 330, -14 + float(t, 0, 4, 1.4), { r: 0.15 }, () => mask(c, 90, C.morado, C.blanco));
    });

    // ---- STAGE: título con letras que se iluminan
    const sk = clamp((t - this.tStage) / 0.22);
    if (sk > 0) {
      const y = 330 - 90 * up;
      at(c, 960, y + float(t, 1, 4, 1.2), { s: (2 - ease.inQuad(sk)) * (1 - 0.25 * up), r: -0.02, a: clamp(sk * 2) }, () => {
        tornPaper(c, 620, 170, C.morado, 51, { tear: 10 });
        const letters = 'STAGE'.split(''), size = 130, gap = 16;
        const ws = letters.map((l) => measureText(c, l, 800, size));
        let x = -(ws.reduce((a, b) => a + b, 0) + gap * 4) / 2;
        letters.forEach((l, i) => {
          const lit = inn(t, this.tPh[i]!, 0.3);
          text(c, l, x + ws[i]! / 2, 46, { w: 800, size, col: lit > 0.5 ? C.amarillo : C.blanco, align: 'center' });
          x += ws[i]! + gap;
        });
      });
      burst(c, 960, 330, t, this.tStage + 0.22, C.amarillo, 360, 14);
      if (t < this.tCinco) text(c, 'un método propio', 960, 470, { w: 600, size: 36, col: hexA(C.azul, inn(t, this.tMet, 0.4)), align: 'center', italic: true });
    }
    // "Cinco fases"
    if (t > this.tCinco) text(c, 'Cinco fases', 960, 370, { w: 700, size: 40, col: hexA(C.azul, inn(t, this.tCinco, 0.4)), align: 'center' });

    // ---- las cinco tarjetas
    PH.forEach(([L, , big, small], i) => {
      const k = ease.outBack(clamp((t - this.tPh[i]! + 0.08) / 0.42), 1.6);
      if (k <= 0) return;
      const x = 960 + (i - 2) * 330, y = 630;
      at(c, x, y + float(t, i + 2, 5, 1.3), { s: k, r: (i % 2 ? 1 : -1) * 0.025 }, () => {
        tornPaper(c, 300, 300, C.blanco, 52 + i, { tear: 8 });
        c.fillStyle = COLS[i]!; c.beginPath(); c.arc(0, -70, 62, 0, Math.PI * 2); c.fill();
        text(c, L, 0, -44, { w: 800, size: 76, col: i === 1 ? C.blanco : C.amarillo, align: 'center' });
        text(c, big, 0, 46, { w: 800, size: 40, col: C.azul, align: 'center' });
        const lines = small.length > 18 ? [small.split(' ').slice(0, 2).join(' '), small.split(' ').slice(2).join(' ')] : [small];
        lines.forEach((s2, j) => text(c, s2, 0, 92 + j * 32, { w: 500, size: 26, col: C.gris1, align: 'center' }));
      });
      if (k >= 1) tape(c, x, y - 150, 100, (i % 2 ? 0.12 : -0.12), undefined, 57 + i);
    });
    // "en la misma sesión": la última tarjeta se marca
    const mk = pop(t, this.tSesion - 0.1, 0.4);
    at(c, 960 + 2 * 330 + 110, 470, { s: mk, r: 0.15 }, () => { c.fillStyle = C.verde; c.beginPath(); c.arc(0, 0, 34, 0, Math.PI * 2); c.fill(); c.strokeStyle = C.blanco; c.lineWidth = 7; c.beginPath(); c.moveTo(-14, 0); c.lineTo(-4, 11); c.lineTo(15, -11); c.stroke(); });

    // ---- Valentina presenta el método (abajo a la derecha, sin tapar las tarjetas)
    const pk = pop(t, t0 + 0.15, 0.5) * (1 - inn(t, this.tCinco - 0.2, 0.4));
    at(c, 1720, 1000, { s: pk }, () => this.vale.draw(c, 0, 0, 560, t, this.keys, { seed: 5 }));
    doodle(c, 'star', 200, 300, 30, C.morado, inn(t, this.tStage + 0.5, 0.5));
    return {};
  }
}
