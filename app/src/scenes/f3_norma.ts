// 👉 AQUÍ SE REEMPLAZA ESTE CONTENIDO
// ESCENA 3 — La norma (fondo carbón)
// Voz: "Desde la resolución CREG cero quince de dos mil dieciocho, cada hora en que la reactiva pasa del
// cincuenta por ciento de la energía activa, ese exceso se cobra. Y si se repite, el cobro se puede
// multiplicar hasta por doce."
// "CREG 015 de 2018" entra con BlurText. Una gráfica de 24 horas se arma hora a hora; en "cincuenta" se
// dibuja la línea del 50 % y en "exceso" el tramo que la pasa se vuelve lima. Luego "×12" crece en el
// centro, contando de ×1 a ×12 entre "multiplicar" y "doce".
import type { Frame, PostOverrides } from '../engine/scene';
import { vnoise } from './_kit';
import { F, FuPlate, blurText, clamp, drift, ein, eout, fe, ft, hline, rgba, rise, secLabel, tag, type BW } from './_fu';

/** Reactiva / activa por hora (0..1): alta en horas de producción, baja de noche. */
const RATIO = Array.from({ length: 24 }, (_, h) => {
  const prod = h >= 6 && h <= 19 ? 1 : 0;
  return clamp(0.34 + prod * 0.3 + 0.07 * vnoise(h * 0.9, 4) + (h === 6 || h === 19 ? -0.1 : 0), 0.2, 0.82);
});

export default class F3 extends FuPlate {
  creg: BW[] = [];
  tDesde = 0; tCada = 0; tCinc = 0; tActiva = 0; tExceso = 0; tCobra = 0; tRepite = 0; tMult = 0; tDoce = 0;

  override setup() {
    const S = this.S, L1 = 'Desde la resolución', L2 = 'Y si se repite';
    this.tDesde = S.line(L1).start;
    this.creg = [
      { s: 'CREG', at: S.word(L1, 'CREG').start, w: 500, col: F.hueso },
      { s: '015', at: S.word(L1, 'cero').start, w: 500, col: F.hueso },
      { s: 'de', at: S.word(L1, 'de').start, w: 500, col: F.grisClaro },
      { s: '2018', at: S.word(L1, 'dieciocho').start, w: 500, col: F.grisClaro },
    ];
    this.tCada = S.word(L1, 'cada').start;
    this.tCinc = S.word(L1, 'cincuenta').start;
    this.tActiva = S.word(L1, 'activa').start;
    this.tExceso = S.word(L1, 'exceso').start;
    this.tCobra = S.word(L1, 'cobra').start;
    this.tRepite = S.word(L2, 'repite').start;
    this.tMult = S.word(L2, 'multiplicar').start;
    this.tDoce = S.word(L2, 'doce').start;
  }

  draw(c: CanvasRenderingContext2D, t: number, _f: Frame): PostOverrides {
    c.fillStyle = F.carbon; c.fillRect(0, 0, 1920, 1080);

    // ---- arriba a la izquierda: la norma
    secLabel(c, 'La norma', 96, 150, { dark: true, alpha: ein(t, this.tDesde - 0.1, 0.6) });
    tag(c, 'Resolución', 96, 220, { alpha: ein(t, this.tDesde + 0.2, 0.6) });
    blurText(c, t, this.creg, 96, 330 + drift(t, 0, 2), { size: 104, ls: -0.04 });
    // arriba a la derecha: la regla
    rise(c, t, this.tCinc, () => {
      tag(c, 'Límite', 1824, 220, { align: 'right' });
      ft(c, '50 % de la activa', 1824, 300, { w: 500, size: 64, col: F.hueso, align: 'right', ls: -0.035 });
    });

    // ---- la gráfica de 24 horas
    const x0 = 96, x1 = 1824, base = 900, H = 520;
    const dimForX = 1 - 0.7 * ein(t, this.tMult - 0.1, 0.6); // se apaga cuando llega el ×12
    c.save(); c.globalAlpha = dimForX;
    hline(c, x0, base, x1 - x0, ein(t, this.tCada - 0.4, 1.2), rgba(F.hueso, 0.3), 2);
    const n = 24, gap = 14, bw = (x1 - x0 - gap * (n - 1)) / n;
    const yLim = base - H * 0.5;
    const span = Math.max(1.2, this.tActiva - this.tCada); // las barras aparecen hora a hora
    const exK = fe((t - this.tExceso) / 0.6);
    const pulse = t > this.tRepite ? 0.5 + 0.5 * Math.sin((t - this.tRepite) * 7) : 0;
    for (let h = 0; h < n; h++) {
      const k = fe((t - this.tCada - (h / n) * span) / 0.5);
      if (k <= 0) continue;
      const x = x0 + h * (bw + gap), r = RATIO[h]!, top = base - H * r * k;
      c.fillStyle = rgba(F.hueso, 0.24); c.fillRect(x, top, bw, base - top);
      if (r > 0.5 && exK > 0) {
        const yTop = base - H * r;
        c.fillStyle = rgba(F.lima, exK * (0.8 + 0.2 * pulse)); c.fillRect(x, yTop, bw, (yLim - yTop) * 1);
      }
      if (h % 3 === 0) tag(c, `${String(h).padStart(2, '0')}:00`, x, base + 40, { size: 18, brackets: false, alpha: k });
    }
    // línea del 50 %
    const lk = fe((t - this.tCinc) / 1.0);
    if (lk > 0) {
      c.save(); c.setLineDash([10, 8]); c.strokeStyle = rgba(F.hueso, 0.75); c.lineWidth = 2;
      c.beginPath(); c.moveTo(x0, yLim); c.lineTo(x0 + (x1 - x0) * lk, yLim); c.stroke(); c.restore();
      tag(c, '50 %', x0, yLim - 16, { alpha: lk, col: F.hueso, size: 20 });
    }
    rise(c, t, this.tCobra - 0.2, () => tag(c, 'Exceso cobrado', 1100, base - H * 0.86, { col: F.lima, alpha: eout(t, this.tMult - 0.3, 0.3) }), { dy: 20 });
    c.restore();

    // ---- ×12: cuenta de ×1 a ×12 entre "multiplicar" y "doce"
    const mk = ein(t, this.tMult - 0.1, 0.6);
    if (mk > 0) {
      const cnt = 1 + Math.round(11 * fe((t - this.tMult) / Math.max(0.4, this.tDoce - this.tMult + 0.1)));
      c.save(); c.globalAlpha = mk;
      if (mk < 1) c.filter = `blur(${(10 * (1 - mk)).toFixed(2)}px)`;
      tag(c, 'Si se repite, hasta', 960, 470 - 30 * (1 - mk), { align: 'center', col: F.grisClaro, size: 26 });
      const s = 1 + 0.06 * fe((t - this.tDoce) / 0.3) - 0.06 * fe((t - this.tDoce - 0.3) / 0.5);
      c.translate(960, 700); c.scale(s, s);
      ft(c, `×${cnt}`, 0, 0, { w: 400, size: 260, col: F.lima, align: 'center', ls: -0.05 });
      c.restore();
    }
    return {};
  }
}
