// 👉 AQUÍ SE REEMPLAZA ESTE CONTENIDO
// ESCENA 5 — Uso en el hogar (interior, blanco cálido)
// Voz: "Durante el día, pueden cargar sus celulares, encender luces, utilizar radios e incluso alimentar
// computadores portátiles compatibles."
// María en su casa con la batería. De la batería salen flujos lima a cuatro aparatos de bajo consumo, que se
// encienden cuando la voz los nombra: celular (se carga), luz LED, radio y computador portátil.
import type { Frame, PostOverrides } from '../engine/scene';
import { Puppet, type PupKey } from './_kit';
import { F, FuPlate, blurText, drift, ein, fe, rise, secLabel, tag, type BW } from './_fu';
import { aparato, bateria, flujo, piloto } from './_lumbre';

export default class L5 extends FuPlate {
  maria = new Puppet('valentina');
  head: BW[] = [];
  tDur = 0; tCel = 0; tLuz = 0; tRad = 0; tComp = 0; tCompat = 0;
  kM: PupKey[] = [];
  override async load() { await this.maria.load(); }

  override setup() {
    const S = this.S, L = 'Durante el día, pueden';
    this.tDur = S.line(L).start;
    this.tCel = S.word(L, 'celulares').start;
    this.tLuz = S.word(L, 'luces').start;
    this.tRad = S.word(L, 'radios').start;
    this.tComp = S.word(L, 'computadores').start;
    this.tCompat = S.word(L, 'compatibles').start;
    const tDia = S.word(L, 'día').start;
    this.head = [{ s: 'Energía', at: this.tDur }, { s: 'para', at: this.tDur + 0.15 }, { s: 'tu', at: this.tDur + 0.3 }, { s: 'día', at: tDia, col: F.naranja }, { s: 'a', at: tDia + 0.1, col: F.naranja }, { s: 'día.', at: tDia + 0.2, col: F.naranja }];
    this.kM = [{ at: 0, pose: 'explica', head: 'sonrisa' }, { at: this.tLuz, pose: 'senala', head: 'feliz' }, { at: this.tComp, pose: 'explica', head: 'feliz' }];
  }

  draw(c: CanvasRenderingContext2D, t: number, _f: Frame): PostOverrides {
    // interior de madera, luz de día
    c.fillStyle = F.hueso; c.fillRect(0, 0, 1920, 1080);
    c.strokeStyle = 'rgba(26,26,26,0.05)'; c.lineWidth = 2;
    for (let x = 60; x < 1920; x += 120) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, 900); c.stroke(); }
    c.fillStyle = '#EFEAE0'; c.fillRect(0, 900, 1920, 180);
    // mesa
    c.fillStyle = F.carbon; c.fillRect(700, 760, 1120, 14);

    // la batería sobre la mesa
    const lvl = 1 - 0.3 * fe((t - this.tCel) / 7);
    const bx = 860, by = 664;
    bateria(c, bx, by + drift(t, 0, 2), 0.8, lvl, { glow: 0.7 });
    tag(c, 'Batería portátil', bx, 840, { col: F.grisTexto, size: 18, align: 'center', alpha: ein(t, this.tDur, 0.6) });

    // aparatos de bajo consumo: cada uno se enciende cuando la voz lo nombra
    const items: [number, number, number, string, (k: number) => void][] = [
      [1150, 360, this.tCel, 'Celular', (k) => aparato.celular(c, 120, F.carbon, k)],
      [1500, 360, this.tLuz, 'Luz LED', (k) => aparato.lampara(c, 120, F.carbon, k)],
      [1150, 640, this.tRad, 'Radio', (k) => aparato.radio(c, 120, F.carbon, k, t)],
      [1500, 640, this.tComp, 'Portátil compatible', (k) => aparato.portatil(c, 150, F.carbon, k)],
    ];
    items.forEach(([x, y, at, lab, fn], i) => {
      const k = ein(t, at - 0.15, 0.6);
      if (k <= 0) return;
      flujo(c, [[bx + 70, by - 40 + i * 20], [x - 90, by - 40 + i * 20], [x - 90, y], [x - 70, y]], t, fe((t - at + 0.2) / 0.5), F.lima, { speed: 200 });
      c.save(); c.globalAlpha = k; c.translate(x + 20, y + drift(t, i, 2) - 20 * (1 - k)); if (k < 1) c.filter = `blur(${(6 * (1 - k)).toFixed(2)}px)`;
      fn(fe((t - at) / 0.8));
      c.restore();
      tag(c, lab, x + 20, y + 110, { col: F.carbon, size: 18, align: 'center', alpha: k });
    });

    // María
    this.maria.draw(c, 400, 1000, 500, t, this.kM, { seed: 3 });

    // ---- texto
    secLabel(c, 'Durante el día', 96, 150, { alpha: ein(t, this.tDur - 0.1, 0.6) });
    blurText(c, t, this.head, 96, 260 + drift(t, 1, 2), { size: 72, maxW: 900 });
    piloto(c, false);
    return {};
  }
}
