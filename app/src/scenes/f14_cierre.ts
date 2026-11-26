// 👉 AQUÍ SE REEMPLAZA ESTE CONTENIDO
// ESCENA 14 — Cierre (fondo azul)
// Voz: "Porque el futuro no se trata de predecirlo, sino de estar preparados para construirlo.
// INNLAB Foresight. Del conocimiento a la anticipación."
// Muchos caminos salen de un punto hacia el futuro. "El futuro no se predice." En "construirlo" uno de los
// caminos se vuelve amarillo y aparece "Se construye.". Luego todo se aclara para "INNLAB Foresight" y el
// lema; al final suben y entran los logos de INNLAB y la Universidad Icesi.
import type { Frame, PostOverrides } from '../engine/scene';
import { C, Plate, at, burst, clamp, decor, drawLogos, ease, float, hexA, inn, kinetic, loadLogos, pop, pt, quadPts, spoken, strokeTrim, text, type KWordT } from './_kit';
import { rng } from './_foresight';

const O = pt(220, 600);

export default class F14 extends Plate {
  logos: (HTMLImageElement | null)[] = [];
  lema: KWordT[] = [];
  tFut = 0; tPre = 0; tCon = 0; tInn = 0; tFor = 0; tOut = 0; tSino = 0;
  paths: { ctrl: { x: number; y: number }; end: { x: number; y: number } }[] = [];
  override async load() { this.logos = await loadLogos(); }

  override setup() {
    const S = this.S, L1 = 'Porque el futuro';
    this.prevBg = C.blanco;
    this.tFut = S.word(L1, 'futuro').start;
    this.tPre = S.word(L1, 'predecirlo').start;
    this.tSino = S.word(L1, 'sino').start;
    this.tCon = S.word(L1, 'construirlo').start;
    this.tInn = S.line('INNLAB Foresight.').start;
    this.tFor = S.word('INNLAB Foresight.', 'Foresight').start;
    this.lema = spoken(S, 'Del conocimiento a la anticipación');
    this.tOut = S.line('Del conocimiento a la anticipación').end + 0.35;
    const r = rng(77);
    for (let i = 0; i < 9; i++) {
      const ey = 160 + i * 100 + (r() - 0.5) * 40;
      this.paths.push({ ctrl: pt(700 + r() * 500, 600 + (ey - 600) * (0.2 + r() * 0.5) + (r() - 0.5) * 200), end: pt(1760 + r() * 60, ey) });
    }
  }

  draw(c: CanvasRenderingContext2D, t: number, _f: Frame): PostOverrides {
    c.fillStyle = C.azul; c.fillRect(0, 0, 1920, 1080);
    decor(c, t, true, 141);
    const t0 = this.ctx.start;
    const fade = 1 - inn(t, this.tInn - 0.35, 0.45);

    // ---- caminos hacia el futuro
    if (fade > 0) {
      c.save(); c.globalAlpha = fade;
      const best = 3;
      this.paths.forEach((p, i) => {
        const k = ease.inOutCubic(clamp((t - t0 - 0.1 - i * 0.12) / 1.4));
        if (k <= 0) return;
        const hi = i === best ? inn(t, this.tCon - 0.05, 0.4) : 0;
        const dim = i === best ? 1 : 1 - 0.55 * inn(t, this.tCon, 0.4);
        c.strokeStyle = hi > 0 ? C.amarillo : hexA(C.blanco, 0.45 * dim); c.lineWidth = 5 + hi * 7;
        c.setLineDash(hi > 0 ? [] : [16, 14]); c.lineDashOffset = -t * 30;
        strokeTrim(c, quadPts(O, p.ctrl, p.end, 40), k);
        c.setLineDash([]);
        if (k >= 1) { c.fillStyle = hi > 0 ? C.amarillo : hexA(C.blanco, 0.6 * dim); c.beginPath(); c.arc(p.end.x, p.end.y, 10 + hi * 8, 0, Math.PI * 2); c.fill(); }
      });
      burst(c, this.paths[best]!.end.x, this.paths[best]!.end.y, t, this.tCon + 0.3, C.amarillo, 120, 10);
      c.fillStyle = C.blanco; c.beginPath(); c.arc(O.x, O.y, 22 + Math.sin(t * 3) * 2, 0, Math.PI * 2); c.fill();
      // textos
      const ak = inn(t, this.tPre - 0.1, 0.4);
      if (ak > 0) {
        c.save(); c.globalAlpha = ak * (1 - 0.45 * inn(t, this.tSino, 0.4));
        c.fillStyle = hexA(C.azul, 0.85); c.beginPath(); c.roundRect(960 - 470, 300 - 70, 940, 110, 30); c.fill();
        text(c, 'El futuro no se predice.', 960, 320 + (1 - ak) * 24, { w: 800, size: 76, col: C.blanco, align: 'center' });
        c.restore();
      }
      const bk = pop(t, this.tCon - 0.05, 0.5);
      at(c, 960, 800 + float(t, 2, 4, 1.3), { s: bk, r: -0.02 }, () => {
        c.fillStyle = C.amarillo; c.beginPath(); c.roundRect(-380, -80, 760, 150, 40); c.fill();
        text(c, 'Se construye.', 0, 28, { w: 800, size: 96, col: C.azul, align: 'center' });
      });
      c.restore();
    }

    // ---- marca y lema (suben al final para dejar sitio a los logos)
    const up = ease.inOutCubic(clamp((t - this.tOut) / 0.6));
    c.save(); c.translate(0, -150 * up);
    const ik = ease.outBack(clamp((t - this.tInn + 0.05) / 0.45), 1.4);
    if (ik > 0) at(c, 960, 430, { s: ik }, () => text(c, 'INNLAB', 0, 0, { w: 800, size: 150, col: C.blanco, align: 'center', ls: 4 }));
    const fk = ease.outBack(clamp((t - this.tFor + 0.05) / 0.45), 1.4);
    if (fk > 0) at(c, 960, 575, { s: fk }, () => text(c, 'Foresight', 0, 0, { w: 800, size: 130, col: C.amarillo, align: 'center' }));
    burst(c, 1440, 380, t, this.tFor + 0.3, C.amarillo, 120, 10);
    kinetic(c, t, this.lema, 960, 725, { w: 600, size: 56, col: C.blanco, align: 'center' });
    c.restore();

    // logos
    const lk = inn(t, this.tOut + 0.3, 0.5);
    drawLogos(c, this.logos, 960, 860, lk);
    return {};
  }
}
