// 👉 AQUÍ SE REEMPLAZA ESTE CONTENIDO
// ESCENA 1 — La factura (fondo oscuro)
// Voz: "¿Sabía que su factura de energía puede traer un cobro que nadie le ha explicado?"
// Primer plano de una factura sobre el escritorio. En "cobro", la línea de la energía reactiva se resalta
// en lima y el resto de la factura se desenfoca. A la izquierda entra "Un cobro que nadie le explicó" (BlurText).
import type { Frame, PostOverrides } from '../engine/scene';
import { F, FuPlate, blurText, clamp, drift, ein, fe, ft, rgba, secLabel, tag, type BW } from './_fu';

export default class F1 extends FuPlate {
  tFact = 0; tCobro = 0; tNadie = 0;
  a: BW[] = []; b: BW[] = [];

  override setup() {
    const S = this.S, L = '¿Sabía que su factura';
    this.tFact = S.word(L, 'factura').start;
    this.tCobro = S.word(L, 'cobro').start;
    this.tNadie = S.word(L, 'nadie').start;
    // en pantalla: "Un cobro que / nadie le explicó", cada palabra cuando la voz la dice
    this.a = [
      { s: 'Un', at: S.word(L, 'un').start, w: 700 },
      { s: 'cobro', at: this.tCobro, w: 700 },
      { s: 'que', at: S.word(L, 'que', 1).start, w: 700 },
    ];
    this.b = [
      { s: 'nadie', at: this.tNadie, col: F.lima },
      { s: 'le', at: S.word(L, 'le').start, col: F.lima },
      { s: 'explicó', at: S.word(L, 'explicado').start, col: F.lima },
    ];
  }

  draw(c: CanvasRenderingContext2D, t: number, _f: Frame): PostOverrides {
    const t0 = this.ctx.start;
    // escritorio oscuro con una luz suave
    c.fillStyle = '#191918'; c.fillRect(0, 0, 1920, 1080);
    const lg = c.createRadialGradient(1400, 300, 50, 1400, 300, 1100);
    lg.addColorStop(0, 'rgba(250,251,247,0.10)'); lg.addColorStop(1, 'rgba(250,251,247,0)');
    c.fillStyle = lg; c.fillRect(0, 0, 1920, 1080);

    // ---- la factura: zoom lento de entrada y, en "cobro", acercamiento a la línea resaltada
    const zIn = 1.08 - 0.08 * fe((t - t0) / 1.8);
    const push = 0.14 * fe((t - this.tCobro) / 1.4);
    const hlK = fe((t - this.tCobro + 0.05) / 0.6);
    const blur = 5 * fe((t - this.tCobro) / 0.8);
    c.save();
    const fx = 1330, fy = 700; // hacia la fila de la reactiva
    c.translate(fx, fy); c.scale(zIn + push, zIn + push); c.rotate(-0.035 + 0.004 * Math.sin(t * 0.5)); c.translate(-fx, -fy);
    const px = 1000, py = 110, pw = 680, ph = 960;
    c.globalAlpha = ein(t, t0, 0.8);
    c.fillStyle = 'rgba(0,0,0,0.35)'; c.fillRect(px + 18, py + 22, pw, ph); // sombra sobre el escritorio
    c.fillStyle = F.hueso; c.fillRect(px, py, pw, ph);

    // todo lo que no es la línea resaltada se desenfoca
    c.save(); if (blur > 0.05) c.filter = `blur(${blur.toFixed(2)}px)`;
    ft(c, 'FACTURA DE ENERGÍA', px + 48, py + 84, { w: 700, size: 30, col: F.carbon, ls: 0.06 });
    tag(c, 'Periodo · octubre 2026', px + 48, py + 128, { col: F.grisTexto, size: 18 });
    c.fillStyle = F.gris2; c.fillRect(px + 48, py + 160, pw - 96, 2);
    const rows = ['Energía activa', 'Contribución', 'Alumbrado público', 'Subsidios y ajustes', 'Energía reactiva · exceso', 'Intereses de mora', 'Otros cargos'];
    rows.forEach((r, i) => {
      if (i === 4) return;
      const y = py + 230 + i * 92;
      ft(c, r, px + 48, y, { w: 400, size: 24, col: F.grisTexto });
      c.fillStyle = F.gris2; c.fillRect(px + pw - 248, y - 18, 200, 18);
      c.fillStyle = F.gris1; c.fillRect(px + 48, y + 30, pw - 96, 2);
    });
    c.fillStyle = F.carbon; c.fillRect(px + 48, py + ph - 150, pw - 96, 3);
    ft(c, 'Total a pagar', px + 48, py + ph - 90, { w: 700, size: 30, col: F.carbon });
    c.fillStyle = F.gris2; c.fillRect(px + pw - 288, py + ph - 116, 240, 30);
    c.restore();

    // la línea de la energía reactiva: un trazo lima la recorre y queda nítida
    const ry = py + 230 + 4 * 92;
    if (hlK > 0) { c.fillStyle = F.lima; c.fillRect(px + 30, ry - 46, (pw - 60) * hlK, 76); }
    ft(c, 'Energía reactiva · exceso', px + 48, ry, { w: hlK > 0.5 ? 500 : 400, size: 24, col: hlK > 0.5 ? F.carbon : F.grisTexto });
    ft(c, '$ 8.250.000', px + pw - 48, ry, { w: 500, size: 26, col: F.carbon, align: 'right', alpha: clamp(hlK * 1.5) });
    c.restore();

    // ---- el texto, a la izquierda
    secLabel(c, 'Su factura de energía', 96, 300 + drift(t, 0, 2), { dark: true, alpha: ein(t, this.tFact - 0.1, 0.6) });
    blurText(c, t, this.a, 96, 470 + drift(t, 1, 2), { size: 112, ls: -0.045, col: F.hueso });
    blurText(c, t, this.b, 96, 590 + drift(t, 1, 2), { size: 112, w: 400, ls: -0.045 });
    void rgba;
    return {};
  }
}
