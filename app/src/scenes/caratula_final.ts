// CARÁTULA DE CIERRE (automática). Icesi: papel blanco, la misma carátula al final, después de los logos.
// FactorUno (MARCA en video.config.ts): fondo hueso con el logo, el título y el crédito.
// Ocupa los últimos 3,6 s de silencio. No la agregues a SCENES: timeline.ts la pone sola.
import type { Frame, PostOverrides } from '../engine/scene';
import { MARCA } from '../video.config';
import { C } from './_kit';
import { FuPlate } from './_fu';
import { caratula } from './_caratula';
import { caratulaFU, loadIcesiDark } from './_caratula_fu';

export default class CaratulaFinal extends FuPlate {
  override async load() { await loadIcesiDark(); }
  override setup() { if (MARCA !== 'factoruno') this.prevBg = C.azul; }
  draw(c: CanvasRenderingContext2D, t: number, _f: Frame): PostOverrides {
    if (MARCA === 'factoruno') caratulaFU(c, t, this.ctx.start, this.ctx.end, false);
    else caratula(c, t, this.ctx.start + 0.25, false);
    return {};
  }
}
