// 👉 AQUÍ SE REEMPLAZA ESTE CONTENIDO
// ESCENA 3 — Anticipar (fondo blanco)
// Voz: "¿Qué pasaría si las organizaciones pudieran anticiparse al cambio, en lugar de simplemente
// reaccionar ante él?"
// Una línea de tiempo. La ola del "cambio" avanza; la organización (punto) la persigue por detrás.
// En "anticiparse" salta adelante de la ola y se vuelve verde. En "reaccionar" aparece su versión de antes,
// detrás de la ola, y se tacha. Abajo queda: Reaccionar → Anticipar.
import type { Frame, PostOverrides } from '../engine/scene';
import { C, Plate, at, clamp, decor, ease, float, hexA, inn, kinetic, lerp, pop, ripple, scratchOut, spoken, text, type KWordT } from './_kit';
import { arrow, ln } from './_foresight';

const Y = 560;

export default class F03 extends Plate {
  qa: KWordT[] = []; qb: KWordT[] = [];
  tOrg = 0; tAnt = 0; tCam = 0; tRea = 0;

  override setup() {
    const S = this.S, L = '¿Qué pasaría si';
    this.prevBg = C.azul;
    this.qa = spoken(S, L, '¿Qué', 'cambio,');
    this.qb = spoken(S, L, 'en', 'él?');
    this.tOrg = S.word(L, 'organizaciones').start;
    this.tAnt = S.word(L, 'anticiparse').start;
    this.tCam = S.word(L, 'cambio').start;
    this.tRea = S.word(L, 'reaccionar').start;
  }

  /** Posición de la ola del cambio. */
  waveX(t: number) { return 520 + (t - this.ctx.start) * 120; }

  draw(c: CanvasRenderingContext2D, t: number, _f: Frame): PostOverrides {
    decor(c, t, false, 41);
    const t0 = this.ctx.start;
    kinetic(c, t, this.qa, 960, 140, { w: 800, size: 50, col: C.azul, align: 'center' });
    kinetic(c, t, this.qb, 960, 215, { w: 600, size: 44, col: C.negro, align: 'center' });

    // línea de tiempo
    const lk = ease.inOutCubic(clamp((t - t0) / 0.7));
    ln(c, C.gris2, 6);
    c.beginPath(); c.moveTo(140, Y); c.lineTo(140 + 1640 * lk, Y); c.stroke();
    for (let i = 0; i < 9; i++) {
      const x = 180 + i * 200; if (x > 140 + 1640 * lk) break;
      c.beginPath(); c.moveTo(x, Y - 12); c.lineTo(x, Y + 12); c.stroke();
    }
    arrow(c, 1700, Y, 1790, Y, lk, C.gris2, 6);
    if (lk > 0.9) text(c, 'futuro', 1790, Y + 56, { w: 600, size: 28, col: C.gris1, align: 'right' });

    // la ola del cambio
    const wx = this.waveX(t), wk = inn(t, t0 + 0.2, 0.5);
    if (wk > 0) {
      c.save(); c.globalAlpha = wk;
      for (let i = 0; i < 4; i++) {
        c.strokeStyle = hexA(C.azul, 0.85 - i * 0.18); c.lineWidth = 10 - i * 2;
        c.beginPath();
        for (let y = Y - 190; y <= Y + 190; y += 8) {
          const x = wx - i * 34 + Math.sin(y * 0.03 + t * 4 + i) * 14;
          if (y === Y - 190) c.moveTo(x, y); else c.lineTo(x, y);
        }
        c.stroke();
      }
      const ck = inn(t, this.tCam - 0.1, 0.35);
      c.fillStyle = C.azul; c.beginPath(); c.roundRect(wx - 105, Y - 262, 210, 60, 30); c.fill();
      text(c, 'Cambio', wx, Y - 220, { w: 800, size: 32, col: C.blanco, align: 'center', alpha: Math.max(0.6, ck) });
      c.restore();
    }

    // la organización: persigue la ola y luego se adelanta
    const ok = pop(t, this.tOrg - 0.05, 0.4);
    if (ok > 0) {
      const jump = ease.outBack(clamp((t - this.tAnt) / 0.6), 1.2);
      const x = lerp(wx - 230, wx + 270, jump) + (jump < 0.01 ? Math.sin(t * 7) * 6 : 0);
      const hop = Math.sin(clamp((t - this.tAnt) / 0.6) * Math.PI) * 120;
      const col = jump > 0.5 ? C.verde : C.naranja;
      at(c, x, Y - hop + float(t, 2, 3, 2), { s: ok }, () => {
        c.fillStyle = col; c.beginPath(); c.arc(0, 0, 34, 0, Math.PI * 2); c.fill();
        c.fillStyle = C.blanco; c.beginPath(); c.arc(0, 0, 13, 0, Math.PI * 2); c.fill();
      });
      ripple(c, x, Y, t, this.tAnt + 0.6, C.verde, 30, 110, 0.8);
      const lab = jump > 0.5 ? 'Anticipar' : 'Organización';
      text(c, lab, x, Y + 92, { w: 800, size: 36, col: jump > 0.5 ? C.verde : C.naranja, align: 'center', alpha: ok });
    }
    // la versión que reacciona: detrás de la ola, tachada
    const rk = pop(t, this.tRea - 0.05, 0.4);
    if (rk > 0) {
      const x = wx - 240;
      at(c, x, Y + float(t, 5, 3, 2.5), { s: rk, a: 0.85 }, () => {
        ln(c, C.naranja, 6); c.setLineDash([10, 9]);
        c.beginPath(); c.arc(0, 0, 32, 0, Math.PI * 2); c.stroke(); c.setLineDash([]);
      });
      text(c, 'Reaccionar', x, Y + 92, { w: 800, size: 36, col: C.naranja, align: 'center', alpha: rk });
    }

    // abajo: Reaccionar → Anticipar
    const bk = inn(t, this.tRea + 0.25, 0.4);
    if (bk > 0) {
      at(c, 960, 850, { a: bk, dy: (1 - bk) * 30 }, () => {
        text(c, 'Reaccionar', -90, 26, { w: 800, size: 74, col: C.gris1, align: 'right' });
        arrow(c, -50, 0, 50, 0, inn(t, this.tRea + 0.4, 0.35), C.azul, 9);
        text(c, 'Anticipar', 90, 26, { w: 800, size: 74, col: C.azul, align: 'left' });
      });
      scratchOut(c, 960 - 90 - 410, 820, 400, 50, ease.inOutCubic(clamp((t - this.tRea - 0.55) / 0.35)), C.naranja, 8);
    }
    return {};
  }
}
