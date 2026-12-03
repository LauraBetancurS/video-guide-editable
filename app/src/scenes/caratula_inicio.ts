// CARÁTULA DE INICIO (automática). Icesi: fondo azul, Aprendizaje X · Insight Z · título.
// FactorUno (MARCA en video.config.ts): pantalla de carga de la landing con el logo y el título.
// Ocupa el silencio antes de la voz. No la agregues a SCENES: timeline.ts la pone sola.
import type { Frame, PostOverrides } from '../engine/scene';
import { MARCA } from '../video.config';
import { FuPlate } from './_fu';
import { caratula } from './_caratula';
import { caratulaFU } from './_caratula_fu';

export default class CaratulaInicio extends FuPlate {
  draw(c: CanvasRenderingContext2D, t: number, _f: Frame): PostOverrides {
    if (MARCA === 'factoruno') caratulaFU(c, t, this.ctx.start, this.ctx.end, true);
    else caratula(c, t, this.ctx.start, true);
    return {};
  }
}
