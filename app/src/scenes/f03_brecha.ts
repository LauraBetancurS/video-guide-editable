// 👉 AQUÍ SE REEMPLAZA ESTE CONTENIDO
// ESCENA 3 — La brecha de última milla (fondo papel) · el dato fuerte del video
// Voz: "Y un futuro que solo leen quince personas no transforma a ciento cincuenta. A esa distancia la llamamos
// la brecha de última milla del foresight."
// Arriba, "15" y "150" con un "≠" que se marca con "no transforma". Abajo, un camino de marcador sale del
// informe y de los 15 líderes hacia las demás personas, pero se corta antes de llegar: una grieta naranja.
// El nombre, "la brecha de última milla del foresight", queda en una tira amarilla.
import type { Frame, PostOverrides } from '../engine/scene';
import { C, Plate, at, burst, clamp, decor, doodle, ease, float, hexA, inn, kinetic, pop, pt, spoken, stampShake, strokeTrim, tape, text, tornPaper, type KWordT } from './_kit';
import { informe, mini, r01 } from './_fv';

const RY = 640; // altura del camino

export default class F03 extends Plate {
  nombre: KWordT[] = [];
  tFut = 0; tQuince = 0; tNo = 0; tTrans = 0; tCiento = 0; tDist = 0; tBrecha = 0; tMilla = 0;

  override setup() {
    const S = this.S, L1 = 'Y un futuro que solo leen', L2 = 'A esa distancia';
    this.prevBg = C.azul;
    const all = spoken(S, L2);
    this.nombre = all.slice(all.findIndex((w) => w.s === 'brecha') - 1); // "la brecha de última milla del foresight."
    this.tFut = S.word(L1, 'futuro').start;
    this.tQuince = S.word(L1, 'quince').start;
    this.tNo = S.word(L1, 'no').start;
    this.tTrans = S.word(L1, 'transforma').start;
    this.tCiento = S.word(L1, 'ciento').start;
    this.tDist = S.word(L2, 'distancia').start;
    this.tBrecha = S.word(L2, 'brecha').start;
    this.tMilla = S.word(L2, 'milla').start;
  }

  draw(c: CanvasRenderingContext2D, t: number, _f: Frame): PostOverrides {
    decor(c, t, false, 301);
    const [sx, sy] = stampShake(t, this.tTrans + 0.15, 8);
    c.save(); c.translate(sx, sy);

    // ---- 15 ≠ 150
    const ak = pop(t, this.tQuince - 0.05, 0.45), bk = pop(t, this.tCiento, 0.45), nk = pop(t, this.tNo, 0.4);
    at(c, 600, 250 + float(t, 0, 5, 1.2), { s: ak, r: -0.04 }, () => {
      tornPaper(c, 300, 200, C.azul, 31, { tear: 9 });
      text(c, '15', 0, 54, { w: 800, size: 150, col: C.blanco, align: 'center' });
      text(c, 'personas', 0, 140, { w: 600, size: 34, col: C.azul, align: 'center' });
    });
    at(c, 960, 250, { s: nk }, () => {
      text(c, '≠', 0, 50, { w: 800, size: 170, col: C.naranja, align: 'center' });
    });
    if (t > this.tTrans) text(c, 'no transforma', 960, 335, { w: 700, size: 34, col: hexA(C.naranja, inn(t, this.tTrans, 0.35)), align: 'center', italic: true });
    at(c, 1330, 250 + float(t, 1, 5, 1.1), { s: bk, r: 0.04 }, () => {
      tornPaper(c, 380, 200, C.blanco, 32, { tear: 9 });
      text(c, '150', 0, 54, { w: 800, size: 150, col: C.azul, align: 'center' });
    });
    if (bk >= 1) tape(c, 1330 + 150, 165, 110, 0.5, undefined, 33);
    if (ak >= 1) tape(c, 600 - 120, 165, 110, -0.5, undefined, 34);

    // ---- el camino: del informe a las personas, y la grieta
    const rk = ease.inOutCubic(clamp((t - this.tFut) / 1.2));
    const gapA = 1230, gapB = 1400;
    c.save(); c.strokeStyle = C.azul; c.lineWidth = 12;
    strokeTrim(c, [pt(330, RY), pt(800, RY - 10), pt(gapA, RY)], rk);
    c.restore();
    c.save(); c.strokeStyle = hexA(C.azul, 0.35); c.lineWidth = 12; c.setLineDash([4, 26]);
    strokeTrim(c, [pt(gapB, RY), pt(1700, RY + 6)], ease.inOutCubic(clamp((t - this.tCiento) / 0.6)));
    c.setLineDash([]); c.restore();
    // grieta naranja que se abre con "distancia"
    const gk = ease.outCubic(clamp((t - this.tDist) / 0.5));
    if (gk > 0) {
      c.save(); c.fillStyle = hexA(C.naranja, 0.9);
      c.beginPath();
      const mid = (gapA + gapB) / 2, hw = ((gapB - gapA) / 2) * gk;
      for (let i = 0; i <= 8; i++) c.lineTo(mid - hw + (r01(i, 4) - 0.5) * 14, RY - 46 + i * 11.5);
      for (let i = 8; i >= 0; i--) c.lineTo(mid + hw + (r01(i, 5) - 0.5) * 14, RY - 46 + i * 11.5);
      c.closePath(); c.fill(); c.restore();
      text(c, 'la última milla', (gapA + gapB) / 2, RY + 92, { w: 700, size: 30, col: hexA(C.naranja, gk), align: 'center' });
    }
    // el informe y los 15 líderes (izquierda)
    at(c, 260, RY - 30 + float(t, 2, 4, 1.2), { s: pop(t, this.tFut - 0.2, 0.45), r: -0.07 }, () => informe(c, 150, 200, { title: 'Informe ACH' }));
    for (let i = 0; i < 15; i++) {
      const x = 430 + (i % 5) * 52, y = RY - 140 + Math.floor(i / 5) * 48;
      at(c, x, y + float(t, i, 2, 1.4), { s: pop(t, this.tQuince + i * 0.025, 0.35) }, () => mini(c, 40, C.azul));
    }
    // las demás personas (derecha, en gris: el futuro no les llega)
    for (let i = 0; i < 30; i++) {
      const x = 1450 + (i % 6) * 56 + (Math.floor(i / 6) % 2) * 28, y = RY - 210 + Math.floor(i / 6) * 46;
      at(c, x, y + float(t, i + 3, 2, 1.4), { s: pop(t, this.tCiento + i * 0.012, 0.35) }, () => mini(c, 40, C.gris1));
    }
    if (t > this.tCiento + 0.3) text(c, '+ 135 más', 1610, RY + 92, { w: 600, size: 28, col: hexA(C.gris1, inn(t, this.tCiento + 0.3)), align: 'center' });

    // ---- "la brecha de última milla del foresight"
    const tk = ease.outBack(clamp((t - this.nombre[0]!.at + 0.15) / 0.4), 1.4);
    if (tk > 0) {
      at(c, 1060, 870, { s: tk, r: -0.012 }, () => tornPaper(c, 1180, 130, C.amarillo, 35, { tear: 9 }));
      kinetic(c, t, this.nombre, 1060, 892, { w: 800, size: 56, col: C.azul, align: 'center' });
      burst(c, 1640, 860, t, this.tMilla + 0.2, C.naranja, 120, 9);
    }
    doodle(c, 'star', 1800, 140, 28, C.naranja, inn(t, this.tBrecha + 0.4, 0.5));
    c.restore();
    return {};
  }
}
