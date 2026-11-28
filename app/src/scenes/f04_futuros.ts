// 👉 AQUÍ SE REEMPLAZA ESTE CONTENIDO
// ESCENA 4 — Futuros Vivos (fondo azul)
// Voz: "Para cerrarla nace Futuros Vivos, una célula de InnLab, en la Universidad Icesi. No escribe el informe:
// parte de él. Y lo convierte en futuros que se pueden vivir, ver y discutir. De dos maneras."
// "Futuros Vivos" se arma en una tira blanca. Abajo, el flujo: el informe de la célula Foresight → Futuros Vivos.
// Con "vivir", "ver" y "discutir" salen tres stickers; con "dos maneras" llegan dos tarjetas: una máscara
// (1 · vivir) y una pantalla (2 · ver).
import type { Frame, PostOverrides } from '../engine/scene';
import { C, Plate, at, burst, clamp, decor, doodle, doodleArrow, ease, float, hexA, inn, labelPill, outk, pop, pt, ripple, tape, text, tornPaper } from './_kit';
import { informe, mask, screen } from './_fv';

export default class F04 extends Plate {
  tNace = 0; tFV = 0; tInn = 0; tIcesi = 0; tEscribe = 0; tParte = 0; tConv = 0; tVivir = 0; tVer = 0; tDisc = 0; tDos = 0;

  override setup() {
    const S = this.S, L1 = 'Para cerrarla nace', L2 = 'No escribe el informe', L3 = 'Y lo convierte';
    this.prevBg = C.blanco;
    this.tNace = S.word(L1, 'nace').start;
    this.tFV = S.word(L1, 'Futuros').start;
    this.tInn = S.word(L1, 'InnLab').start;
    this.tIcesi = S.word(L1, 'Icesi').start;
    this.tEscribe = S.word(L2, 'escribe').start;
    this.tParte = S.word(L2, 'parte').start;
    this.tConv = S.word(L3, 'convierte').start;
    this.tVivir = S.word(L3, 'vivir').start;
    this.tVer = S.word(L3, 'ver').start;
    this.tDisc = S.word(L3, 'discutir').start;
    this.tDos = S.word(L3, 'dos').start;
  }

