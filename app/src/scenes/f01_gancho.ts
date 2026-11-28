// 👉 AQUÍ SE REEMPLAZA ESTE CONTENIDO
// ESCENA 1 — Gancho (fondo papel)
// Voz: "Imagina un informe sobre el futuro de tu empresa. Riguroso. Profundo. Lleno de escenarios… y que casi
// nadie lee."
// Cae un informe de foresight sobre la mesa ("El futuro de tu empresa"). A la derecha se pegan tres tiras:
// Riguroso, Profundo, Lleno de escenarios. Con "nadie" el informe se llena de polvo, las tiras se apagan y cae
// el sello amarillo "…y casi nadie lee".
import type { Frame, PostOverrides } from '../engine/scene';
import { C, Plate, at, burst, clamp, decor, doodle, ease, float, hexA, inn, pop, stampShake, tape, text, tornPaper } from './_kit';
import { informe, r01 } from './_fv';

export default class F01 extends Plate {
  tInf = 0; tFut = 0; tEmp = 0; tRig = 0; tProf = 0; tLleno = 0; tY = 0; tNadie = 0; tLee = 0;

  override setup() {
    const S = this.S, L1 = 'Imagina un informe', L2 = 'Riguroso. Profundo';
    this.prevBg = C.azul;
    this.tInf = S.word(L1, 'informe').start;
    this.tFut = S.word(L1, 'futuro').start;
    this.tEmp = S.word(L1, 'empresa').start;
    this.tRig = S.word(L2, 'Riguroso').start;
    this.tProf = S.word(L2, 'Profundo').start;
    this.tLleno = S.word(L2, 'Lleno').start;
    this.tY = S.word(L2, 'y').start;
    this.tNadie = S.word(L2, 'nadie').start;
    this.tLee = S.word(L2, 'lee').start;
  }

  draw(c: CanvasRenderingContext2D, t: number, _f: Frame): PostOverrides {
    decor(c, t, false, 101);
    const [sx, sy] = stampShake(t, this.tLee + 0.2, 9);
    c.save(); c.translate(sx, sy);

    // ---- "Imagina un informe sobre el futuro de tu empresa" (titular arriba)
    const hk = inn(t, this.tInf - 0.3, 0.45);
    text(c, 'Imagina un informe…', 560, 150 + (1 - hk) * 20, { w: 700, size: 46, col: hexA(C.azul, hk), align: 'center' });

    // ---- el informe cae sobre la mesa
    const dk = ease.outBack(clamp((t - this.tInf) / 0.55), 1.3);
    const dust = inn(t, this.tNadie, 0.9);
    const tilt = -0.06 - 0.05 * dust;
    if (dk > 0) {
      at(c, 560, 580 + (1 - dk) * -260 + float(t, 0, 4, 1.1) * (1 - dust), { s: 0.6 + 0.4 * dk, r: tilt, a: clamp(dk * 2) }, () => {
        informe(c, 460, 620, { title: t > this.tFut ? 'El futuro de tu empresa' : undefined, sub: t > this.tEmp ? 'Informe de foresight' : undefined, dust });
      });
      if (dk >= 1) tape(c, 560 - 180, 280, 130, -0.5, undefined, 3);
    }
    // polvo que cae (determinista)
    if (dust > 0) {
      for (let i = 0; i < 40; i++) {
        const ph = (i * 0.137) % 1, sp = 0.35 + r01(i, 3) * 0.3;
        const y = 260 + (((t - this.tNadie) * sp * 200 + ph * 640) % 640);
        const x = 330 + r01(i, 7) * 460 + Math.sin(t * 1.3 + i) * 10;
        c.fillStyle = `rgba(140,128,105,${0.35 * dust})`;
        c.beginPath(); c.arc(x, y, 2 + r01(i, 9) * 3, 0, Math.PI * 2); c.fill();
      }
      // una telaraña en la esquina
      c.save(); c.strokeStyle = hexA(C.gris1, 0.55 * dust); c.lineWidth = 2.5;
      const cx = 790, cy = 275;
      for (let a = 0; a < 5; a++) { const an = Math.PI / 2 + (a * Math.PI) / 8; c.beginPath(); c.moveTo(cx, cy); c.lineTo(cx + Math.cos(an) * 120, cy + Math.sin(an) * 120); c.stroke(); }
      for (let r = 1; r <= 3; r++) { c.beginPath(); for (let a = 0; a < 5; a++) { const an = Math.PI / 2 + (a * Math.PI) / 8; const x = cx + Math.cos(an) * r * 38, y = cy + Math.sin(an) * r * 38; if (a) c.lineTo(x, y); else c.moveTo(x, y); } c.stroke(); }
      c.restore();
    }

    // ---- las tres cualidades, en tiras de papel
    const dim = 1 - 0.5 * inn(t, this.tY, 0.5);
    const tags: [number, string, string, string][] = [
      [this.tRig, 'Riguroso.', C.azul, C.blanco],
      [this.tProf, 'Profundo.', C.blanco, C.azul],
      [this.tLleno, 'Lleno de escenarios…', C.morado, C.blanco],
    ];
    tags.forEach(([tw, label, bg, ink], i) => {
      const k = ease.outBack(clamp((t - tw + 0.05) / 0.4), 1.6);
      if (k <= 0) return;
      const x = 1340 + (i === 1 ? 70 : i === 2 ? 20 : -40), y = 250 + i * 150;
      const w = i === 2 ? 640 : 440;
      at(c, x, y + float(t, i + 1, 4, 1.3), { s: k, r: (i % 2 ? 0.03 : -0.025), a: dim }, () => {
        tornPaper(c, w, 116, bg, 11 + i, { tear: 8 });
        text(c, label, 0, 22, { w: 800, size: 60, col: ink, align: 'center' });
      });
      if (k >= 1) tape(c, x - w / 2 + 30, y - 52, 100, -0.45, undefined, 12 + i);
    });

    // ---- "…y que casi nadie lee." cae como sello
    const st = clamp((t - this.tLee) / 0.22);
    if (st > 0) {
      at(c, 1350, 790 + float(t, 6, 4, 1.2), { s: 2.1 - 1.1 * ease.inQuad(st), r: -0.03, a: clamp(st * 2) }, () => {
        tornPaper(c, 780, 160, C.amarillo, 15, { tear: 10 });
        text(c, '…y casi nadie lee.', 0, 28, { w: 800, size: 72, col: C.azul, align: 'center' });
      });
      burst(c, 1350, 790, t, this.tLee + 0.22, C.naranja, 330, 14);
    }
    const nk = pop(t, this.tNadie - 0.05, 0.4);
    if (nk > 0 && st <= 0) text(c, 'casi nadie…', 1350, 810, { w: 700, size: 56, col: hexA(C.naranja, nk), align: 'center', italic: true });
    doodle(c, 'spiral', 1760, 950, 30, C.naranja, ease.inOutCubic(clamp((t - this.tLee - 0.3) / 0.5)));
    c.restore();
    return {};
  }
}
