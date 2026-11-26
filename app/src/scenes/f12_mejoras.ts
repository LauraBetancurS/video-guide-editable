// 👉 AQUÍ SE REEMPLAZA ESTE CONTENIDO
// ESCENA 12 — Mejoras del proyecto (fondo azul)
// Voz: "También optimizamos la producción editorial, incorporamos reportes ejecutivos de lectura rápida y
// desarrollamos herramientas de administración de la plataforma."
// Tres paneles que llegan con su palabra: producción editorial (páginas que se maquetan solas y una barra
// de avance), reportes ejecutivos (el reporte completo se resume en una página, con un reloj de lectura
// rápida) y administración (un dashboard con barras y una línea que crecen).
import type { Frame, PostOverrides } from '../engine/scene';
import { C, Plate, at, clamp, decor, ease, float, hexA, icon, inn, lerp, pop, rrect, text } from './_kit';
import { arrow, bars, box, ln, rng, verified } from './_foresight';

const PW = 500, PH = 600, PY = 540;

export default class F12 extends Plate {
  tOpt = 0; tEd = 0; tInc = 0; tEje = 0; tRap = 0; tDes = 0; tAdm = 0;

  override setup() {
    const S = this.S, L = 'También optimizamos';
    this.prevBg = C.blanco;
    this.tOpt = S.word(L, 'optimizamos').start;
    this.tEd = S.word(L, 'editorial').start;
    this.tInc = S.word(L, 'incorporamos').start;
    this.tEje = S.word(L, 'ejecutivos').start;
    this.tRap = S.word(L, 'rápida').start;
    this.tDes = S.word(L, 'desarrollamos').start;
    this.tAdm = S.word(L, 'administración').start;
  }

  draw(c: CanvasRenderingContext2D, t: number, _f: Frame): PostOverrides {
    c.fillStyle = C.azul; c.fillRect(0, 0, 1920, 1080);
    decor(c, t, true, 121);
    const panels: [number, string, number][] = [[this.tOpt, 'Producción editorial', 380], [this.tInc, 'Reportes ejecutivos', 960], [this.tDes, 'Administración', 1540]];
    panels.forEach(([tw, title, x], i) => {
      const k = pop(t, tw - 0.1, 0.5);
      if (k <= 0) return;
      at(c, x, PY + float(t, i, 4, 1.2), { s: k }, () => {
        box(c, -PW / 2, -PH / 2, PW, PH, 30, C.blanco);
        c.fillStyle = [C.verde, C.amarillo, C.morado][i]!; rrect(c, -PW / 2, -PH / 2, PW, 14, [30, 30, 0, 0]); c.fill();
        text(c, title, 0, -PH / 2 + 80, { w: 800, size: 38, col: C.azul, align: 'center' });
        c.save(); c.translate(0, 40);
        if (i === 0) this.editorial(c, t);
        else if (i === 1) this.ejecutivo(c, t);
        else this.admin(c, t);
        c.restore();
      });
    });
    return {};
  }

  /** Páginas que se maquetan solas + barra de avance. */
  editorial(c: CanvasRenderingContext2D, t: number) {
    const k = clamp((t - this.tOpt) / 2.2);
    for (let i = 0; i < 3; i++) {
      const pk = clamp(k * 3 - i);
      const x = (i - 1) * 140, y = -60;
      box(c, x - 60, y - 80, 120, 160, 10, C.blanco, { shadow: 0.5, stroke: '#E6E6F0', lw: 2 });
      c.fillStyle = C.azul; rrect(c, x - 45, y - 65, 90 * pk, 26, 6); c.fill();
      bars(c, x - 45, y - 25, 90 * Math.max(0.05, pk), 5, 18, C.gris2, i + 2, 8);
      if (pk >= 1) at(c, x + 50, y - 72, {}, () => verified(c, 16, 1));
    }
    // barra de avance
    c.fillStyle = '#EEEEF8'; rrect(c, -190, 90, 380, 26, 13); c.fill();
    c.fillStyle = C.verde; rrect(c, -190, 90, 380 * ease.inOutCubic(k), 26, 13); c.fill();
    text(c, `${Math.round(ease.inOutCubic(k) * 100)} %`, 0, 170, { w: 800, size: 40, col: C.azul, align: 'center' });
    void this.tEd;
  }

