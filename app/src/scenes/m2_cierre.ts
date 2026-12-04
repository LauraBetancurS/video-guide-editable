// 👉 AQUÍ SE REEMPLAZA ESTE CONTENIDO
// CIERRE — despedida de Helena (fondo azul)
// 1. "Gracias por enseñarnos" + tres bloques de color: "con paciencia," (blanco), "con pasión," (naranja),
//    "con el corazón." (amarillo)
// 2. "Lo que sembraste / se queda con nosotros." — barras que crecen desde abajo, como lo que se siembra
// 3. "Gracias, Helena." ("Helena" letra por letra en amarillo) + "Siempre serás parte de Icesi."
// 4. Todo sube y se va; entra el logo icesi animado.
import type { Frame, PostOverrides } from '../engine/scene';
import { C, Plate, at, clamp, decor, ease, float, inn, kinetic, loadLogos, measureText, spoken, type KWordT } from './_kit';
import { MX, cenefa, letras, logoAnimado, salida } from './_monitoria';

export default class M2 extends Plate {
  override footer = false;
  logo: HTMLImageElement | null = null;
  l1: KWordT[] = []; q: KWordT[][] = [];
  s1: KWordT[] = []; s2: KWordT[] = []; s2b: KWordT[] = [];
  g1: KWordT[] = []; l9: KWordT[] = [];
  out1 = 0; out2 = 0; tSiembra = 0; tHelena = 0; tLogo = 0;
  override async load() { this.logo = (await loadLogos())[0] ?? null; }

  override setup() {
    const S = this.S;
    this.l1 = spoken(S, 'Gracias por enseñarnos');
    this.q = [spoken(S, 'con paciencia'), spoken(S, 'con pasión'), spoken(S, 'con el corazón')];
    this.out1 = S.line('Lo que sembraste').start - 0.55;

    this.s1 = spoken(S, 'Lo que sembraste');
    this.s2 = spoken(S, 'se queda con nosotros', 'se', 'queda');
    this.s2b = spoken(S, 'se queda con nosotros', 'con', 'nosotros.');
    this.tSiembra = S.word('Lo que sembraste', 'sembraste').start;
    this.out2 = S.line('Gracias, Helena').start - 0.55;

    this.g1 = spoken(S, 'Gracias, Helena', 'Gracias,', 'Gracias,');
    this.tHelena = S.word('Gracias, Helena', 'Helena').start - 0.05;
    this.l9 = spoken(S, 'Siempre serás parte de Icesi');
    this.tLogo = S.line('Siempre serás parte de Icesi').end + 1.6;
  }

  draw(c: CanvasRenderingContext2D, t: number, _f: Frame): PostOverrides {
    c.fillStyle = C.azul; c.fillRect(0, 0, 1920, 1080);
    decor(c, t, true, 31);

    // 1 — Gracias por enseñarnos: con paciencia, con pasión, con el corazón.
    if (t < this.out1 + 0.5) {
      at(c, 0, float(t, 0, 4, 0.9), salida(t, this.out1), () => {
        kinetic(c, t, this.l1, MX, 290, { w: 800, size: 100, col: C.blanco });
        const estilos: [string, string][] = [[C.blanco, C.azul], [C.naranja, C.blanco], [C.amarillo, C.azul]];
        this.q.forEach((ws, i) => {
          const [bg, ink] = estilos[i]!;
          const y = 470 + i * 150 + float(t, i + 2, 3, 1.1), size = 80;
          const tw = ws.reduce((a, w) => a + measureText(c, w.s, 700, size), 0) + measureText(c, ' ', 700, size) * (ws.length - 1);
          const kb = ease.outCubic(clamp((t - ws[0]!.at + 0.15) / 0.45));
          if (kb > 0) { c.fillStyle = bg; c.fillRect(MX - 30, y - 82, (tw + 60) * kb, 112); }
          kinetic(c, t, ws, MX, y, { w: 700, size, col: ink });
        });
      });
    }

    // 2 — Lo que sembraste se queda con nosotros.
    if (t > this.out1 && t < this.out2 + 0.5) {
      const sal = salida(t, this.out2);
      at(c, 0, float(t, 1, 4, 0.9), sal, () => {
        kinetic(c, t, this.s1, MX, 400, { w: 800, size: 120, col: C.blanco });
        const w2 = kinetic(c, t, this.s2, MX, 550, { w: 800, size: 120, col: C.blanco });
        kinetic(c, t, this.s2b, MX + w2 + measureText(c, ' ', 800, 120), 550, { w: 800, size: 120, col: C.amarillo });
      });
      // barras que brotan desde abajo (cenefa vertical): de delgadas y bajas a anchas y altas
      const n = 16, x0 = MX, W = 1920 - 2 * MX;
      const pesos = Array.from({ length: n }, (_, i) => 1 + (i * 5) / (n - 1));
      const u = W / (pesos.reduce((a, b) => a + b, 0) + 0.9 * (n - 1));
      let cx = x0;
      c.save(); c.globalAlpha = sal.a; c.fillStyle = C.blanco;
      pesos.forEach((p, i) => {
        const g = ease.outBack(clamp((t - this.tSiembra - 0.1 - i * 0.07) / 0.6), 1.2);
        const h = (60 + i * 16 + 6 * Math.sin(t * 1.4 + i)) * g;
        if (h > 0) c.fillRect(cx, 1080 - h, p * u, h);
        cx += (p + 0.9) * u;
      });
      c.restore();
    }

    // 3 — Gracias, Helena. Siempre serás parte de Icesi.
    if (t > this.out2 && t < this.tLogo + 0.5) {
      at(c, 0, float(t, 2, 4, 0.9), salida(t, this.tLogo - 0.6, 0.55), () => {
        const wg = letras(c, t, 'Gracias,', MX, 480, this.g1[0]!.at - 0.06, { size: 160, w: 800, col: C.blanco, paso: 0.05 });
        letras(c, t, 'Helena.', MX + wg + measureText(c, ' ', 800, 160), 480, this.tHelena, { size: 160, w: 800, col: C.amarillo, paso: 0.08 });
        kinetic(c, t, this.l9, MX, 620, { w: 500, size: 68, col: C.blanco });
        cenefa(c, MX, 700, 620, 44, inn(t, this.l9[0]!.at + 0.2, 1.0), C.amarillo, 10, 6);
      });
    }

    // 4 — logo icesi animado (versión negativa: blanco sobre Azul Icesi)
    logoAnimado(c, this.logo, 960, 520 + float(t, 3, 4, 0.8) * inn(t, this.tLogo + 1.4, 0.6), 270, t, this.tLogo);
    return {};
  }
}
