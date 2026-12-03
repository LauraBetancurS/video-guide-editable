// 👉 AQUÍ SE REEMPLAZA ESTE CONTENIDO
// ESCENA 6 — La instalación (foto con velo oscuro)
// Voz: "Si le conviene, un ingeniero visita su planta e instalamos el banco de condensadores exacto.
// Sin inversión inicial: el equipo se paga con el mismo ahorro."
// La foto del ingeniero junto al banco de condensadores (app/public/fotos/banner.jpg; si no está, el banco
// ilustrado), con zoom lento hacia el tablero que pasa de "0,80" a "0,99 FP". A la izquierda:
// "un ingeniero visita su planta" y luego "Sin inversión inicial" + "Se paga con su ahorro" (en lima).
import type { Frame, PostOverrides } from '../engine/scene';
import { F, FuPlate, bancoCondensadores, blurText, corners, drift, ein, fe, ft, gridPanel, hasBanner, naveFondo, photo, rise, secLabel, tag, words, type BW } from './_fu';

export default class F6 extends FuPlate {
  ing: BW[] = []; sin: BW[] = []; paga: BW[] = [];
  tSi = 0; tBanco = 0; tExacto = 0; tSin = 0; tPaga = 0;

  override setup() {
    const S = this.S, L1 = 'Si le conviene', L2 = 'Sin inversión inicial';
    this.tSi = S.line(L1).start;
    this.ing = words(S, L1, 'un', 'planta', F.hueso);
    this.ing[0]!.s = 'Un';
    this.tBanco = S.word(L1, 'banco').start;
    this.tExacto = S.word(L1, 'exacto').start;
    this.tSin = S.line(L2).start;
    this.sin = words(S, L2, 'Sin', 'inicial:', F.hueso).map((w) => ({ ...w, s: w.s.replace(':', '') }));
    this.tPaga = S.word(L2, 'paga').start;
    const tSe = S.word(L2, 'se').start, tSu = S.word(L2, 'mismo').start, tAh = S.word(L2, 'ahorro').start;
    this.paga = [{ s: 'Se', at: tSe }, { s: 'paga', at: this.tPaga }, { s: 'con', at: this.tPaga + 0.2 }, { s: 'su', at: tSu }, { s: 'ahorro', at: tAh }].map((w) => ({ ...w, col: F.lima }));
  }

  draw(c: CanvasRenderingContext2D, t: number, _f: Frame): PostOverrides {
    const t0 = this.ctx.start;
    // valor del tablero: de 0,80 a 0,99 después de instalar
    const fpK = fe((t - this.tExacto) / 0.9);
    const fp = (0.8 + 0.19 * fpK).toFixed(2).replace('.', ',');
    const z = 1.08 - 0.08 * fe((t - t0) / 1.8) + 0.16 * fe((t - this.tBanco + 0.5) / 4.5);
    photo(c, {
      zoom: z, fx: 0.74, fy: 0.33, veil: 'left',
      fallback: () => { naveFondo(c, t); bancoCondensadores(c, 1490, 1010, 1.2, t, fp); },
    });
    corners(c, 96, 72, 1728, 936, { alpha: 0.6 * ein(t, t0, 0.8) });

    // ---- panel de cifras sobre la foto
    // sin foto, el tablero ilustrado ya muestra el FP: la etiqueta va a la izquierda
    if (!hasBanner()) rise(c, t, this.tBanco - 0.1, () => tag(c, 'Banco de condensadores exacto', 96, 480, { col: F.lima }), { dy: 16 });
    if (hasBanner()) rise(c, t, this.tBanco - 0.1, () => {
      const x = 1380, y = 640;
      gridPanel(c, x, y, 444, 210);
      tag(c, 'Banco de condensadores', x + 32, y + 56, { size: 20 });
      tag(c, 'Factor de potencia', x + 32, y + 104, { size: 18, col: F.grisClaro });
      ft(c, fp, x + 32, y + 178, { w: 400, size: 84, col: fpK > 0.95 ? F.lima : F.hueso, ls: -0.045 });
    });

    // ---- texto a la izquierda
    secLabel(c, 'Instalación', 96, 170, { dark: true, alpha: ein(t, this.tSi - 0.1, 0.6) });
    const dim = 1 - 0.45 * ein(t, this.tSin, 0.5);
    blurText(c, t, this.ing, 96, 300 + drift(t, 0, 2), { size: 76, maxW: 760, alpha: dim });
    blurText(c, t, this.sin, 96, 650 + drift(t, 1, 2), { size: 88, maxW: 900, ls: -0.045 });
    blurText(c, t, this.paga, 96, 752 + drift(t, 1, 2), { size: 88, maxW: 1000, ls: -0.045 });
    return {};
  }
}
