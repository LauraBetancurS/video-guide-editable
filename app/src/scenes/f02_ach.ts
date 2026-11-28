// 👉 AQUÍ SE REEMPLAZA ESTE CONTENIDO
// ESCENA 2 — ACH (fondo azul)
// Voz: "Eso pasa en ACH, el operador que conecta a los bancos para que el dinero se mueva en Colombia. Los pagos
// inmediatos y Bre-B están cambiando su juego. Pero de sus cerca de ciento cincuenta colaboradores, el informe
// de foresight llega, sobre todo, a unos quince líderes."
// Parte 1: ACH en el centro de una red de bancos; las monedas viajan por las líneas y se aceleran con "Pagos
// inmediatos" y "Bre-B". Parte 2 (con "Pero"): la red se va y aparecen ~150 personas (15 × 10). El informe llega
// solo a la fila de arriba: ~15 líderes, en amarillo.
import type { Frame, PostOverrides } from '../engine/scene';
import { C, Plate, at, burst, clamp, decor, doodleArrow, ease, float, hexA, inn, kinetic, labelPill, outk, pop, pt, ripple, spoken, text, tornPaper, type KWordT } from './_kit';
import { bank, coin, informe, mini } from './_fv';

const CX = 960, CY = 590, R = 330;
const COLS = 15, ROWS = 10, GX = 60, GY = 56, X0 = 960 - ((COLS - 1) * GX) / 2, Y0 = 340;

export default class F02 extends Plate {
  sub: KWordT[] = [];
  tACH = 0; tBancos = 0; tDinero = 0; tCol = 0; tInm = 0; tBreB = 0; tCamb = 0;
  tPero = 0; tCiento = 0; tColab = 0; tInf = 0; tLlega = 0; tQuince = 0; tLideres = 0;

  override setup() {
    const S = this.S, L1 = 'Eso pasa en ACH', L2 = 'Los pagos inmediatos', L3 = 'Pero de sus cerca';
    this.prevBg = C.blanco;
    this.sub = spoken(S, L1, 'el', 'bancos');
    this.tACH = S.word(L1, 'ACH').start;
    this.tBancos = S.word(L1, 'bancos').start;
    this.tDinero = S.word(L1, 'dinero').start;
    this.tCol = S.word(L1, 'Colombia').start;
    this.tInm = S.word(L2, 'inmediatos').start;
    this.tBreB = S.word(L2, 'Bre-B').start;
    this.tCamb = S.word(L2, 'cambiando').start;
    this.tPero = S.word(L3, 'Pero').start;
    this.tCiento = S.word(L3, 'ciento').start;
    this.tColab = S.word(L3, 'colaboradores').start;
    this.tInf = S.word(L3, 'informe').start;
    this.tLlega = S.word(L3, 'llega').start;
    this.tQuince = S.word(L3, 'quince').start;
    this.tLideres = S.word(L3, 'líderes').start;
  }

