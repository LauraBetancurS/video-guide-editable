// 👉 AQUÍ SE REEMPLAZA ESTE CONTENIDO
// ESCENA 7 — De 4 meses a ≈ 1 mes (fondo blanco)
// Voz: "Esta metodología nos permite reducir procesos tradicionales de hasta cuatro meses a aproximadamente un
// mes, manteniendo el criterio humano como garantía de rigor y calidad."
// Cuatro bloques de calendario se comprimen hasta volverse uno; el dato "De 4 meses a ≈ 1 mes" ocupa el
// centro. Andrés pone las manos en la cintura, levanta el dedo en "criterio humano" y celebra en "calidad".
import type { Frame, PostOverrides } from '../engine/scene';
import { C, Plate, Puppet, type PupKey, at, burst, clamp, decor, ease, float, hexA, inn, lerp, pop, scratchOut, text } from './_kit';
import { arrow, calendar, iconHuman, tag } from './_foresight';

const CX = 820;

export default class F07 extends Plate {
  andres = new Puppet('andres');
  keys: PupKey[] = [];
  tRed = 0; tTrad = 0; tCua = 0; tMes4 = 0; tAprox = 0; tMes1 = 0; tCri = 0; tRig = 0; tCal = 0;
  override async load() { await this.andres.load(); }

  override setup() {
    const S = this.S, L = 'Esta metodología nos permite';
    this.prevBg = C.azul;
    this.tRed = S.word(L, 'reducir').start;
    this.tTrad = S.word(L, 'tradicionales').start;
    this.tCua = S.word(L, 'cuatro').start;
    this.tMes4 = S.word(L, 'meses').start;
    this.tAprox = S.word(L, 'aproximadamente').start;
    this.tMes1 = S.word(L, 'mes').start;
    this.tCri = S.word(L, 'criterio').start;
    this.tRig = S.word(L, 'rigor').start;
    this.tCal = S.word(L, 'calidad').start;
    this.keys = [
      { at: -1, pose: 'jarras', head: 'sonrisa' },
      { at: this.tMes1, pose: 'celebra', head: 'feliz' },
      { at: this.tCri, pose: 'idea', head: 'sonrisa' },
      { at: this.tCal, pose: 'paz', head: 'guino' },
    ];
  }

  draw(c: CanvasRenderingContext2D, t: number, _f: Frame): PostOverrides {
    decor(c, t, false, 71);
    const t0 = this.ctx.start;
    // etiqueta
    const lk = inn(t, this.tTrad - 0.1, 0.4) * (1 - inn(t, this.tAprox, 0.3));
    if (lk > 0) text(c, 'Proceso tradicional', CX, 175, { w: 700, size: 34, col: C.gris1, align: 'center', alpha: lk });
    const nk = inn(t, this.tMes1 + 0.2, 0.3);
    if (nk > 0) text(c, 'INNLAB Foresight', CX, 175, { w: 800, size: 34, col: C.azul, align: 'center', alpha: nk });

    // cuatro calendarios que se comprimen en uno
    const comp = ease.inOutCubic(clamp((t - this.tAprox) / 0.9));
    for (let i = 3; i >= 0; i--) {
      const k = pop(t, lerp(t0 + 0.2, this.tCua, i / 3) + 0.05 * i, 0.42);
      if (k <= 0) continue;
      const x = lerp(CX + (i - 1.5) * 265, CX + (i - 1.5) * 10, comp);
      const fade = i === 0 ? 1 : 1 - clamp((comp - 0.6) / 0.4);
      const last = i === 0 && t > this.tMes1 - 0.05;
      at(c, x, 385 + float(t, i, 4, 1.3) * (1 - comp), { s: k * (last ? 1 + 0.08 * Math.sin(clamp((t - this.tMes1) / 0.4) * Math.PI) : 1), a: fade, r: (i - 1.5) * 0.03 * comp }, () =>
        calendar(c, 230, last ? '1 mes' : `Mes ${i + 1}`, last ? C.verde : C.azul, last ? inn(t, this.tMes1, 0.6) : 1));
    }
    burst(c, CX, 385, t, this.tMes1 + 0.1, C.verde, 210, 14);

    // el dato
    const dk = pop(t, this.tMes4 - 0.05, 0.45);
    at(c, CX - 300, 705, { s: dk }, () => text(c, '4 meses', 0, 0, { w: 800, size: 104, col: C.gris1, align: 'center' }));
    scratchOut(c, CX - 500, 650, 400, 60, ease.inOutCubic(clamp((t - this.tMes1 + 0.1) / 0.35)), C.naranja, 9);
    arrow(c, CX - 50, 672, CX + 40, 672, inn(t, this.tAprox, 0.4), C.azul, 9);
    const ok = pop(t, this.tMes1 - 0.05, 0.5);
    at(c, CX + 300, 705, { s: ok, r: -0.02 }, () => text(c, '≈ 1 mes', 0, 0, { w: 800, size: 120, col: C.azul, align: 'center' }));

    // criterio humano · rigor · calidad
    const items: [number, string, string][] = [[this.tCri, 'Criterio humano', C.azul], [this.tRig, 'Rigor', C.verde], [this.tCal, 'Calidad', C.verde]];
    const xs = [CX - 300, CX + 80, CX + 330];
    items.forEach(([tw, s, col], i) => {
      const k = pop(t, tw - 0.05, 0.42);
      at(c, xs[i]!, 870 + float(t, i + 4, 3, 1.5), { s: k }, () => {
        const w = tag(c, s, 32, col, C.blanco, { w: 800, padX: i === 0 ? 70 : 36 });
        if (i === 0) at(c, -w / 2 + 40, 0, {}, () => iconHuman(c, 46, C.blanco));
      });
    });
    const gk = inn(t, this.tRig - 0.2, 0.4);
    if (gk > 0) text(c, 'garantía de', CX + 205, 800, { w: 600, size: 28, col: hexA(C.negro, 0.7), align: 'center', alpha: gk });

    // Andrés
    at(c, 1610, 985, { s: pop(t, t0 + 0.3, 0.5) }, () => this.andres.draw(c, 0, 0, 640, t, this.keys, { seed: 4 }));
    return {};
  }
}
