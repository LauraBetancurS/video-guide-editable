// 👉 AQUÍ SE REEMPLAZA ESTE CONTENIDO
// INICIO — despedida de Helena (fondo azul → blanco → negro para el corte)
// 1. "Hay personas… / …que dejan huella."  ("huella" en amarillo, con subrayado)
// 2. "Clase tras clase, / semestre tras semestre, / nos enseñaste a llegar lejos."  (la cenefa avanza como un trayecto;
//    "lejos" entra en un bloque blanco)
// 3. Círculo blanco: "Helena," letra por letra en azul + "estas son algunas palabras / de quienes más te quieren." + corazón
// 4. Fundido a negro (aquí se corta para poner los videos) y, justo antes del cierre, el azul vuelve.
import type { Frame, PostOverrides } from '../engine/scene';
import { C, Plate, at, clamp, decor, doodle, ease, float, inn, kinetic, measureText, spoken, type KWordT } from './_kit';
import { MX, cenefa, letras, salida } from './_monitoria';

export default class M1 extends Plate {
  override footer = false;
  l1: KWordT[] = []; l2: KWordT[] = []; l2b: KWordT[] = [];
  l3: KWordT[] = []; l4: KWordT[] = []; l5: KWordT[] = []; l5b: KWordT[] = [];
  l7: KWordT[] = []; l8: KWordT[] = [];
  tHuella = 0; outA = 0; outB = 0; tBlanco = 0; tHelena = 0; tFin = 0; tNegro = 0; tAzul = 0;

  override setup() {
    const S = this.S;
    this.l1 = spoken(S, 'Hay personas');
    this.l2 = spoken(S, 'que dejan huella', 'que', 'dejan');
    this.l2b = spoken(S, 'que dejan huella', 'huella.');
    this.tHuella = S.word('que dejan huella', 'huella').start;
    this.outA = S.line('Clase tras clase').start - 0.55;

    this.l3 = spoken(S, 'Clase tras clase');
    this.l4 = spoken(S, 'semestre tras semestre');
    this.l5 = spoken(S, 'nos enseñaste a llegar', 'nos', 'llegar');
    this.l5b = spoken(S, 'nos enseñaste a llegar', 'lejos.');
    this.outB = S.line('Helena,').start - 0.75;

    this.tBlanco = S.line('Helena,').start - 0.45;
    this.tHelena = S.word('Helena,', 'Helena').start - 0.1;
    this.l7 = spoken(S, 'estas son algunas palabras');
    this.l8 = spoken(S, 'de quienes más te quieren');
    this.tFin = S.line('de quienes más te quieren').end;
    this.tNegro = this.tFin + 2.8;
    this.tAzul = S.line('Gracias por enseñarnos').start - 0.7;
  }

  draw(c: CanvasRenderingContext2D, t: number, _f: Frame): PostOverrides {
    c.fillStyle = C.azul; c.fillRect(0, 0, 1920, 1080);
    decor(c, t, true, 21);

    // 1 — Hay personas… que dejan huella.
    if (t < this.outA + 0.5) {
      at(c, 0, float(t, 0, 4, 0.9), salida(t, this.outA), () => {
        kinetic(c, t, this.l1, MX, 470, { w: 800, size: 130, col: C.blanco });
        const w2 = kinetic(c, t, this.l2, MX, 630, { w: 800, size: 130, col: C.blanco });
        const xh = MX + w2 + measureText(c, ' ', 800, 130);
        kinetic(c, t, this.l2b, xh, 630, { w: 800, size: 130, col: C.amarillo });
        const kh = ease.inOutCubic(clamp((t - this.tHuella - 0.3) / 0.5));
        if (kh > 0) { c.fillStyle = C.amarillo; c.fillRect(xh, 665, measureText(c, 'huella', 800, 130) * kh, 12); }
      });
    }

    // 2 — Clase tras clase, semestre tras semestre, nos enseñaste a llegar lejos.
    if (t > this.outA && t < this.outB + 0.5) {
      at(c, 0, float(t, 1, 4, 0.9), salida(t, this.outB), () => {
        kinetic(c, t, this.l3, MX, 330, { w: 700, size: 100, col: C.blanco });
        kinetic(c, t, this.l4, MX, 460, { w: 700, size: 100, col: C.blanco });
        const w5 = kinetic(c, t, this.l5, MX, 650, { w: 800, size: 112, col: C.blanco });
        // "lejos." en un bloque blanco (logo positivo: azul sobre blanco)
        const xl = MX + w5 + measureText(c, ' ', 800, 112) + 30, wl = measureText(c, 'lejos.', 800, 112);
        const kb = ease.outCubic(clamp((t - this.l5b[0]!.at + 0.12) / 0.4));
        if (kb > 0) { c.fillStyle = C.blanco; c.fillRect(xl - 22, 650 - 98, (wl + 44) * kb, 128); }
        kinetic(c, t, this.l5b, xl, 650, { w: 800, size: 112, col: C.azul });
        // la cenefa avanza con cada palabra: el trayecto
        const ws = [...this.l3, ...this.l4, ...this.l5, ...this.l5b];
        const k = ws.reduce((a, w) => a + inn(t, w.at, 0.6), 0) / ws.length;
        cenefa(c, MX, 820, 1920 - 2 * MX, 70, k, C.blanco, 16, 7);
      });
    }

    // 3 — Helena, estas son algunas palabras de quienes más te quieren.
    const r = ease.inOutCubic(clamp((t - this.tBlanco) / 0.65));
    if (r > 0) {
      c.save();
      c.beginPath(); c.arc(1500, 540, 2300 * r, 0, Math.PI * 2); c.clip();
      c.fillStyle = C.blanco; c.fillRect(0, 0, 1920, 1080);
      decor(c, t, false, 22);
      const fy = float(t, 2, 4, 0.9);
      letras(c, t, 'Helena,', MX - 8, 500 + fy, this.tHelena, { size: 240, w: 800, col: C.azul, paso: 0.08 });
      kinetic(c, t, this.l7, MX, 660 + fy, { w: 500, size: 66, col: C.negro });
      const w8 = kinetic(c, t, this.l8, MX, 750 + fy, { w: 700, size: 66, col: C.azul });
      doodle(c, 'heart', MX + w8 + 60, 728 + fy, 30, C.naranja, ease.inOutCubic(clamp((t - this.tFin - 0.1) / 0.7)));
      cenefa(c, MX, 860, 560, 40, inn(t, this.tHelena + 0.3, 0.9), C.azul, 10, 6);
      c.restore();
    }

    // 4 — fundido a negro para el corte; el azul vuelve justo antes del cierre
    const kn = ease.inOutCubic(clamp((t - this.tNegro) / 0.7));
    if (kn > 0) { c.fillStyle = `rgba(0,0,0,${kn})`; c.fillRect(0, 0, 1920, 1080); }
    if (t >= this.tAzul) { c.fillStyle = C.azul; c.fillRect(0, 0, 1920, 1080); decor(c, t, true, 31); }
    return {};
  }
}