  draw(c: CanvasRenderingContext2D, t: number, _f: Frame): PostOverrides {
    c.fillStyle = C.azul; c.fillRect(0, 0, 1920, 1080);
    decor(c, t, true, 201);
    const p1 = outk(t, this.tPero - 0.1, 0.4); // la red se va con "Pero"

    if (p1 > 0) {
      c.save(); c.globalAlpha *= p1;
      // ---- titular: "ACH · el operador que conecta a los bancos"
      at(c, 960, 140, { s: pop(t, this.tACH - 0.05, 0.45), r: -0.02 }, () => {
        tornPaper(c, 300, 120, C.blanco, 21, { tear: 8 });
        text(c, 'ACH', 0, 30, { w: 800, size: 88, col: C.azul, align: 'center' });
      });
      kinetic(c, t, this.sub, 960, 262, { w: 600, size: 44, col: C.blanco, align: 'center' });

      // ---- la red: bancos alrededor de ACH
      const n = 6, speed = 0.45 + 0.9 * inn(t, this.tInm, 0.6);
      for (let i = 0; i < n; i++) {
        const a = -Math.PI / 2 + Math.PI / 6 + (i * Math.PI * 2) / n;
        const bx = CX + Math.cos(a) * R * 1.35, by = CY + 60 + Math.sin(a) * R * 0.78;
        const lk = ease.inOutCubic(clamp((t - this.tBancos - i * 0.06) / 0.35));
        if (lk > 0) {
          c.save(); c.strokeStyle = hexA(C.blanco, 0.45); c.lineWidth = 5; c.setLineDash([14, 12]);
          c.beginPath(); c.moveTo(CX, CY + 60); c.lineTo(CX + (bx - CX) * lk, CY + 60 + (by - CY - 60) * lk); c.stroke();
          c.setLineDash([]); c.restore();
        }
        // monedas viajando (ida y vuelta) desde "dinero"
        if (t > this.tDinero) {
          for (let j = 0; j < 2; j++) {
            const u = (((t - this.tDinero) * speed + j * 0.5 + i * 0.17) % 1);
            const k = j ? u : 1 - u;
            const ck = inn(t, this.tDinero + i * 0.05, 0.3);
            at(c, CX + (bx - CX) * k, CY + 60 + (by - CY - 60) * k, { s: ck }, () => coin(c, 16));
          }
        }
        const bk = pop(t, this.tBancos + i * 0.06, 0.45);
        at(c, bx, by + float(t, i, 4, 1.2), { s: bk }, () => {
          c.fillStyle = hexA(C.blanco, 0.14); c.beginPath(); c.arc(0, 0, 58, 0, Math.PI * 2); c.fill();
          bank(c, 70, C.blanco);
        });
      }
      // ACH al centro
      at(c, CX, CY + 60 + float(t, 9, 4, 1), { s: pop(t, this.tACH + 0.1, 0.5) }, () => {
        c.fillStyle = C.blanco; c.beginPath(); c.arc(0, 0, 88, 0, Math.PI * 2); c.fill();
        text(c, 'ACH', 0, 18, { w: 800, size: 54, col: C.azul, align: 'center' });
      });
      ripple(c, CX, CY + 60, t, this.tDinero, C.amarillo, 90, 220, 1);
      // "Colombia"
      labelPill(c, 'Colombia', CX, CY + 60 + 150, { fill: C.amarillo, col: C.azul, size: 30, alpha: inn(t, this.tCol, 0.35) });
      // "Pagos inmediatos" y "Bre-B"
      const ik = pop(t, this.tInm - 0.05, 0.45), bk = pop(t, this.tBreB, 0.45);
      at(c, 1660, 400 + float(t, 3, 5, 1.3), { s: ik, r: 0.04 }, () => { tornPaper(c, 430, 100, C.verde, 22, { tear: 8 }); text(c, 'Pagos inmediatos', 0, 16, { w: 800, size: 40, col: C.blanco, align: 'center' }); });
      at(c, 1680, 530 + float(t, 4, 5, 1.2), { s: bk, r: -0.04 }, () => { tornPaper(c, 230, 100, C.amarillo, 23, { tear: 8 }); text(c, 'Bre-B', 0, 18, { w: 800, size: 52, col: C.azul, align: 'center' }); });
      burst(c, 1680, 530, t, this.tBreB + 0.3, C.amarillo, 150, 10);
      if (t > this.tCamb) text(c, 'están cambiando su juego', 1680, 640, { w: 600, size: 30, col: hexA(C.blanco, 0.9 * inn(t, this.tCamb, 0.4)), align: 'center', italic: true });
      c.restore();
    }

    // ---- parte 2: ~150 colaboradores, ~15 líderes
    if (t > this.tPero) {
      const gk = inn(t, this.tCiento - 0.1, 0.4);
      kinetic(c, t, spoken(this.S, 'Pero de sus cerca', 'cerca', 'colaboradores,'), 960, 160, { w: 700, size: 52, col: C.blanco, align: 'center' });
      for (let r = 0; r < ROWS; r++) for (let col = 0; col < COLS; col++) {
        const i = r * COLS + col;
        const ap = clamp((t - this.tCiento - i * 0.006) / 0.3);
        if (ap <= 0) continue;
        const lead = r === 0;
        const lit = lead ? inn(t, this.tQuince + col * 0.03, 0.3) : 0;
        const fade = lead ? 1 : 1 - 0.45 * inn(t, this.tLlega, 0.5);
        const x = X0 + col * GX, y = Y0 + r * GY + (lead ? -24 : 0) + float(t, i, 2, 1.4);
        at(c, x, y, { s: ease.outBack(ap, 1.5) * (1 + 0.18 * lit), a: fade }, () => mini(c, 46, lit > 0 ? (lit >= 1 ? C.amarillo : hexA(C.amarillo, 0.5 + 0.5 * lit)) : hexA(C.blanco, 0.72)));
      }
      // el informe llega a la fila de arriba
      const ik = pop(t, this.tInf - 0.05, 0.45);
      at(c, 250, 380 + float(t, 2, 5, 1.2), { s: ik, r: -0.08 }, () => informe(c, 170, 230, { title: 'Informe ACH' }));
      doodleArrow(c, pt(345, 330), pt(400, 270), pt(470, 300), ease.inOutCubic(clamp((t - this.tLlega) / 0.45)), C.amarillo, 7);
      // etiquetas
      if (gk > 0) labelPill(c, '~150 colaboradores', 960, 930, { fill: hexA(C.blanco, 0.16), col: C.blanco, size: 34, alpha: gk });
      const qk = pop(t, this.tQuince, 0.45);
      at(c, 1700, 316 + float(t, 6, 4, 1.3), { s: qk, r: 0.04 }, () => {
        tornPaper(c, 300, 110, C.amarillo, 24, { tear: 8 });
        text(c, '~15 líderes', 0, 18, { w: 800, size: 48, col: C.azul, align: 'center' });
      });
      burst(c, 960, 316, t, this.tLideres, C.amarillo, 480, 16);
    }
    return {};
  }
}
