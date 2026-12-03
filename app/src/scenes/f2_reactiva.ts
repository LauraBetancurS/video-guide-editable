// 👉 AQUÍ SE REEMPLAZA ESTE CONTENIDO
// ESCENA 2 — Qué es la energía reactiva (planta industrial con velo oscuro)
// Voz: "Se llama energía reactiva. La generan los motores, los compresores y los hornos de su planta.
// No hace trabajo útil, pero se paga."
// Planta en penumbra con zoom lento. "Energía reactiva" entra con BlurText; "motores", "compresores" y
// "hornos" aparecen como etiquetas sobre cada máquina cuando la voz las nombra. Cierra con
// "No hace trabajo útil, pero se paga." (la segunda parte en lima).
import type { Frame, PostOverrides } from '../engine/scene';
import { F, FuPlate, blurText, compresor, corners, drift, ein, fe, ft, horno, motor, naveFondo, photo, rgba, secLabel, words, type BW } from './_fu';

export default class F2 extends FuPlate {
  head: BW[] = []; no: BW[] = []; pero: BW[] = [];
  tSe = 0; tMot = 0; tComp = 0; tHor = 0; tNo = 0;

  override setup() {
    const S = this.S, L1 = 'Se llama energía reactiva', L2 = 'La generan los motores', L3 = 'No hace trabajo útil';
    this.tSe = S.line(L1).start;
    const tEn = S.word(L1, 'energía').start, tRe = S.word(L1, 'reactiva').start;
    this.head = [{ s: 'Energía', at: tEn, w: 500, col: F.hueso }, { s: 'reactiva', at: tRe, w: 500, col: F.lima }];
    this.tMot = S.word(L2, 'motores').start;
    this.tComp = S.word(L2, 'compresores').start;
    this.tHor = S.word(L2, 'hornos').start;
    this.tNo = S.line(L3).start;
    this.no = words(S, L3, 'No', 'útil,', F.hueso);
    this.pero = words(S, L3, 'pero', 'paga.', F.lima);
  }

  draw(c: CanvasRenderingContext2D, t: number, _f: Frame): PostOverrides {
    const t0 = this.ctx.start;
    const z = 1.08 - 0.08 * fe((t - t0) / 1.8) + 0.03 * fe((t - t0 - 1.8) / 7);
    photo(c, {
      zoom: z, fx: 0.7, fy: 0.6, veil: 'left', im: null, // las máquinas siempre ilustradas
      fallback: () => {
        naveFondo(c, t);
        motor(c, 1010, 930, 1.05, t);
        compresor(c, 1370, 930, 0.95, t);
        horno(c, 1690, 930, 0.95, t);
      },
    });
    corners(c, 96, 72, 1728, 936, { alpha: 0.6 * ein(t, t0, 0.8) });

    // ---- etiquetas sobre cada máquina, con una línea fina hasta ella
    const label = (s: string, x: number, y: number, ty: number, at: number, i: number) => {
      const k = ein(t, at - 0.05, 0.7);
      if (k <= 0) return;
      const yy = y + drift(t, i, 2.5);
      c.save(); c.globalAlpha = k;
      c.strokeStyle = rgba(F.hueso, 0.6); c.lineWidth = 1.5;
      c.beginPath(); c.moveTo(x, yy + 18); c.lineTo(x, yy + 18 + (ty - yy - 18) * k); c.stroke();
      c.fillStyle = F.lima; c.beginPath(); c.arc(x, ty, 6, 0, Math.PI * 2); c.fill();
      c.restore();
      c.save(); if (k < 1) c.filter = `blur(${(6 * (1 - k)).toFixed(2)}px)`;
      c.globalAlpha = k;
      c.translate(0, -30 * (1 - k));
      c.fillStyle = 'rgba(20,20,20,0.78)'; c.fillRect(x - 20, yy - 40, 300, 60);
      secLabel(c, s, x, yy, { dark: true });
      c.restore();
    };
    label('Motores', 900, 600, 760, this.tMot, 0);
    label('Compresores', 1290, 400, 520, this.tComp, 1);
    label('Hornos', 1600, 440, 600, this.tHor, 2);

    // ---- texto a la izquierda
    secLabel(c, 'Qué es', 96, 210, { dark: true, alpha: ein(t, this.tSe - 0.1, 0.6) });
    blurText(c, t, this.head, 96, 380 + drift(t, 3, 2), { size: 120, ls: -0.045, maxW: 760, lh: 1.0, alpha: 1 - 0.35 * ein(t, this.tNo, 0.5) });
    blurText(c, t, this.no, 96, 700 + drift(t, 4, 2), { size: 66, maxW: 760 });
    blurText(c, t, this.pero, 96, 780 + drift(t, 4, 2), { size: 66, maxW: 760 });
    void ft;
    return {};
  }
}
