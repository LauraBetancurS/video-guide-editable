// 👉 AQUÍ SE REEMPLAZA ESTE CONTENIDO
// ESCENA 4 — La cifra (fondo negro)
// Voz: "Una planta mediana en Cali puede estar pagando más de ocho millones de pesos al mes.
// Todos los meses. Casi sin saberlo."
// La cifra cuenta de $0 a $8,25 M en grande y en lima, entre "ocho" y "mes". Debajo, los datos del
// ejemplo en etiquetas técnicas y 12 cuadritos (los meses) que se llenan uno a uno en "Todos los meses".
// Nota pequeña con la fuente del cálculo.
import type { Frame, PostOverrides } from '../engine/scene';
import { F, FuPlate, blurText, clamp, drift, ein, fe, ft, hline, rgba, rise, secLabel, tag, words, type BW } from './_fu';

const MESES = ['ENE', 'FEB', 'MAR', 'ABR', 'MAY', 'JUN', 'JUL', 'AGO', 'SEP', 'OCT', 'NOV', 'DIC'];

export default class F4 extends FuPlate {
  todos: BW[] = []; casi: BW[] = [];
  tUna = 0; tCali = 0; tOcho = 0; tMes = 0; tTodos = 0; tSaber = 0;

  override setup() {
    const S = this.S, L1 = 'Una planta mediana', L2 = 'Todos los meses', L3 = 'Casi sin saberlo';
    this.tUna = S.line(L1).start;
    this.tCali = S.word(L1, 'Cali').start;
    this.tOcho = S.word(L1, 'ocho').start;
    this.tMes = S.word(L1, 'mes').start;
    this.tTodos = S.line(L2).start;
    this.tSaber = S.word(L3, 'saberlo').end;
    this.todos = words(S, L2, undefined, undefined, F.hueso);
    this.casi = words(S, L3, undefined, undefined, F.grisClaro);
  }

  draw(c: CanvasRenderingContext2D, t: number, _f: Frame): PostOverrides {
    c.fillStyle = F.negro; c.fillRect(0, 0, 1920, 1080);
    const lg = c.createRadialGradient(560, 560, 40, 560, 560, 900);
    lg.addColorStop(0, rgba(F.lima, 0.05 * ein(t, this.tOcho, 1))); lg.addColorStop(1, 'rgba(0,0,0,0)');
    c.fillStyle = lg; c.fillRect(0, 0, 1920, 1080);

    secLabel(c, 'Una planta mediana en Cali', 96, 150, { dark: true, alpha: ein(t, this.tUna - 0.1, 0.6) });

    // ---- la cifra
    rise(c, t, this.tOcho - 0.5, () => tag(c, 'Cobro / mes', 96, 300));
    const k = fe((t - this.tOcho + 0.1) / Math.max(0.6, this.tMes - this.tOcho + 0.3));
    if (t > this.tOcho - 0.3) {
      const v = (8.25 * k).toFixed(2).replace('.', ',');
      const ek = ein(t, this.tOcho - 0.3, 0.6);
      c.save(); c.globalAlpha = ek; if (ek < 1) c.filter = `blur(${(10 * (1 - ek)).toFixed(2)}px)`;
      ft(c, `$${v} M`, 96, 520 + drift(t, 0, 2) - 40 * (1 - ek), { w: 400, size: 220, col: F.lima, ls: -0.05 });
      c.restore();
    }

    // ---- datos del ejemplo
    const data: [string, string][] = [['kWh / mes', '200.000'], ['Factor de potencia', '0,80'], ['Ciudad', 'Cali']];
    data.forEach(([lab, val], i) => {
      rise(c, t, this.tCali + 0.15 * i, () => {
        const x = 96 + i * 380;
        tag(c, lab, x, 640);
        ft(c, val, x, 712, { w: 500, size: 56, col: F.hueso, ls: -0.035 });
      });
    });

    // ---- a la derecha: "Todos los meses. Casi sin saberlo."
    blurText(c, t, this.todos, 1180, 400 + drift(t, 2, 2), { size: 72 });
    blurText(c, t, this.casi, 1180, 490 + drift(t, 2, 2), { size: 72 });

    // ---- 12 meses que se llenan uno a uno
    const mx0 = 96, mw = 1728, gap = 16, n = 12, bw = (mw - gap * (n - 1)) / n, my = 800, mh = 64;
    hline(c, mx0, my - 30, mw, fe((t - this.tTodos + 0.6) / 1.0), rgba(F.hueso, 0.18), 1.5);
    const span = Math.max(1.2, this.tSaber - this.tTodos);
    MESES.forEach((m, i) => {
      const x = mx0 + i * (bw + gap);
      const ink = ein(t, this.tTodos - 0.5 + i * 0.03, 0.6);
      if (ink <= 0) return;
      c.save(); c.globalAlpha = ink;
      c.strokeStyle = rgba(F.hueso, 0.3); c.lineWidth = 1.5; c.strokeRect(x + 0.75, my + 0.75, bw - 1.5, mh - 1.5);
      const fk = fe((t - this.tTodos - (i / n) * span) / 0.35);
      if (fk > 0) { c.fillStyle = F.lima; c.fillRect(x, my + mh * (1 - fk), bw, mh * fk); }
      tag(c, m, x, my + mh + 36, { size: 18, brackets: false });
      c.restore();
    });

    // ---- nota del ejemplo
    rise(c, t, this.tMes, () => ft(c, 'Ejemplo: 200.000 kWh/mes, FP 0,80, Cali. Cálculo propio con tarifas EMCALI 2026.', 1824, 1010, { w: 400, size: 22, col: F.grisClaro, align: 'right' }), { dy: 10 });
    void clamp;
    return {};
  }
}
