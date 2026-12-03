// 👉 AQUÍ SE REEMPLAZA ESTE CONTENIDO
// ESCENA 1 — El problema
// Voz: "En comunidades como Arusí, en el Chocó, la electricidad llega apenas unas horas durante la noche.
// Pero la vida no puede ponerse en pausa."
// El pueblo de palafitos junto al río pasa del día a la noche; las ventanas se encienden solo de noche.
// Arriba a la derecha, un reloj de 24 horas: 6 horas con luz (cian) y 18 sin suministro.
// "18 horas sin suministro eléctrico." En "Pero la vida…" vuelve el día y aparece María, la protagonista.
import type { Frame, PostOverrides } from '../engine/scene';
import { Puppet, type PupKey } from './_kit';
import { F, FuPlate, blurText, clamp, drift, ein, fe, ft, rgba, rise, secLabel, tag, type BW } from './_fu';
import { cielo, mix, piloto, pueblo } from './_lumbre';

export default class L1 extends FuPlate {
  maria = new Puppet('valentina');
  horas: BW[] = []; sin: BW[] = [];
  tAru = 0; tElec = 0; tHoras = 0; tNoche = 0; tPero = 0; tVida = 0; tPausa = 0;
  kMaria: PupKey[] = [];
  override async load() { await this.maria.load(); }

  override setup() {
    const S = this.S, L1 = 'En comunidades como', L2 = 'Pero la vida';
    this.tAru = S.word(L1, 'Arusí').start;
    this.tElec = S.word(L1, 'electricidad').start;
    this.tHoras = S.word(L1, 'horas').start;
    this.tNoche = S.word(L1, 'noche').start;
    this.tPero = S.line(L2).start;
    this.tVida = S.word(L2, 'vida').start;
    this.tPausa = S.word(L2, 'pausa').start;
    const tUnas = S.word(L1, 'unas').start, tDur = S.word(L1, 'durante').start;
    this.horas = [{ s: '18', at: tUnas, col: F.naranja }, { s: 'horas', at: this.tHoras, col: F.naranja }];
    this.sin = [{ s: 'sin', at: tDur }, { s: 'suministro', at: tDur + 0.15 }, { s: 'eléctrico.', at: this.tNoche }];
    this.kMaria = [{ at: 0, pose: 'neutral', head: 'sonrisa' }, { at: this.tVida, pose: 'saluda', head: 'feliz' }, { at: this.tPausa + 0.4, pose: 'explica', head: 'sonrisa' }];
  }

  draw(c: CanvasRenderingContext2D, t: number, _f: Frame): PostOverrides {
    const t0 = this.ctx.start;
    // día → noche (durante "la noche") → día otra vez (en "Pero la vida…")
    const night = fe((t - this.tHoras + 0.3) / 1.3) * (1 - fe((t - this.tVida + 0.2) / 1.4));
    const light = clamp(night * 1.4 - 0.2);
    cielo(c, night);
    // sol que baja y vuelve a subir
    const sy = 160 + 520 * night;
    const sg = c.createRadialGradient(1150, sy, 30, 1150, sy, 260);
    sg.addColorStop(0, rgba(F.naranja, 0.35 * (1 - night))); sg.addColorStop(1, rgba(F.naranja, 0));
    c.fillStyle = sg; c.fillRect(890, sy - 260, 520, 520);
    c.fillStyle = rgba(F.naranja, 1 - night); c.beginPath(); c.arc(1150, sy, 52, 0, Math.PI * 2); c.fill();
    const z = 1.06 - 0.06 * fe((t - t0) / 2);
    c.save(); c.translate(960, 900); c.scale(z, z); c.translate(-960, -900);
    pueblo(c, t, night, light);
    c.restore();

    const ink = mix(F.carbon, F.hueso, night);
    // ---- reloj de 24 horas
    const ck = ein(t, this.tElec - 0.2, 0.8);
    if (ck > 0) {
      const cx = 1560, cy = 330, r = 150;
      c.save(); c.globalAlpha = ck; if (ck < 1) c.filter = `blur(${(6 * (1 - ck)).toFixed(2)}px)`;
      const fill = fe((t - this.tElec) / Math.max(0.8, this.tNoche - this.tElec));
      for (let h = 0; h < 24; h++) {
        const a0 = -Math.PI / 2 + (h / 24) * Math.PI * 2 + 0.02, a1 = a0 + (Math.PI * 2) / 24 - 0.04;
        const on = h >= 18; // de 6 p. m. a medianoche: unas horas de luz
        const vis = h / 24 <= fill;
        c.strokeStyle = !vis ? rgba(ink, 0.12) : on ? F.cian : rgba(F.naranja, 0.85);
        c.lineWidth = 22; c.lineCap = 'butt';
        c.beginPath(); c.arc(cx, cy, r, a0, a1); c.stroke();
      }
      ft(c, '24 h', cx, cy + 14, { w: 500, size: 44, col: ink, align: 'center', ls: -0.03 });
      tag(c, 'Con luz', cx + r + 40, cy - 70, { col: F.cian, size: 18, alpha: clamp(fill * 3 - 2) });
      tag(c, 'Sin suministro', cx - r - 40, cy + r - 10, { col: F.naranja, size: 18, align: 'right', alpha: clamp(fill * 2) });
      c.restore();
    }

    // ---- texto
    secLabel(c, 'Arusí, Chocó', 96, 170, { dark: night > 0.5, alpha: ein(t, this.tAru - 0.1, 0.6) });
    blurText(c, t, this.horas, 96, 420 + drift(t, 0, 2), { size: 150, ls: -0.05 });
    blurText(c, t, this.sin, 96, 510 + drift(t, 0, 2), { size: 64, col: ink });

    // ---- María: la vida sigue
    const mk = ein(t, this.tPero - 0.1, 0.7);
    if (mk > 0) {
      c.save(); c.globalAlpha = mk;
      this.maria.draw(c, 1180 - 60 * (1 - mk), 1000, 470, t, this.kMaria, { seed: 3 });
      c.restore();
      rise(c, t, this.tVida + 0.2, () => secLabel(c, 'María', 1280, 560, { dark: night > 0.5 }), { dy: 14 });
    }
    piloto(c, night > 0.5);
    return {};
  }
}
