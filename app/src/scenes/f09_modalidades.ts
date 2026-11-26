// 👉 AQUÍ SE REEMPLAZA ESTE CONTENIDO
// ESCENA 9 — Dos modalidades (pantalla dividida)
// Voz: "Ofrecemos dos modalidades: Radar Trimestral, con inteligencia estratégica por industria, y Foresight a
// Medida, que responde a los desafíos particulares de cada organización."
// Izquierda (azul): Radar Trimestral, con un radar que barre y tres reportes sectoriales en abanico.
// Derecha (blanco): Foresight a Medida, con una diana y un reporte personalizado "A medida".
import type { Frame, PostOverrides } from '../engine/scene';
import { C, Plate, at, burst, clamp, decor, ease, float, inn, measureText, pop, text } from './_kit';
import { cover, iconRadar, iconTarget, tag } from './_foresight';

export default class F09 extends Plate {
  tDos = 0; tRad = 0; tInd = 0; tFor = 0; tMed = 0; tDes = 0; tOrg = 0;

  override setup() {
    const S = this.S, L = 'Ofrecemos dos modalidades';
    this.prevBg = C.azul;
    this.tDos = S.word(L, 'dos').start;
    this.tRad = S.word(L, 'Radar').start;
    this.tInd = S.word(L, 'industria').start;
    this.tFor = S.word(L, 'Foresight').start;
    this.tMed = S.word(L, 'Medida').start;
    this.tDes = S.word(L, 'desafíos').start;
    this.tOrg = S.word(L, 'organización').start;
  }

  draw(c: CanvasRenderingContext2D, t: number, _f: Frame): PostOverrides {
    // panel azul que entra desde la izquierda
    const sp = ease.inOutCubic(clamp((t - this.tDos + 0.2) / 0.6));
    c.fillStyle = C.azul; c.fillRect(0, 0, 960 * sp, 1080);
    decor(c, t, false, 91, 0.7);
    // título central
    const hk = pop(t, this.tDos - 0.1, 0.4);
    at(c, 960, 110, { s: hk }, () => tag(c, 'Dos modalidades', 32, C.amarillo, C.azul, { w: 800 }));

    // ---- Radar Trimestral
    const rk = inn(t, this.tRad - 0.08, 0.4);
    if (rk > 0) {
      at(c, 480, 260, { a: rk, dy: (1 - rk) * 24 }, () => {
        const w = measureText(c, 'Radar Trimestral', 800, 62), x0 = -(w + 110) / 2;
        at(c, x0 + 42, -20, {}, () => iconRadar(c, 84, C.amarillo, t));
        text(c, 'Radar Trimestral', x0 + 110, 0, { w: 800, size: 62, col: C.blanco });
      });
    }
    const covers: [string, string, string][] = [['Business Model Innovation', 'Radar trimestral', C.blanco], ['Agrotech', 'Radar trimestral', C.verde], ['Fintech', 'Radar trimestral', C.morado]];
    covers.forEach(([ti, sub, col], i) => {
      const k = pop(t, this.tRad + 0.35 + i * 0.25, 0.45);
      at(c, 480 + (i - 1) * 230, 560 + Math.abs(i - 1) * 30 + float(t, i, 5, 1.3), { s: k, r: (i - 1) * 0.12 }, () =>
        cover(c, 220, ti, sub, col, { ink: col === C.blanco ? C.azul : C.blanco, seed: i + 2 }));
    });
    const ik = pop(t, this.tInd - 0.05, 0.4);
    at(c, 480, 860, { s: ik }, () => tag(c, 'Por industria', 34, C.blanco, C.azul, { w: 800 }));

    // ---- Foresight a Medida
    const fk = inn(t, this.tFor - 0.08, 0.4);
    if (fk > 0) {
      at(c, 1440, 260, { a: fk, dy: (1 - fk) * 24 }, () => {
        const w = measureText(c, 'Foresight a Medida', 800, 62), x0 = -(w + 110) / 2;
        at(c, x0 + 42, -20, {}, () => iconTarget(c, 84, C.azul));
        text(c, 'Foresight a Medida', x0 + 110, 0, { w: 800, size: 62, col: C.azul });
      });
    }
    const mk = pop(t, this.tMed + 0.1, 0.5);
    at(c, 1440, 570 + float(t, 4, 5, 1.2), { s: mk, r: 0.03 }, () => cover(c, 270, 'Tu organización', 'Foresight a medida', C.azul, { badge: 'A medida', seed: 6 }));
    burst(c, 1440, 570, t, this.tMed + 0.5, C.amarillo, 200, 12);
    // desafíos que apuntan al reporte
    for (let i = 0; i < 3; i++) {
      const k = pop(t, this.tDes + i * 0.15, 0.4);
      const ys = [400, 560, 720];
      at(c, i === 1 ? 1760 : 1700, ys[i]! + float(t, i + 6, 4, 1.5), { s: k }, () => {
        c.fillStyle = C.blanco; c.strokeStyle = C.azul; c.lineWidth = 4;
        c.beginPath(); c.arc(0, 0, 36, 0, Math.PI * 2); c.fill(); c.stroke();
        text(c, '?', 0, 14, { w: 800, size: 40, col: C.azul, align: 'center' });
      });
    }
    const ok = pop(t, this.tOrg - 0.05, 0.4);
    at(c, 1440, 860, { s: ok }, () => tag(c, 'Cada organización', 34, C.azul, C.blanco, { w: 800 }));
    return {};
  }
}