  draw(c: CanvasRenderingContext2D, t: number, _f: Frame): PostOverrides {
    c.fillStyle = C.azul; c.fillRect(0, 0, 1920, 1080);
    decor(c, t, true, 401);

    // ---- "Futuros Vivos" (título)
    const tk = ease.outBack(clamp((t - this.tFV + 0.1) / 0.45), 1.5);
    at(c, 960, 165 + float(t, 0, 4, 1.1), { s: tk, r: -0.018 }, () => {
      tornPaper(c, 700, 140, C.blanco, 41, { tear: 9 });
      text(c, 'Futuros Vivos', 0, 34, { w: 800, size: 96, col: C.azul, align: 'center' });
    });
    if (tk >= 1) tape(c, 960 - 320, 105, 120, -0.5, undefined, 42);
    burst(c, 960, 165, t, this.tFV + 0.4, C.amarillo, 420, 14);
    const ik = inn(t, this.tInn, 0.35), ck = inn(t, this.tIcesi, 0.35);
    if (ik > 0) text(c, 'una célula de InnLab', 960 - 30, 290 + (1 - ik) * 16, { w: 600, size: 36, col: hexA(C.blanco, ik), align: 'right' });
    if (ck > 0) text(c, '·  Universidad Icesi', 960 - 10, 290 + (1 - ck) * 16, { w: 600, size: 36, col: hexA(C.blanco, ck) });

    c.save(); c.translate(0, 50); // baja el contenido del medio
    // ---- el flujo: informe (célula Foresight) → Futuros Vivos
    const fOut = outk(t, this.tDos - 0.1, 0.35); // se recoge cuando llegan las dos maneras
    c.save(); c.globalAlpha *= 0.35 + 0.65 * fOut;
    const dk = pop(t, this.tEscribe - 0.1, 0.45);
    at(c, 430, 560 + float(t, 1, 5, 1.2), { s: dk, r: -0.06 }, () => informe(c, 220, 290, { title: 'Informe ACH' }));
    if (dk > 0) labelPill(c, 'célula Foresight', 430, 745, { fill: hexA(C.blanco, 0.16), col: C.blanco, size: 26, alpha: dk });
    // "No escribe el informe": un lápiz tachado sobre el informe
    const nk = pop(t, this.tEscribe + 0.1, 0.4);
    at(c, 560, 440, { s: nk, r: 0.5 }, () => {
      c.fillStyle = C.amarillo; c.fillRect(-12, -70, 24, 120);
      c.fillStyle = C.naranja; c.beginPath(); c.moveTo(-12, 50); c.lineTo(12, 50); c.lineTo(0, 80); c.closePath(); c.fill();
    });
    if (nk > 0) { c.save(); c.strokeStyle = C.naranja; c.lineWidth = 9; c.globalAlpha *= nk; c.beginPath(); c.arc(560, 448, 62, 0, Math.PI * 2); c.moveTo(516, 404); c.lineTo(604, 492); c.stroke(); c.restore(); }
    // "parte de él": flecha al nodo Futuros Vivos
    doodleArrow(c, pt(570, 600), pt(700, 520), pt(800, 580), ease.inOutCubic(clamp((t - this.tParte) / 0.45)), C.amarillo, 8);
    if (t > this.tParte) text(c, 'parte de él', 690, 660, { w: 700, size: 34, col: hexA(C.amarillo, inn(t, this.tParte, 0.35)), align: 'center', italic: true });
    c.restore();

    // nodo Futuros Vivos
    const nodeX = 960, nodeY = 600;
    const vk = pop(t, this.tParte + 0.3, 0.45);
    at(c, nodeX, nodeY + float(t, 2, 5, 1.1), { s: vk }, () => {
      c.fillStyle = C.blanco; c.beginPath(); c.arc(0, 0, 110, 0, Math.PI * 2); c.fill();
      text(c, 'Futuros', 0, -6, { w: 800, size: 38, col: C.azul, align: 'center' });
      text(c, 'Vivos', 0, 36, { w: 800, size: 38, col: C.azul, align: 'center' });
    });
    ripple(c, nodeX, nodeY, t, this.tConv, C.amarillo, 110, 260, 1);

    // ---- vivir, ver, discutir
    const words: [number, string, string, string][] = [[this.tVivir, 'vivir', C.verde, C.blanco], [this.tVer, 'ver', C.amarillo, C.azul], [this.tDisc, 'discutir', C.morado, C.blanco]];
    const sOut = outk(t, this.tDos - 0.1, 0.35);
    words.forEach(([tw, w, bg, ink], i) => {
      const k = pop(t, tw - 0.03, 0.4);
      at(c, 1350 + i * 0, 440 + i * 140 + float(t, i + 3, 4, 1.3), { s: k * (0.6 + 0.4 * sOut), r: (i - 1) * 0.04, a: sOut }, () => {
        tornPaper(c, 300, 100, bg, 43 + i, { tear: 8 });
        text(c, w, 0, 20, { w: 800, size: 56, col: ink, align: 'center' });
      });
      if (sOut > 0) doodleArrow(c, pt(1080, 600), pt(1140, 440 + i * 140), pt(1190, 440 + i * 140), ease.inOutCubic(clamp((t - tw + 0.1) / 0.35)) * sOut, hexA(C.blanco, 0.7), 5);
    });

    // ---- "De dos maneras": dos tarjetas
    const cards: [string, string, (s: number) => void][] = [
      ['1', 'vivir', (s) => mask(c, s, C.blanco, C.morado)],
      ['2', 'ver', (s) => screen(c, s * 1.3, s * 0.85, C.verde)],
    ];
    cards.forEach(([n, label, ic], i) => {
      const k = ease.outBack(clamp((t - this.tDos - i * 0.18) / 0.45), 1.5);
      if (k <= 0) return;
      const x = 1320 + i * 370, y = 640;
      at(c, x, y + float(t, i + 6, 5, 1.2), { s: k, r: i ? 0.03 : -0.03 }, () => {
        tornPaper(c, 320, 380, i ? C.verde : C.morado, 46 + i, { tear: 9 });
        text(c, n, -110, -120, { w: 800, size: 64, col: C.amarillo, align: 'center' });
        at(c, 0, -10, {}, () => ic(150));
        text(c, label, 0, 150, { w: 800, size: 54, col: C.blanco, align: 'center' });
      });
      if (k >= 1) tape(c, x, y - 196, 120, i ? 0.1 : -0.1, undefined, 48 + i);
    });
    c.restore();
    doodle(c, 'spark', 1830, 300, 26, C.amarillo, inn(t, this.tDos + 0.3, 0.4));
    return {};
  }
}
