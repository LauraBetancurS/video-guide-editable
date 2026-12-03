// 👉 AQUÍ SE REEMPLAZA ESTE CONTENIDO
// ESCENA 4 — Recoger la batería (mañana, fondo claro)
// Voz: "Cada mañana, las familias recogen una batería cargada por solo dos mil pesos, a través de un custodio
// de su propia comunidad."
// María llega a la estación. El custodio (de la comunidad) abre la compuerta lima y le entrega una batería
// portátil lima con naranja. "$2.000 COP por intercambio" (tarifa por validar).
import type { Frame, PostOverrides } from '../engine/scene';
import { Puppet, type PupKey } from './_kit';
import { F, FuPlate, blurText, clamp, drift, ein, eout, fe, ft, lerp, rise, secLabel, tag, type BW } from './_fu';
import { bateria, estacion, piloto, sol } from './_lumbre';

export default class L4 extends FuPlate {
  maria = new Puppet('valentina');
  custodio = new Puppet('andres');
  precio: BW[] = [];
  tMan = 0; tFam = 0; tRec = 0; tBat = 0; tCarg = 0; tDos = 0; tPesos = 0; tCust = 0;
  kM: PupKey[] = []; kC: PupKey[] = [];
  override async load() { await Promise.all([this.maria.load(), this.custodio.load()]); }

  override setup() {
    const S = this.S, L = 'Cada mañana';
    this.tMan = S.word(L, 'mañana').start;
    this.tFam = S.word(L, 'familias').start;
    this.tRec = S.word(L, 'recogen').start;
    this.tBat = S.word(L, 'batería').start;
    this.tCarg = S.word(L, 'cargada').start;
    this.tDos = S.word(L, 'dos').start;
    this.tPesos = S.word(L, 'pesos').start;
    this.tCust = S.word(L, 'custodio').start;
    this.precio = [{ s: '$2.000', at: this.tDos, col: F.naranja }, { s: 'COP', at: this.tPesos, col: F.naranja, w: 400 }];
    this.kM = [{ at: 0, pose: 'neutral', head: 'sonrisa' }, { at: this.tBat - 0.1, pose: 'explica', head: 'feliz' }, { at: this.tCarg + 0.5, pose: 'neutral', head: 'sonrisa' }];
    this.kC = [{ at: 0, pose: 'neutral', head: 'sonrisa' }, { at: this.tMan, pose: 'saluda', head: 'feliz', flip: true }, { at: this.tRec, pose: 'explica', head: 'sonrisa', flip: true }, { at: this.tCust, pose: 'neutral', head: 'sonrisa', flip: true }];
  }

  draw(c: CanvasRenderingContext2D, t: number, _f: Frame): PostOverrides {
    const t0 = this.ctx.start;
    // mañana: cielo claro con un toque cian, sol naranja subiendo
    const g = c.createLinearGradient(0, 0, 0, 900);
    g.addColorStop(0, '#E8FDFE'); g.addColorStop(1, F.hueso);
    c.fillStyle = g; c.fillRect(0, 0, 1920, 1080);
    sol(c, 1720, 260 - 40 * fe((t - t0) / 4), 40, t);
    c.fillStyle = '#EFEAE0'; c.fillRect(0, 930, 1920, 150);

    // estación (la misma de la escena anterior)
    const door = fe((t - this.tRec + 0.2) / 0.6);
    const taken = t > this.tBat; // la primera batería sale de la bahía
    estacion(c, 1440, 930, 0.82, t, { door, store: 0.9, slots: [taken ? -1 : 1, 1, 1, 1] });

    // custodio junto a la estación
    this.custodio.draw(c, 1090, 935, 450, t, this.kC, { seed: 5 });
    rise(c, t, this.tCust - 0.1, () => { secLabel(c, 'Custodio de la comunidad', 900, 360); }, { dy: 14 });

    // María llega caminando desde la izquierda
    const walk = fe((t - t0 - 0.1) / Math.max(1, this.tRec - t0));
    const mx = lerp(-160, 760, walk);
    const hop = walk < 1 ? Math.abs(Math.sin((t - t0) * 7)) * 10 : 0;
    this.maria.draw(c, mx, 935, 450, t, this.kM, { seed: 3, hop });
    rise(c, t, this.tFam, () => secLabel(c, 'María', mx - 40, 430), { dy: 14 });

    // la batería: de la bahía a las manos del custodio y luego a María
    const bk1 = fe((t - this.tBat) / 0.45), bk2 = fe((t - this.tCarg) / 0.55);
    if (t > this.tBat) {
      const p0 = [1440 + 4 * 0.82, 930 - 300 * 0.82], p1 = [1000, 700], p2 = [mx + 90, 735];
      const x = lerp(lerp(p0[0]!, p1[0]!, bk1), p2[0]!, bk2), y = lerp(lerp(p0[1]!, p1[1]!, bk1), p2[1]!, bk2) - Math.sin(bk2 * Math.PI) * 50;
      bateria(c, x, y + drift(t, 2, 2), lerp(0.44, 0.5, bk1), 1, { glow: 0.6 });
      rise(c, t, this.tCarg, () => tag(c, 'Cargada', x, y - 90, { col: F.carbon, size: 18, align: 'center', alpha: eout(t, this.tCarg + 1.3) }), { dy: 10 });
    }

    // ---- precio
    secLabel(c, 'Cada mañana', 96, 170, { alpha: ein(t, this.tMan - 0.1, 0.6) });
    rise(c, t, this.tDos - 0.3, () => tag(c, 'Por intercambio', 96, 250, { col: F.grisTexto }), { dy: 14 });
    blurText(c, t, this.precio, 96, 380 + drift(t, 0, 2), { size: 130, ls: -0.05 });
    rise(c, t, this.tPesos + 0.4, () => ft(c, 'Tarifa por validar', 96, 440, { w: 400, size: 24, col: F.grisTexto }), { dy: 10 });
    void clamp;
    piloto(c, false);
    return {};
  }
}
