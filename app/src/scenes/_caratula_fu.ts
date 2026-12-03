// CARÁTULA FACTORUNO — inicio: la pantalla de carga de la landing (anillo con arco lima que se llena,
// porcentaje al centro) con el logo y el título; cierre: fondo hueso, título con la segunda mitad en gris,
// crédito y logo de Icesi. Los textos salen de CARATULA y FACTORUNO en video.config.ts.
import { CARATULA, FACTORUNO, LOGOS, MARCA } from '../video.config';
import { loadImage, tinted } from './_kit';
import { F, blurText, clamp, corners, drift, ein, fe, ft, hline, loader, logoFU, rings, rise, rgba, runs, stagger, tag } from './_fu';

let ICESI: HTMLCanvasElement | null = null, ICESI_TRIED = false;
export async function loadIcesiDark() {
  if (ICESI_TRIED) return; ICESI_TRIED = true;
  const f = LOGOS[0]?.file; if (!f) return;
  const im = await loadImage(f); if (im) ICESI = tinted(im, F.carbon);
}

/** Parte el título en dos: la segunda mitad se resalta ("El cobro que" + "nadie le explicó"). */
function split(s: string): [string, string] {
  const w = s.split(' '); const h = Math.ceil(w.length / 2);
  return [w.slice(0, h).join(' '), w.slice(h).join(' ')];
}

export function caratulaFU(c: CanvasRenderingContext2D, t: number, t0: number, t1: number, inicio: boolean) {
  const [a, b] = split(CARATULA.titulo);
  if (inicio) {
    c.fillStyle = F.negro; c.fillRect(0, 0, 1920, 1080);
    rings(c, 960, 470, t, { alpha: 0.55 * ein(t, t0, 1.2), R: [230, 320, 420, 540] });
    corners(c, 96, 72, 1728, 936, { alpha: ein(t, t0 + 0.1, 0.8) });
    rise(c, t, t0 + 0.15, () => logoFU(c, 140, 112, 56), { dy: 20 });
    // anillo de carga: se llena durante la carátula
    const k = fe((t - t0 - 0.2) / Math.max(0.5, t1 - t0 - 0.9));
    rise(c, t, t0, () => loader(c, 960, 430, 118, k, { lw: 5, size: 50 }), { dy: 0, d: 0.6 });
    // título (BlurText) y la línea del proyecto
    const tw = blurText(c, t, [...stagger(a, t0 + 0.55, 0.09, F.hueso, 700), ...stagger(b, t0 + 0.55 + 0.6 + 0.09 * a.split(' ').length, 0.09, F.lima, 400)], 960, 720, { size: 92, align: 'center', ls: -0.045, lh: 1.0 });
    void tw;
    rise(c, t, t0 + 1.6, () => tag(c, CARATULA.cliente, 960, 820, { align: 'center', col: F.grisClaro, size: 24 }), { dy: 16 });
    return;
  }
  // cierre: fondo hueso
  c.fillStyle = F.hueso; c.fillRect(0, 0, 1920, 1080);
  rings(c, 1620, 560, t, { alpha: 0.9 * ein(t, t0, 1), col: F.carbon, R: [200, 290, 380, 480, 600] });
  rise(c, t, t0 + 0.05, () => logoFU(c, 96, 96, 60, { dark: true }), { dy: 20 });
  rise(c, t, t0 + 0.2, () => runs(c, [{ s: `${a} `, col: F.carbon }, { s: b, col: MARCA === 'lumbre' ? F.naranja : F.grisResalte }], 96, 520 + drift(t, 1, 2), { size: 118, w: 500, ls: -0.045 }));
  hline(c, 96, 610, 1100, fe((t - t0 - 0.5) / 1.2), F.gris2, 2);
  rise(c, t, t0 + 0.7, () => {
    ft(c, FACTORUNO.credito, 96, 690, { w: 400, size: 36, col: F.grisTexto });
    if (FACTORUNO.web) tag(c, FACTORUNO.web, 96, 760, { col: F.carbon, size: 26, brackets: false });
  });
  if (ICESI) {
    const h = 74, w = (ICESI.width / ICESI.height) * h;
    rise(c, t, t0 + 0.9, () => { c.drawImage(ICESI!, 1824 - w, 960 - h, w, h); }, { dy: 16 });
  }
  void clamp; void rgba;
}
