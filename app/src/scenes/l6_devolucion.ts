// 👉 AQUÍ SE REEMPLAZA ESTE CONTENIDO
// ESCENA 6 — Devolución y recarga (atardecer → noche)
// Voz: "En la noche, cuando regresa la electricidad, devuelven la batería a la estación, donde se recarga con
// la energía solar almacenada durante el día."
// Atardecer: María devuelve la batería en la bahía de la estación. A la derecha, la vista interna: el
// almacenamiento de la estación (módulos cian) baja y las baterías portátiles se llenan.
// "Devuelve. Recarga. Repite."
import type { Frame, PostOverrides } from '../engine/scene';
import { Puppet, type PupKey } from './_kit';
import { F, FuPlate, blurText, clamp, drift, ein, fe, ft, gridPanel, lerp, rgba, rise, secLabel, tag } from './_fu';
import { bateria, cielo, estacion, flujo, mix, piloto } from './_lumbre';

export default class L6 extends FuPlate {
  maria = new Puppet('valentina');
  tNoche = 0; tDev = 0; tBat = 0; tEst = 0; tRec = 0; tSolar = 0; tDia = 0;
  kM: PupKey[] = [];
  override async load() { await this.maria.load(); }

  override setup() {
    const S = this.S, L = 'En la noche, cuando regresa';
    this.tNoche = S.word(L, 'noche').start;
    this.tDev = S.word(L, 'devuelven').start;
    this.tBat = S.word(L, 'batería').start;
    this.tEst = S.word(L, 'estación').start;
    this.tRec = S.word(L, 'recarga').start;
    this.tSolar = S.word(L, 'solar').start;
    this.tDia = S.word(L, 'día').start;
    this.kM = [{ at: 0, pose: 'neutral', head: 'sonrisa' }, { at: this.tDev, pose: 'explica', head: 'feliz' }, { at: this.tEst + 0.4, pose: 'saluda', head: 'feliz' }, { at: this.tRec + 0.6, pose: 'neutral', head: 'sonrisa' }];
  }

  draw(c: CanvasRenderingContext2D, t: number, _f: Frame): PostOverrides {
    const t0 = this.ctx.start;
    const night = 0.55 + 0.45 * fe((t - t0) / 1.6);
    cielo(c, night);
    // último resplandor del atardecer
    const hg = c.createLinearGradient(0, 500, 0, 930);
    hg.addColorStop(0, rgba(F.naranja, 0)); hg.addColorStop(1, rgba(F.naranja, 0.28 * (1 - fe((t - t0) / 3))));
    c.fillStyle = hg; c.fillRect(0, 500, 1920, 430);
    c.fillStyle = mix('#3A3733', '#1A1A1A', night); c.fillRect(0, 930, 1920, 150);

    // estación: la batería devuelta entra a la bahía
    const inBay = t > this.tEst;
    estacion(c, 620, 930, 0.8, t, { door: fe((t - this.tDev) / 0.6) * (1 - fe((t - this.tRec - 0.6) / 0.6)), store: 0.9 - 0.3 * fe((t - this.tRec) / 2.5), night, slots: [inBay ? 0.2 + 0.8 * fe((t - this.tRec) / 2.5) : -1, 1, 1, 1] });

    // María llega desde la izquierda con la batería
    const walk = fe((t - t0) / Math.max(1, this.tDev - t0));
    const mx = lerp(-150, 230, walk);
    const hop = walk < 1 ? Math.abs(Math.sin((t - t0) * 7)) * 10 : 0;
    this.maria.draw(c, mx, 935, 430, t, this.kM, { seed: 3, hop });
    if (!inBay) {
      const k = fe((t - this.tBat) / Math.max(0.3, this.tEst - this.tBat));
      bateria(c, lerp(mx + 90, 620 + 4 * 0.8, k), lerp(735, 930 - 300 * 0.8, k), lerp(0.48, 0.35, k), 0.2, { glow: 0.4 });
    }

    // ---- vista interna: el almacenamiento recarga las portátiles
    const pk = ein(t, this.tEst - 0.1, 0.8);
    if (pk > 0) {
      const x = 1060, y = 300, w = 764, h = 520;
      c.save(); c.globalAlpha = pk; c.translate(0, 30 * (1 - pk)); if (pk < 1) c.filter = `blur(${(6 * (1 - pk)).toFixed(2)}px)`;
      gridPanel(c, x, y, w, h, { fill: 'rgba(20,20,20,0.85)' });
      c.strokeStyle = rgba(F.hueso, 0.15); c.lineWidth = 1.5; c.strokeRect(x, y, w, h);
      tag(c, 'Dentro de la estación', x + 36, y + 52, { size: 20 });
      // almacenamiento (módulos fijos, cian)
      const st = 0.9 - 0.3 * fe((t - this.tRec) / 2.5);
      for (let i = 0; i < 4; i++) {
        const my = y + 380 - i * 74, fill = clamp(st * 4 - i);
        c.strokeStyle = F.cian; c.lineWidth = 2.5; c.strokeRect(x + 56, my, 170, 60);
        c.fillStyle = rgba(F.cian, 0.85); c.fillRect(x + 56, my + 60 * (1 - fill), 170, 60 * fill);
      }
      tag(c, 'Almacenamiento solar', x + 56, y + 480, { size: 18, col: F.cian });
      // flujo hacia las portátiles
      flujo(c, [[x + 236, y + 300], [x + 360, y + 300]], t, fe((t - this.tRec) / 0.5), F.lima, { speed: 180 });
      // 4 baterías portátiles que se llenan
      for (let i = 0; i < 4; i++) {
        const lv = clamp(0.15 + 0.85 * fe((t - this.tRec - i * 0.25) / 2.2));
        bateria(c, x + 440 + (i % 2) * 170, y + 210 + Math.floor(i / 2) * 200, 0.62, lv);
      }
      tag(c, 'Baterías portátiles', x + 440 - 50, y + 480, { size: 18, col: F.lima });
      c.restore();
      rise(c, t, this.tSolar, () => ft(c, 'Con la energía solar almacenada durante el día', x, y + h + 56, { w: 400, size: 28, col: F.grisClaro }), { dy: 12 });
    }

    // ---- texto
    secLabel(c, 'En la noche', 96, 150, { dark: true, alpha: ein(t, this.tNoche - 0.1, 0.6) });
    blurText(c, t, [{ s: 'Devuelve.', at: this.tDev, col: F.hueso }, { s: 'Recarga.', at: this.tRec, col: F.hueso }, { s: 'Repite.', at: this.tDia, col: F.lima }], 96, 250 + drift(t, 0, 2), { size: 80, ls: -0.045 });
    piloto(c, true);
    return {};
  }
}
