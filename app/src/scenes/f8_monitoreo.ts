// 👉 AQUÍ SE REEMPLAZA ESTE CONTENIDO
// ESCENA 8 — Monitoreo hora a hora (fondo negro)
// Voz: "Después vigilamos su factor de potencia hora a hora y le avisamos antes de que el cobro vuelva.
// Si vuelve por una falla nuestra, lo pagamos nosotros."
// El tablero en vivo de la web: barras del factor de potencia en lima que avanzan hora a hora y una línea
// del mínimo. En "avisamos" una barra baja y entra la alerta "Capacitancia baja · revisión agendada".
// Cierra con "Si vuelve por una falla nuestra, lo pagamos nosotros." (segunda parte en lima).
import type { Frame, PostOverrides } from '../engine/scene';
import { vnoise } from './_kit';
import { F, FuPlate, blurText, clamp, drift, ein, fe, ft, gridPanel, ico, iconBox, rgba, rise, secLabel, tag, words, type BW } from './_fu';

export default class F8 extends FuPlate {
  vig: BW[] = []; hora: BW[] = []; si: BW[] = []; si2: BW[] = []; pag: BW[] = [];
  tDesp = 0; tAvis = 0; tSi = 0; tPag = 0;

  override setup() {
    const S = this.S, L1 = 'Después vigilamos', L2 = 'Si vuelve por una falla';
    this.tDesp = S.line(L1).start;
    this.vig = words(S, L1, 'vigilamos', 'potencia', F.hueso);
    this.vig[0]!.s = 'Vigilamos';
    this.hora = words(S, L1, 'hora', 'hora', F.lima);
    this.hora = [this.hora[0]!, { s: 'a', at: S.word(L1, 'a').start, col: F.lima }, { s: 'hora', at: S.word(L1, 'hora', 1).start, col: F.lima }];
    this.tAvis = S.word(L1, 'avisamos').start;
    this.tSi = S.line(L2).start;
    this.si = words(S, L2, 'Si', 'por', F.hueso);
    this.si2 = words(S, L2, 'una', 'nuestra,', F.hueso);
    this.pag = words(S, L2, 'lo', 'nosotros.', F.lima);
    this.tPag = S.word(L2, 'pagamos').start;
  }

