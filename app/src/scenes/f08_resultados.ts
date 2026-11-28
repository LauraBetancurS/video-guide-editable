// 👉 AQUÍ SE REEMPLAZA ESTE CONTENIDO
// ESCENA 8 — Resultados del semestre (fondo azul)
// Voz: "¿El resultado de este semestre? Un método diseñado, su aplicación a un escenario real, un protocolo de
// validación con tres instrumentos, una biblioteca de videos y una plantilla con su tutorial. Además, una primera
// muestra ante ejecutivos de ACH en Bogotá, que despertó interés."
// La pregunta arriba. Cinco notas se clavan en un tablero, cada una con su check verde, en la palabra que la
// nombra. Debajo de la del protocolo asoman los tres instrumentos. Al final, un pin en Bogotá: "primera muestra
// ante ejecutivos de ACH", con destellos en "interés".
import type { Frame, PostOverrides } from '../engine/scene';
import { C, Plate, at, burst, clamp, decor, doodle, ease, float, hexA, icon, inn, kinetic, labelPill, pop, spoken, tape, text, tornPaper, type KWordT } from './_kit';

const NOTES: { q: string; title: string; sub: string; x: number; y: number }[] = [
  { q: 'método', title: 'Un método', sub: 'diseñado: STAGE', x: 470, y: 440 },
  { q: 'aplicación', title: 'Su aplicación', sub: 'a un escenario real', x: 960, y: 440 },
  { q: 'protocolo', title: 'Protocolo', sub: 'de validación', x: 1450, y: 440 },
  { q: 'biblioteca', title: 'Biblioteca', sub: 'de videos', x: 700, y: 700 },
  { q: 'plantilla', title: 'Plantilla', sub: 'con su tutorial', x: 1220, y: 700 },
];
const INSTR = ['Mapa de Postura', 'Cápsula del Futuro', 'Huella de Participación'];

export default class F08 extends Plate {
  q: KWordT[] = [];
  tN: number[] = [];
  tTres = 0; tAdem = 0; tMuestra = 0; tEjec = 0; tBog = 0; tInt = 0;

  override setup() {
    const S = this.S, L2 = 'Un método diseñado', L3 = 'Además, una primera';
    this.prevBg = C.blanco;
    this.q = spoken(S, 'El resultado de este semestre');
    this.tN = NOTES.map((n) => S.word(L2, n.q).start);
    this.tTres = S.word(L2, 'tres').start;
    this.tAdem = S.word(L3, 'Además').start;
    this.tMuestra = S.word(L3, 'muestra').start;
    this.tEjec = S.word(L3, 'ejecutivos').start;
    this.tBog = S.word(L3, 'Bogotá').start;
    this.tInt = S.word(L3, 'interés').start;
  }

  draw(c: CanvasRenderingContext2D, t: number, _f: Frame): PostOverrides {
    c.fillStyle = C.azul; c.fillRect(0, 0, 1920, 1080);
    decor(c, t, true, 801);
    kinetic(c, t, this.q, 960, 170, { w: 800, size: 64, col: C.blanco, align: 'center' });

    // ---- las cinco notas
    const shrink = ease.inOutCubic(clamp((t - this.tAdem + 0.1) / 0.5)); // se apartan un poco para Bogotá
    NOTES.forEach((n, i) => {
      const k = ease.outBack(clamp((t - this.tN[i]! + 0.05) / 0.42), 1.6);
      if (k <= 0) return;
      const y = n.y - 90 * shrink;
      at(c, n.x, y + float(t, i, 4, 1.2), { s: k * (1 - 0.1 * shrink), r: (i % 2 ? 1 : -1) * 0.03 }, () => {
        tornPaper(c, 420, 170, C.blanco, 81 + i, { tear: 8 });
        text(c, n.title, -150, -6, { w: 800, size: 44, col: C.azul });
        text(c, n.sub, -150, 42, { w: 500, size: 28, col: C.gris1 });
        at(c, -180, -10, { s: pop(t, this.tN[i]! + 0.25, 0.35) }, () => icon.check(c, 22, C.verde));
      });
      if (k >= 1) tape(c, n.x, y - 88, 100, (i % 2 ? 0.1 : -0.1), undefined, 86 + i);
    });
    // los tres instrumentos, como mini stickers bajo el protocolo
    INSTR.forEach((s, i) => {
      const k = pop(t, this.tTres + 0.15 + i * 0.15, 0.35);
      if (k <= 0) return;
      labelPill(c, s, 1650, 620 + i * 56 - 90 * shrink, { fill: i === 0 ? C.amarillo : i === 1 ? C.verde : C.morado, col: i === 0 ? C.azul : C.blanco, size: 22, alpha: k });
    });
    if (t > this.tTres) text(c, '3 instrumentos', 1650, 575 - 90 * shrink, { w: 700, size: 24, col: hexA(C.blanco, 0.85 * inn(t, this.tTres, 0.3)), align: 'center' });

    // ---- Bogotá
    const bk = ease.outBack(clamp((t - this.tMuestra + 0.1) / 0.45), 1.4);
    if (bk > 0) {
      at(c, 1040, 880 + float(t, 7, 4, 1.2), { s: bk, r: -0.015 }, () => {
        tornPaper(c, 1100, 140, C.amarillo, 89, { tear: 9 });
        text(c, 'Además: una primera muestra', -90, -8, { w: 800, size: 40, col: C.azul, align: 'center' });
        const ek = inn(t, this.tEjec, 0.3);
        text(c, 'ante ejecutivos de ACH en Bogotá', -90, 40, { w: 600, size: 32, col: hexA(C.azul, ek), align: 'center' });
      });
      const pk = pop(t, this.tBog, 0.45);
      at(c, 1700, 880 + float(t, 8, 5, 1.4), { s: pk }, () => icon.pin(c, 110, C.naranja, true));
      const ik = pop(t, this.tInt, 0.4);
      at(c, 1730, 760, { s: ik, r: 0.08 }, () => labelPill(c, 'despertó interés', 0, 0, { fill: C.blanco, col: C.azul, size: 28 }));
      burst(c, 1730, 760, t, this.tInt + 0.2, C.amarillo, 170, 12);
      doodle(c, 'star', 1850, 700, 24, C.amarillo, inn(t, this.tInt + 0.3, 0.4));
    }
    return {};
  }
}
