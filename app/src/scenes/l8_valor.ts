// 👉 AQUÍ SE REEMPLAZA ESTE CONTENIDO
// ESCENA 8 — Propuesta de valor (fondo blanco cálido)
// Voz: "Sin comprar paneles. Sin grandes inversiones."
// Varias casas conectadas a una misma estación comunitaria (líneas que se dibujan con pulsos lima).
// "Sin comprar paneles. Sin grandes inversiones." y debajo: "No compras la infraestructura. Accedes a la energía."
import type { Frame, PostOverrides } from '../engine/scene';
import { F, FuPlate, blurText, drift, ein, fe, iconBox, rise, runs, words, type BW } from './_fu';
import { aparato, flujo, piloto } from './_lumbre';

export default class L8 extends FuPlate {
  a: BW[] = []; b: BW[] = [];
  tSin = 0; tSin2 = 0; tInv = 0;
  override setup() {
    const S = this.S;
    this.a = words(S, 'Sin comprar paneles', undefined, undefined, F.carbon);
    this.b = words(S, 'Sin grandes inversiones', undefined, undefined, F.carbon);
    this.tSin = S.line('Sin comprar paneles').start;
    this.tSin2 = S.line('Sin grandes inversiones').start;
    this.tInv = S.word('Sin grandes inversiones', 'inversiones').start;
  }
  draw(c: CanvasRenderingContext2D, t: number, _f: Frame): PostOverrides {
    c.fillStyle = F.hueso; c.fillRect(0, 0, 1920, 1080);
    // una estación, muchas casas
    const hx = 1400, hy = 540, R = 300, n = 7;
    for (let i = 0; i < n; i++) {
      const a = -Math.PI / 2 + (i / n) * Math.PI * 2;
      const x = hx + Math.cos(a) * R, y = hy + Math.sin(a) * R * 0.92;
      const at = this.tSin + 0.15 + i * 0.22;
      flujo(c, [[hx, hy], [x, y]], t, fe((t - at) / 0.5), i % 2 ? F.naranja : F.lima, { speed: 160 });
      const k = ein(t, at + 0.2, 0.5);
      if (k > 0) { c.save(); c.globalAlpha = k; c.fillStyle = F.hueso; c.fillRect(x - 46, y - 46, 92, 92); c.translate(x, y + drift(t, i, 2)); aparato.casa(c, 76, F.carbon); c.restore(); }
    }
    iconBox(c, hx - 60, hy - 60 + drift(t, 9, 2), aparato.estacionIco, { size: 120, alpha: ein(t, this.ctx.start, 0.6) });

    // ---- texto
    blurText(c, t, this.a, 96, 400 + drift(t, 0, 2), { size: 88, ls: -0.045 });
    blurText(c, t, this.b, 96, 510 + drift(t, 0, 2), { size: 88, ls: -0.045 });
    rise(c, t, this.tInv + 0.3, () => {
      runs(c, [{ s: 'No compras la infraestructura. ', col: F.grisTexto, w: 400 }], 96, 640, { size: 38, ls: -0.02 });
      runs(c, [{ s: 'Accedes a la energía.', col: F.naranja }], 96, 696, { size: 38, ls: -0.02 });
    }, { dy: 16 });
    piloto(c, false);
    void this.tSin2;
    return {};
  }
}