  draw(c: CanvasRenderingContext2D, t: number, _f: Frame): PostOverrides {
    const t0 = this.ctx.start;
    c.fillStyle = F.negro; c.fillRect(0, 0, 1920, 1080);

    // ---- texto a la izquierda
    secLabel(c, 'Monitoreo', 96, 150, { dark: true, alpha: ein(t, this.tDesp - 0.1, 0.6) });
    const dim = 1 - 0.45 * ein(t, this.tSi, 0.5);
    const r1 = blurText(c, t, this.vig, 96, 280 + drift(t, 0, 2), { size: 72, maxW: 620, alpha: dim });
    blurText(c, t, this.hora, 96, 280 + r1.h + drift(t, 0, 2), { size: 72, maxW: 620, alpha: dim });
    const lh = 62;
    blurText(c, t, this.si, 96, 680 + drift(t, 1, 2), { size: 58, maxW: 680 });
    blurText(c, t, this.si2, 96, 680 + lh + drift(t, 1, 2), { size: 58, maxW: 680 });
    blurText(c, t, this.pag, 96, 680 + 2 * lh + drift(t, 1, 2), { size: 58, maxW: 680 });
    rise(c, t, this.tPag - 0.1, () => iconBox(c, 96, 520, ico.shield, { size: 76 }), { dy: 16 });

    // ---- el tablero en vivo
    const dk = ein(t, t0 + 0.1, 0.9);
    const px = 800, py = 150, pw = 1024, ph = 640;
    c.save(); c.globalAlpha = dk; c.translate(0, 40 * (1 - dk)); if (dk < 1) c.filter = `blur(${(6 * (1 - dk)).toFixed(2)}px)`;
    gridPanel(c, px, py, pw, ph, { fill: '#1d1d1c' });
    c.strokeStyle = rgba(F.hueso, 0.12); c.lineWidth = 1.5; c.strokeRect(px, py, pw, ph);
    tag(c, 'Factor de potencia · en vivo', px + 40, py + 64, { size: 22 });
    const live = 0.6 + 0.4 * Math.sin(t * 5);
    c.fillStyle = rgba(F.lima, live); c.beginPath(); c.arc(px + pw - 52, py + 56, 9, 0, Math.PI * 2); c.fill();
    // valor actual
    const alertK = fe((t - this.tAvis + 0.3) / 0.6);
    const cur = 0.98 - 0.06 * alertK + 0.004 * Math.sin(t * 2.3);
    ft(c, cur.toFixed(2).replace('.', ','), px + 40, py + 190, { w: 400, size: 120, col: alertK > 0.5 ? F.hueso : F.lima, ls: -0.05 });
    tag(c, 'FP', px + 300, py + 190, { size: 22, brackets: false });

    // barras: una por hora, el tablero avanza a la izquierda
    const cx0 = px + 40, cw = pw - 80, base = py + ph - 70, H = 330, n = 24, gap = 10, bw = (cw - gap * (n - 1)) / n;
    const lo = 0.8, hi = 1.0;
    const yOf = (v: number) => base - H * clamp((v - lo) / (hi - lo));
    const scroll = (t - t0) * 1.6; // horas que avanzan
    const off = scroll - Math.floor(scroll);
    c.save(); c.beginPath(); c.rect(cx0, base - H - 10, cw, H + 12); c.clip();
    for (let i = -1; i < n; i++) {
      const hour = Math.floor(scroll) + i;
      let v = 0.975 + 0.012 * vnoise(hour * 0.7, 9);
      if (i >= n - 3) v -= 0.07 * alertK * ((i - (n - 4)) / 3); // las últimas horas bajan: la capacitancia cae
      const x = cx0 + (i - off) * (bw + gap) + bw;
      const k = fe((t - t0 - 0.3 - (i + 1) * 0.03) / 0.5);
      const top = base - (base - yOf(v)) * k;
      c.fillStyle = v < 0.93 ? rgba(F.hueso, 0.3) : F.lima;
      c.fillRect(x, top, bw, base - top);
    }
    c.restore();
    // línea del mínimo
    c.save(); c.setLineDash([10, 8]); c.strokeStyle = rgba(F.hueso, 0.6); c.lineWidth = 2;
    c.beginPath(); c.moveTo(cx0, yOf(0.9)); c.lineTo(cx0 + cw, yOf(0.9)); c.stroke(); c.restore();
    tag(c, 'Mínimo 0,90', cx0 + cw, yOf(0.9) - 14, { size: 18, align: 'right' });
    c.fillStyle = rgba(F.hueso, 0.25); c.fillRect(cx0, base, cw, 1.5);
    tag(c, 'Hora a hora', cx0, base + 44, { size: 18, brackets: false });
    c.restore();

    // ---- la alerta
    const ak = ein(t, this.tAvis, 0.7);
    if (ak > 0) {
      const ax = px, ay = py + ph + 32, aw = pw, ah = 128;
      c.save(); c.globalAlpha = ak; c.translate(0, 40 * (1 - ak)); if (ak < 1) c.filter = `blur(${(6 * (1 - ak)).toFixed(2)}px)`;
      c.fillStyle = '#222222'; c.fillRect(ax, ay, aw, ah);
      c.fillStyle = F.lima; c.fillRect(ax, ay, 8, ah);
      iconBox(c, ax + 36, ay + 24, ico.bell, { size: 80 });
      tag(c, 'Alerta', ax + 150, ay + 50, { size: 20, col: F.lima });
      ft(c, 'Capacitancia baja · revisión agendada', ax + 150, ay + 100, { w: 500, size: 36, col: F.hueso, ls: -0.02 });
      c.restore();
    }
    return {};
  }
}
