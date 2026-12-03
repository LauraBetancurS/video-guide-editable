// 👉 AQUÍ SE REEMPLAZA ESTE CONTENIDO
// ESCENA 9 — Cierre (fondo negro, centrado)
// Voz: "FactorUno. Lo que medimos es lo que usted deja de pagar. ¿Cuánto está perdiendo su empresa?
// Haga hoy su diagnóstico gratis."
// Los anillos del medidor giran muy lento detrás. Aparece el logo; "Lo que medimos es lo que usted deja de
// pagar" (final en lima); luego "¿Cuánto está perdiendo su empresa?", el botón "Diagnóstico gratis" y la web.
// Cuando termina la voz, abajo y en pequeño: el crédito del equipo con el logo de Icesi.
import type { Frame, PostOverrides } from '../engine/scene';
import { FACTORUNO } from '../video.config';
import { loadLogos } from './_kit';
import { F, FuPlate, blurText, button, corners, drift, ein, eout, fe, fw, ft, logoFU, rings, rise, tag, words, type BW } from './_fu';

export default class F9 extends FuPlate {
  logos: (HTMLImageElement | null)[] = [];
  med: BW[] = []; deja: BW[] = []; cuanto: BW[] = []; emp: BW[] = [];
  tFU = 0; tCuanto = 0; tDiag = 0; tEnd = 0;
  override async load() { this.logos = await loadLogos(); }

  override setup() {
    const S = this.S, L2 = 'Lo que medimos', L3 = '¿Cuánto está perdiendo', L4 = 'Haga hoy su diagnóstico';
    this.tFU = S.line('FactorUno.', 1).start;
    this.med = words(S, L2, 'Lo', 'usted', F.hueso);
    this.deja = words(S, L2, 'deja', 'pagar.', F.lima);
    this.cuanto = words(S, L3, '¿Cuánto', 'perdiendo', F.hueso);
    this.emp = words(S, L3, 'su', 'empresa?', F.lima);
    this.tCuanto = S.line(L3).start;
    this.tDiag = S.word(L4, 'diagnóstico').start;
    this.tEnd = S.line(L4).end;
  }

  draw(c: CanvasRenderingContext2D, t: number, _f: Frame): PostOverrides {
    const t0 = this.ctx.start;
    c.fillStyle = F.negro; c.fillRect(0, 0, 1920, 1080);
    rings(c, 960, 560, t, { alpha: ein(t, t0, 1.4) });
    corners(c, 96, 72, 1728, 936, { alpha: 0.5 * ein(t, t0, 0.8) });

    // logo
    rise(c, t, this.tFU - 0.2, () => logoFU(c, 960, 170, 76, { align: 'center' }));

    // "Lo que medimos es lo que usted deja de pagar." — sale cuando llega la pregunta
    const out1 = eout(t, this.tCuanto - 0.35, 0.4);
    if (out1 > 0) {
      c.save(); c.globalAlpha = out1; if (out1 < 1) c.filter = `blur(${(6 * (1 - out1)).toFixed(2)}px)`;
      blurText(c, t, this.med, 960, 470 + drift(t, 0, 2), { size: 88, align: 'center' });
      blurText(c, t, this.deja, 960, 570 + drift(t, 0, 2), { size: 88, align: 'center' });
      c.restore();
    }
    // la pregunta
    blurText(c, t, this.cuanto, 960, 450 + drift(t, 1, 2), { size: 104, align: 'center', ls: -0.045 });
    blurText(c, t, this.emp, 960, 560 + drift(t, 1, 2), { size: 104, align: 'center', ls: -0.045 });

    // botón y web
    rise(c, t, this.tDiag - 0.15, () => {
      const w = fw(c, 'Diagnóstico gratis', 500, 34) + 160;
      button(c, 'Diagnóstico gratis', 960 - w / 2, 650, { size: 34, h: 92, w, arrowDx: 6 * Math.max(0, Math.sin((t - this.tDiag) * 3)) });
    });
    rise(c, t, this.tDiag + 0.4, () => tag(c, FACTORUNO.web, 960, 810, { col: F.hueso, size: 26, align: 'center', brackets: false }), { dy: 16 });

    // crédito del equipo + Icesi, cuando termina la voz
    rise(c, t, this.tEnd + 0.3, () => {
      const im = this.logos[0];
      const txt = 'Equipo 3 · Universidad Icesi';
      const tw = fw(c, txt, 400, 24);
      const lh = 52, lw = im ? (im.naturalWidth / im.naturalHeight) * lh : 0, gap = im ? 28 : 0;
      const x = 960 - (tw + gap + lw) / 2;
      ft(c, txt, x, 950, { w: 400, size: 24, col: F.grisClaro });
      if (im) { c.globalAlpha *= 0.85; c.drawImage(im, x + tw + gap, 950 - lh + 12, lw, lh); }
    }, { dy: 12 });
    void fe;
    return {};
  }
}
