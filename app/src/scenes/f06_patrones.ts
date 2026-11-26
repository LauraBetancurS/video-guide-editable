// 👉 AQUÍ SE REEMPLAZA ESTE CONTENIDO
// ESCENA 6 — Patrones, escenarios y oportunidades (fondo azul)
// Voz: "A partir de ellas, construimos patrones de cambio, escenarios futuros y oportunidades estratégicas,
// respaldadas por fuentes verificables."
// Nueve scan cards sueltas se agrupan en tres clústeres (patrones), cada uno con su vector DE → A.
// Abajo aparecen los escenarios (matriz 2 × 2) y las tarjetas de oportunidad; con "verificables" cada
// pieza recibe su check verde.
import type { Frame, PostOverrides } from '../engine/scene';
import { C, Plate, at, clamp, decor, doodle, ease, float, hexA, inn, lerp, pop, rrect, text } from './_kit';
import { arrow, box, ln, rng, scanCard, tag, verified } from './_foresight';

export default class F06 extends Plate {
  tEl = 0; tPat = 0; tEsc = 0; tOpo = 0; tFue = 0; tVer = 0;

  override setup() {
    const S = this.S, L = 'A partir de ellas';
    this.prevBg = C.blanco;
    this.tEl = S.word(L, 'ellas').start;
    this.tPat = S.word(L, 'patrones').start;
    this.tEsc = S.word(L, 'escenarios').start;
    this.tOpo = S.word(L, 'oportunidades').start;
    this.tFue = S.word(L, 'fuentes').start;
    this.tVer = S.word(L, 'verificables').start;
  }

  draw(c: CanvasRenderingContext2D, t: number, _f: Frame): PostOverrides {
    c.fillStyle = C.azul; c.fillRect(0, 0, 1920, 1080);
    decor(c, t, true, 61);
    const t0 = this.ctx.start;

    // título: Patrones. Escenarios. Oportunidades.
    const heads: [number, string, number][] = [[this.tPat, 'Patrones.', 480], [this.tEsc, 'Escenarios.', 940], [this.tOpo, 'Oportunidades.', 1450]];
    heads.forEach(([tw, s, x]) => {
      const k = inn(t, tw - 0.06, 0.4);
      text(c, s, x, 130 + (1 - k) * 30, { w: 800, size: 60, col: C.blanco, align: 'center', alpha: k });
    });

    // nueve scan cards: sueltas → tres clústeres
    const g = ease.inOutCubic(clamp((t - this.tPat + 0.1) / 0.7));
    const r = rng(12);
    const cols = [C.azul, C.morado, C.verde];
    for (let i = 0; i < 9; i++) {
      const sx = 200 + r() * 1520, sy = 260 + r() * 380, sr = (r() - 0.5) * 0.5;
      const cl = i % 3, j = Math.floor(i / 3);
      const cx = 480 + cl * 480 + (j - 1) * 40, cy = 330 + (j - 1) * 22;
      const k = pop(t, t0 + 0.1 + i * 0.07, 0.4);
      at(c, lerp(sx, cx, g), lerp(sy, cy, g) + float(t, i, 4, 1.2), { s: k * lerp(0.8, 0.72, g), r: lerp(sr, (j - 1) * 0.08, g) }, () => scanCard(c, 260, i, { col: cols[cl]! }));
    }
    // vectores DE → A debajo de cada clúster
    for (let cl = 0; cl < 3; cl++) {
      const k = inn(t, this.tPat + 0.5 + cl * 0.2, 0.4);
      if (k <= 0) continue;
      const x = 480 + cl * 480;
      at(c, x, 500, { a: k, dy: (1 - k) * 16 }, () => {
        box(c, -190, -30, 380, 60, 30, hexA(C.blanco, 0.16), { shadow: 0 });
        text(c, 'DE', -150, 10, { w: 800, size: 24, col: C.amarillo });
        c.fillStyle = hexA(C.blanco, 0.7); rrect(c, -110, -6, 70, 12, 6); c.fill();
        arrow(c, -25, 0, 25, 0, inn(t, this.tPat + 0.7 + cl * 0.2, 0.3), C.amarillo, 5);
        text(c, 'A', 45, 10, { w: 800, size: 24, col: C.amarillo });
        c.fillStyle = C.blanco; rrect(c, 75, -6, 90, 12, 6); c.fill();
      });
    }

    // escenarios: matriz 2 × 2
    const ek = pop(t, this.tEsc - 0.05, 0.45);
    at(c, 640, 775 + float(t, 3, 4, 1.2), { s: ek * 0.88 }, () => {
      box(c, -230, -150, 460, 300, 26, C.blanco);
      ln(c, C.gris2, 4);
      c.beginPath(); c.moveTo(-200, 0); c.lineTo(200, 0); c.moveTo(0, -125); c.lineTo(0, 125); c.stroke();
      const q = [C.verde, C.amarillo, C.naranja, C.morado];
      for (let i = 0; i < 4; i++) {
        const k = pop(t, this.tEsc + 0.2 + i * 0.12, 0.35);
        const x = (i % 2 ? 1 : -1) * 100, y = (i < 2 ? -1 : 1) * 62;
        at(c, x, y, { s: k }, () => { c.fillStyle = q[i]!; c.beginPath(); c.roundRect(-70, -34, 140, 68, 16); c.fill(); text(c, `E${i + 1}`, 0, 11, { w: 800, size: 30, col: i === 1 ? C.azul : C.blanco, align: 'center' }); });
      }
      at(c, 200, -130, {}, () => verified(c, 26, pop(t, this.tVer, 0.35)));
    });
    text(c, 'Escenarios futuros', 640, 950, { w: 700, size: 32, col: C.blanco, align: 'center', alpha: ek });

    // oportunidades
    for (let i = 0; i < 3; i++) {
      const k = pop(t, this.tOpo + i * 0.18, 0.42);
      at(c, 1180 + i * 190, 775 + float(t, i + 5, 4, 1.4), { s: k, r: (i - 1) * 0.04 }, () => {
        box(c, -80, -110, 160, 220, 20, C.blanco);
        c.fillStyle = C.amarillo; c.beginPath(); c.arc(0, -50, 34, 0, Math.PI * 2); c.fill();
        doodle(c, 'star', 0, -50, 20, C.azul);
        c.fillStyle = C.gris2; rrect(c, -55, 10, 110, 12, 6); c.fill(); rrect(c, -55, 34, 80, 12, 6); c.fill();
        c.fillStyle = hexA(C.azul, 0.8); rrect(c, -55, 66, 70, 22, 11); c.fill();
        at(c, 70, -100, {}, () => verified(c, 22, pop(t, this.tVer + 0.1 + i * 0.08, 0.35)));
      });
    }
    text(c, 'Oportunidades estratégicas', 1370, 950, { w: 700, size: 32, col: C.blanco, align: 'center', alpha: inn(t, this.tOpo, 0.4) });

    // checks en los clústeres + etiqueta de fuentes
    for (let cl = 0; cl < 3; cl++) at(c, 480 + cl * 480 + 120, 230, {}, () => verified(c, 24, pop(t, this.tVer + cl * 0.08, 0.35)));
    const fk = pop(t, this.tFue - 0.05, 0.4);
    at(c, 960, 588, { s: fk }, () => tag(c, '✓ Fuentes verificables', 28, C.verde, C.blanco, { w: 800 }));
    void this.tEl;
    return {};
  }
}
