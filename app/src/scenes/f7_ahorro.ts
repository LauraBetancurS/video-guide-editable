// 👉 AQUÍ SE REEMPLAZA ESTE CONTENIDO
// ESCENA 7 — Cómo se paga (fondo hueso)
// Voz: "Mientras lo paga, su empresa ya se queda con una parte de ese ahorro. Y el banco es suyo desde el
// primer día."
// Una barra de "ahorro / mes" se dibuja y en "queda" se divide en dos: una parte paga el equipo (carbón)
// y la otra, en lima, va a "su empresa". Luego "El banco es suyo desde el día 1" (segunda parte en gris).
import type { Frame, PostOverrides } from '../engine/scene';
import { F, FuPlate, blurText, clamp, drift, ein, fe, ft, hline, ico, iconBox, lerp, rise, secLabel, tag, type BW } from './_fu';

export default class F7 extends FuPlate {
  suyo: BW[] = [];
  tMient = 0; tPaga = 0; tEmp = 0; tQueda = 0; tParte = 0; tBanco = 0;

  override setup() {
    const S = this.S, L1 = 'Mientras lo paga', L2 = 'el banco es suyo';
    this.tMient = S.line(L1).start;
    this.tPaga = S.word(L1, 'paga').start;
    this.tEmp = S.word(L1, 'empresa').start;
    this.tQueda = S.word(L1, 'queda').start;
    this.tParte = S.word(L1, 'parte').start;
    this.tBanco = S.word(L2, 'banco').start;
    const w = (q: string, n = 0) => S.word(L2, q, n).start;
    this.suyo = [
      { s: 'El', at: w('el'), col: F.carbon }, { s: 'banco', at: w('banco'), col: F.carbon }, { s: 'es', at: w('es'), col: F.carbon }, { s: 'suyo', at: w('suyo'), col: F.carbon },
      { s: 'desde', at: w('desde'), col: F.grisResalte }, { s: 'el', at: w('el', 1), col: F.grisResalte }, { s: 'día', at: w('primer'), col: F.grisResalte }, { s: '1', at: w('día'), col: F.grisResalte },
    ];
  }

  draw(c: CanvasRenderingContext2D, t: number, _f: Frame): PostOverrides {
    c.fillStyle = F.hueso; c.fillRect(0, 0, 1920, 1080);
    secLabel(c, 'Cómo se paga', 96, 150, { alpha: ein(t, this.tMient - 0.1, 0.6) });

    // ---- la barra del ahorro
    const x0 = 96, W = 1728, y = 330 + drift(t, 0, 2), h = 170, gap = 16;
    rise(c, t, this.tMient, () => tag(c, 'Ahorro / mes', x0, 280, { col: F.grisTexto }), { dy: 16 });
    const grow = fe((t - this.tMient) / 1.0);
    const sp = fe((t - this.tQueda) / 0.8); // se divide
    const split = 0.62; // parte que paga el equipo
    if (grow > 0) {
      const wA = lerp(W * grow, W * split - gap / 2, sp);
      c.fillStyle = F.carbon; c.fillRect(x0, y, wA, h);
      if (sp > 0) {
        const xb = x0 + W * split + gap / 2, wB = W * (1 - split) - gap / 2;
        c.save(); c.globalAlpha = clamp(sp * 1.5);
        c.fillStyle = F.lima; c.fillRect(xb + 40 * (1 - sp), y, wB, h);
        tag(c, 'Su empresa', xb + 36, y + 60, { col: F.carbon, size: 22, brackets: false });
        ft(c, 'Se queda con una parte', xb + 36, y + 128, { w: 500, size: 40, col: F.carbon, ls: -0.03 });
        c.restore();
      }
      rise(c, t, this.tPaga - 0.1, () => {
        tag(c, 'Paga el equipo', x0 + 36, y + 60, { col: F.grisClaro, size: 22, brackets: false });
        ft(c, 'Mientras lo paga', x0 + 36, y + 128, { w: 500, size: 40, col: F.hueso, ls: -0.03 });
      }, { dy: 14 });
    }
    // escala de tiempo bajo la barra
    hline(c, x0, y + h + 50, W, fe((t - this.tParte) / 1.2), F.gris2, 2);
    c.fillStyle = F.lima; c.fillRect(x0, y + h + 42, 16 * ein(t, this.tBanco + 0.6, 0.4), 16);
    rise(c, t, this.tBanco + 0.6, () => {
      tag(c, 'Desde el primer día', x0, y + h + 92, { col: F.grisTexto, size: 20, brackets: false });
    }, { dy: 10 });

    // ---- "El banco es suyo desde el día 1"
    rise(c, t, this.tBanco - 0.15, () => iconBox(c, 96, 700, ico.shield), { dy: 20 });
    blurText(c, t, this.suyo, 220, 772 + drift(t, 1, 2), { size: 96, ls: -0.045 });
    return {};
  }
}
