// 👉 AQUÍ SE REEMPLAZA ESTE CONTENIDO
// ESCENA 2 — Presentación (fondo negro)
// Voz: "Por eso nace Lumbre."
// Una luz cálida (naranja a lima) se abre desde el centro, como si llegara la luz, y aparece el logo de Lumbre.
import type { Frame, PostOverrides } from '../engine/scene';
import { F, FuPlate, ein, fe, logoFU, rgba, rings, rise } from './_fu';
import { piloto } from './_lumbre';

export default class L2 extends FuPlate {
  tNace = 0; tLumbre = 0;
  override setup() {
    const S = this.S, L = 'Por eso nace Lumbre';
    this.tNace = S.word(L, 'nace').start;
    this.tLumbre = S.word(L, 'Lumbre').start;
  }
  draw(c: CanvasRenderingContext2D, t: number, _f: Frame): PostOverrides {
    c.fillStyle = F.negro; c.fillRect(0, 0, 1920, 1080);
    // la luz llega: un halo cálido que crece desde el centro
    const k = fe((t - this.tNace + 0.4) / 1.2);
    const R = 120 + 900 * k;
    const g = c.createRadialGradient(960, 540, 10, 960, 540, R);
    g.addColorStop(0, rgba(F.naranja, 0.55 * k)); g.addColorStop(0.45, rgba(F.lima, 0.18 * k)); g.addColorStop(1, rgba(F.lima, 0));
    c.fillStyle = g; c.fillRect(0, 0, 1920, 1080);
    rings(c, 960, 540, t, { alpha: 0.6 * ein(t, this.ctx.start, 0.8), R: [220, 310, 400, 500] });
    rise(c, t, this.tLumbre - 0.2, () => logoFU(c, 960, 540 - 65, 130, { align: 'center' }), { dy: 30, blur: 10 });
    piloto(c, true);
    return {};
  }
}
