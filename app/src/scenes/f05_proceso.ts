// 👉 AQUÍ SE REEMPLAZA ESTE CONTENIDO
// ESCENA 5 — El proceso (fondo blanco)
// Voz: "Nuestro proceso comienza con la recopilación de información de fuentes académicas, patentes, noticias y
// reportes especializados. Identificamos, priorizamos y validamos señales emergentes, organizándolas en fichas
// de información llamadas scan cards."
// A la izquierda llegan las cuatro fuentes; los documentos viajan por un pipeline con tres etapas
// (identificar → priorizar → validar) que se encienden con su palabra; en "priorizar" algunos se caen.
// A la derecha se apilan las scan cards.
import type { Frame, PostOverrides } from '../engine/scene';
import { C, Plate, at, burst, clamp, decor, ease, float, hexA, icon, inn, lerp, pop, text } from './_kit';
import { doc, ln, rng, scanCard, tag, verified, type DocKind } from './_foresight';

const PY = 580, PX0 = 470, PX1 = 1330;
const STAGES = [{ x: 640, label: 'Identificar' }, { x: 900, label: 'Priorizar' }, { x: 1160, label: 'Validar' }];

export default class F05 extends Plate {
  tRec = 0; tSrc: number[] = []; tSt: number[] = []; tOrg = 0; tScan = 0;

  override setup() {
    const S = this.S, L1 = 'Nuestro proceso comienza', L2 = 'Identificamos, priorizamos';
    this.prevBg = C.azul;
    this.tRec = S.word(L1, 'recopilación').start;
    this.tSrc = ['académicas', 'patentes', 'noticias', 'reportes'].map((w) => S.word(L1, w).start);
    this.tSt = ['Identificamos', 'priorizamos', 'validamos'].map((w) => S.word(L2, w).start);
    this.tOrg = S.word(L2, 'organizándolas').start;
    this.tScan = S.word(L2, 'scan').start;
  }

