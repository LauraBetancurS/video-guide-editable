// 👉 AQUÍ SE REEMPLAZA ESTE CONTENIDO
// ESCENA 11 — Resultados: de la metodología a contextos reales (fondo blanco)
// Voz: "Durante el proyecto, desarrollamos reportes para Business Model Innovation, Agrotech y Fintech,
// aplicamos nuestra metodología en organizaciones como Bancóldex, Acesco y Banco de Occidente, e iniciamos un
// ejercicio para la Universidad del Quindío."
// Arriba aparecen las portadas de los tres reportes sectoriales; abajo, las organizaciones con su nombre.
// Universidad del Quindío llega con borde punteado y la etiqueta «En desarrollo».
// (Para usar logos reales de las organizaciones, ponlos en app/public/logos/ y pídele a Claude que los cambie.)
import type { Frame, PostOverrides } from '../engine/scene';
import { C, Plate, at, burst, clamp, decor, ease, fit, float, hexA, inn, pop, rrect, text } from './_kit';
import { box, cover, tag, verified } from './_foresight';

export default class F11 extends Plate {
  tRep = 0; tSec: number[] = []; tApl = 0; tOrg: number[] = []; tIni = 0; tUQ = 0;

  override setup() {
    const S = this.S, L = 'Durante el proyecto';
    this.prevBg = C.azul;
    this.tRep = S.word(L, 'reportes').start;
    this.tSec = ['Business', 'Agrotech', 'Fintech'].map((w) => S.word(L, w).start);
    this.tApl = S.word(L, 'aplicamos').start;
    this.tOrg = ['Bancóldex', 'Acesco', 'Banco'].map((w) => S.word(L, w).start);
    this.tIni = S.word(L, 'iniciamos').start;
    this.tUQ = S.word(L, 'Universidad').start;
  }

  draw(c: CanvasRenderingContext2D, t: number, _f: Frame): PostOverrides {
    decor(c, t, false, 111);
    const t0 = this.ctx.start;
    const hk = inn(t, t0 + 0.1, 0.45);
    text(c, 'De la metodología a contextos reales', 960, 140 + (1 - hk) * 24, { w: 800, size: 62, col: C.azul, align: 'center', alpha: hk });
    const uk = ease.inOutCubic(clamp((t - t0 - 0.5) / 0.5));
    if (uk > 0) { c.fillStyle = C.amarillo; rrect(c, 960 - 280 * uk, 165, 560 * uk, 10, 5); c.fill(); }

    // reportes sectoriales
    const rk = inn(t, this.tRep - 0.1, 0.4);
    if (rk > 0) text(c, 'Reportes · Radar Trimestral', 260, 280, { w: 800, size: 30, col: C.gris1, alpha: rk });
    const sec: [string, string][] = [['Business Model Innovation', C.azul], ['Agrotech', C.verde], ['Fintech', C.morado]];
    sec.forEach(([s, col], i) => {
      const k = pop(t, this.tSec[i]! - 0.05, 0.45);
      at(c, 660 + i * 300, 470 + float(t, i, 4, 1.3), { s: k, r: (i - 1) * 0.04 }, () => cover(c, 215, s, 'Radar trimestral', col, { seed: i + 4 }));
      at(c, 660 + i * 300 + 92, 345, {}, () => verified(c, 22, pop(t, this.tSec[i]! + 0.35, 0.35)));
    });
    // la metodología se aplica
    const ak = inn(t, this.tApl - 0.1, 0.4);
    if (ak > 0) text(c, 'Foresight a Medida', 260, 700, { w: 800, size: 30, col: C.gris1, alpha: ak });

    // organizaciones
    const orgs = ['Bancóldex', 'Acesco', 'Banco de Occidente'];
    orgs.forEach((s, i) => {
      const k = pop(t, this.tOrg[i]! - 0.05, 0.45);
      at(c, 420 + i * 360, 830 + float(t, i + 3, 4, 1.4), { s: k }, () => {
        box(c, -170, -70, 340, 140, 22, C.blanco, { stroke: C.azul, lw: 4 });
        const size = fit(c, s, 800, 280, 40);
        text(c, s, 0, size * 0.36, { w: 800, size, col: C.azul, align: 'center' });
        at(c, 150, -62, {}, () => verified(c, 22, pop(t, this.tOrg[i]! + 0.35, 0.35)));
      });
    });
    // Universidad del Quindío: en desarrollo
    const qk = pop(t, this.tUQ - 0.05, 0.5);
    at(c, 1560, 830 + float(t, 9, 4, 1.4), { s: qk, r: 0.02 }, () => {
      c.save(); c.fillStyle = hexA(C.azul, 0.06); rrect(c, -190, -70, 380, 140, 22); c.fill();
      c.strokeStyle = C.azul; c.lineWidth = 4; c.setLineDash([14, 10]); c.lineDashOffset = -t * 30; rrect(c, -190, -70, 380, 140, 22); c.stroke(); c.restore();
      text(c, 'Universidad', 0, -6, { w: 800, size: 34, col: C.azul, align: 'center' });
      text(c, 'del Quindío', 0, 36, { w: 800, size: 34, col: C.azul, align: 'center' });
      at(c, 0, -92, { s: pop(t, this.tUQ + 0.5, 0.4), r: -0.03 }, () => tag(c, 'En desarrollo', 24, C.amarillo, C.azul, { w: 800 }));
    });
    burst(c, 1560, 830, t, this.tUQ + 0.5, C.amarillo, 230, 12);
    void this.tIni;
    return {};
  }
}