  /** El reporte completo se resume en una página de lectura rápida. */
  ejecutivo(c: CanvasRenderingContext2D, t: number) {
    const sh = ease.inOutCubic(clamp((t - this.tEje) / 0.7));
    // reporte completo: pila de páginas
    for (let i = 5; i >= 0; i--) {
      const x = lerp(-100, 0, sh) + i * 5 * (1 - sh), y = -40 - i * 5 * (1 - sh);
      c.save(); c.globalAlpha = 1 - sh * (i === 0 ? 0 : 1);
      box(c, x - 80, y - 110, 160, 220, 10, i === 0 ? C.azul : C.blanco, { shadow: 0.3, stroke: '#E6E6F0', lw: 2 });
      c.restore();
    }
    if (sh < 0.95) text(c, '120 págs.', -100, 120, { w: 700, size: 26, col: C.gris1, align: 'center', alpha: 1 - sh });
    arrow(c, -10, -40, 40, -40, clamp(inn(t, this.tEje - 0.2, 0.3) * (1 - sh) * 2), C.azul, 6);
    // la página ejecutiva
    const ek = pop(t, this.tEje + 0.3, 0.45);
    at(c, lerp(110, 0, sh), -40, { s: ek }, () => {
      box(c, -90, -120, 180, 240, 12, C.blanco, { stroke: C.amarillo, lw: 6 });
      c.fillStyle = C.azul; rrect(c, -70, -100, 140, 30, 8); c.fill();
      for (let i = 0; i < 3; i++) { c.fillStyle = [C.verde, C.amarillo, C.naranja][i]!; c.beginPath(); c.arc(-56, -38 + i * 46, 10, 0, Math.PI * 2); c.fill(); c.fillStyle = C.gris2; rrect(c, -38, -44 + i * 46, 108 - i * 18, 12, 6); c.fill(); }
    });
    const rk = pop(t, this.tRap - 0.05, 0.4);
    at(c, 0, 160, { s: rk }, () => {
      c.fillStyle = C.amarillo; c.beginPath(); c.roundRect(-170, -34, 340, 68, 34); c.fill();
      at(c, -128, 0, {}, () => icon.clock(c, 40, C.azul, 0.12));
      text(c, 'Lectura rápida', 22, 11, { w: 800, size: 28, col: C.azul, align: 'center' });
    });
  }

  /** Dashboard con barras, una línea y un interruptor. */
  admin(c: CanvasRenderingContext2D, t: number) {
    const k = clamp((t - this.tDes) / 1.2);
    const r = rng(17);
    c.fillStyle = '#F3F3FA'; rrect(c, -200, -170, 400, 230, 16); c.fill();
    for (let i = 0; i < 7; i++) {
      const bh = (40 + r() * 120) * ease.outCubic(clamp(k * 1.6 - i * 0.08)) * (1 + 0.05 * Math.sin(t * 2 + i));
      c.fillStyle = i === 5 ? C.amarillo : C.morado; rrect(c, -175 + i * 52, 40 - bh, 34, bh, 6); c.fill();
    }
    ln(c, C.azul, 5);
    c.beginPath();
    const n = Math.floor(12 * clamp(k * 1.3));
    for (let i = 0; i <= n; i++) { const x = -180 + i * 30, y = -60 - Math.sin(i * 0.6) * 30 - i * 4; if (i) c.lineTo(x, y); else c.moveTo(x, y); }
    c.stroke();
    // usuarios y permisos
    const ak = inn(t, this.tAdm, 0.4);
    for (let i = 0; i < 2; i++) {
      const y = 100 + i * 62;
      c.save(); c.globalAlpha = ak;
      c.fillStyle = hexA(C.azul, 0.15); c.beginPath(); c.arc(-170, y, 20, 0, Math.PI * 2); c.fill();
      c.fillStyle = C.gris2; rrect(c, -135, y - 7, 180, 14, 7); c.fill();
      const on = i === 0 || t > this.tAdm + 0.5;
      c.fillStyle = on ? C.verde : C.gris2; rrect(c, 120, y - 18, 70, 36, 18); c.fill();
      c.fillStyle = C.blanco; c.beginPath(); c.arc(on ? 172 : 138, y, 13, 0, Math.PI * 2); c.fill();
      c.restore();
    }
  }
}