  draw(c: CanvasRenderingContext2D, t: number, _f: Frame): PostOverrides {
    decor(c, t, false, 51);
    const t0 = this.ctx.start;
    // título
    const hk = inn(t, t0 + 0.1, 0.4);
    text(c, 'NUESTRO PROCESO', 960, 175 - (1 - hk) * 20, { w: 800, size: 34, col: C.azul, align: 'center', ls: 6, alpha: hk });

    // fuentes (2 × 2)
    const src: [string, DocKind][] = [['Académicas', 'paper'], ['Patentes', 'patente'], ['Noticias', 'noticia'], ['Reportes', 'reporte']];
    src.forEach(([label, kind], i) => {
      const k = pop(t, this.tSrc[i]! - 0.08, 0.42);
      const x = 165 + (i % 2) * 170, y = 455 + Math.floor(i / 2) * 270;
      at(c, x, y + float(t, i, 4, 1.3), { s: k, r: (i % 2 ? 1 : -1) * 0.04 }, () => doc(c, 120, kind, i + 1, [C.azul, C.morado, C.naranja, C.verde][i]!));
      text(c, label, x, y + 120, { w: 700, size: 26, col: C.azul, align: 'center', alpha: k });
    });
    const rk = inn(t, this.tRec - 0.1, 0.4);
    if (rk > 0) text(c, 'Recopilación', 250, 320, { w: 800, size: 30, col: C.negro, align: 'center', alpha: rk });

    // el tubo
    const pk = ease.inOutCubic(clamp((t - this.tRec) / 0.8));
    if (pk > 0) {
      c.save(); c.fillStyle = '#EEEEF8'; c.beginPath(); c.roundRect(PX0, PY - 46, (PX1 - PX0) * pk, 92, 46); c.fill(); c.restore();
      ln(c, hexA(C.azul, 0.25), 3); c.setLineDash([14, 12]); c.lineDashOffset = -t * 40;
      c.beginPath(); c.moveTo(PX0 + 30, PY); c.lineTo(PX0 + (PX1 - PX0 - 30) * pk, PY); c.stroke();
      c.setLineDash([]);
    }
    // partículas (documentos) que viajan; en "priorizar" algunas caen
    if (t > this.tRec + 0.3) {
      const r = rng(4);
      for (let i = 0; i < 22; i++) {
        const ph = r(), drop = r() < 0.4, kind = Math.floor(r() * 4);
        const u = ((t - this.tRec - 0.3) * 0.16 + ph) % 1;
        const birth = this.tRec + 0.3 + (u > ph ? 0 : 0); void birth;
        let x = lerp(PX0 + 20, PX1 - 20, u), y = PY + Math.sin(u * 20 + i) * 8, a = 1;
        const xPri = STAGES[1]!.x;
        if (drop && t > this.tSt[1]! && x > xPri) {
          const d = (x - xPri) / 120; y += d * d * 140; a = clamp(1 - d * 0.6); x = xPri + (x - xPri) * 0.6;
        }
        if (a <= 0) continue;
        const valid = t > this.tSt[2]! && x > STAGES[2]!.x;
        at(c, x, y, { s: 0.28, a }, () => valid ? verified(c, 70) : doc(c, 110, (['paper', 'patente', 'noticia', 'reporte'] as DocKind[])[kind]!, i, C.azul));
      }
    }
    // etapas
    STAGES.forEach((s, i) => {
      const on = inn(t, this.tSt[i]! - 0.05, 0.3);
      const k = pop(t, this.tRec + 0.3 + i * 0.15, 0.4);
      at(c, s.x, PY, { s: k * (1 + 0.08 * Math.sin(clamp((t - this.tSt[i]!) / 0.4) * Math.PI)) }, () => {
        c.fillStyle = on > 0.5 ? (i === 2 ? C.verde : C.azul) : C.blanco;
        c.beginPath(); c.arc(0, 0, 74, 0, Math.PI * 2); c.fill();
        ln(c, i === 2 && on > 0.5 ? C.verde : C.azul, 6); c.stroke();
        const ink = on > 0.5 ? C.blanco : C.azul;
        if (i === 0) icon.magnifier(c, 78, ink);
        else if (i === 1) { c.fillStyle = ink; for (let b = 0; b < 3; b++) { c.beginPath(); c.roundRect(-30, -26 + b * 20, 60 - b * 18, 12, 6); c.fill(); } }
        else { ln(c, ink, 9); c.beginPath(); c.moveTo(-26, 2); c.lineTo(-6, 22); c.lineTo(28, -18); c.stroke(); }
      });
      text(c, s.label, s.x, PY + 130, { w: 800, size: 36, col: on > 0.5 ? (i === 2 ? C.verde : C.azul) : C.gris1, align: 'center', alpha: k });
      if (i < 2) text(c, '→', s.x + 130, PY + 128, { w: 800, size: 36, col: C.gris1, align: 'center', alpha: k });
      burst(c, s.x, PY, t, this.tSt[i]! + 0.1, i === 2 ? C.verde : C.amarillo, 110, 10);
    });
    // señales emergentes
    const ek = inn(t, this.tSt[2]! + 0.4, 0.4);
    if (ek > 0) at(c, 900, PY - 150, { a: ek, dy: (1 - ek) * 20 }, () => tag(c, 'Señales emergentes', 28, C.amarillo, C.azul));

    // scan cards apiladas a la derecha
    for (let i = 0; i < 5; i++) {
      const k = pop(t, this.tOrg + i * 0.42, 0.42);
      if (k <= 0) continue;
      const fan = inn(t, this.tScan, 0.5);
      const x = 1620 + (i - 2) * 26 * (1 - fan) + (i - 2) * 10, y = 530 - i * 24 * (1 - fan) + (i - 2) * 95 * fan;
      at(c, x, y + float(t, i, 3, 1.5), { s: k, r: (i - 2) * 0.05 * (1 - fan) }, () => scanCard(c, 300, i, { col: [C.azul, C.morado, C.verde, C.naranja, C.azul][i]! }));
    }
    const sk = pop(t, this.tScan - 0.05, 0.45);
    at(c, 1620, 905, { s: sk, r: -0.02 }, () => tag(c, 'Scan cards', 40, C.azul, C.blanco, { w: 800 }));
    return {};
  }
}
