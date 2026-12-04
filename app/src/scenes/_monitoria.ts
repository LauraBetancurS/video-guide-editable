// 👉 AQUÍ SE REEMPLAZA ESTE CONTENIDO
// Piezas compartidas del video de la monitoria (despedida de Helena):
// letras que entran una a una, la cenefa del manual Icesi, salidas de grupos y la animación del logo.
import { C, clamp, ease, inn, measureText, text } from './_kit';

/** Margen izquierdo según la retícula del manual (lado corto / 16 = 67.5 px; 3 módulos). */
export const MX = 202;

/** Salida de un grupo: 1 → 0 desde t1, subiendo un poco. Devuelve { a, dy } para at(). */
export function salida(t: number, t1: number, d = 0.45) {
  const k = ease.inCubic(clamp((t - t1) / d));
  return { a: 1 - k, dy: -70 * k };
}

/** Escribe s letra por letra (cada una sube con un poco de desenfoque). Alineado a la izquierda. Devuelve el ancho. */
export function letras(c: CanvasRenderingContext2D, t: number, s: string, x: number, y: number, t0: number, o: { size: number; w?: number; col: string; paso?: number }) {
  const w8 = o.w ?? 800, paso = o.paso ?? 0.07;
  let cx = x;
  [...s].forEach((ch, i) => {
    if (/[.,;:]/.test(ch)) cx -= o.size * 0.05; // la puntuación de la fuente queda muy separada a tamaños grandes
    const k = inn(t, t0 + i * paso, 0.45, ease.outBack);
    const kk = clamp(k);
    if (kk > 0) {
      c.save(); c.filter = kk < 1 ? `blur(${((1 - kk) * 8).toFixed(2)}px)` : 'none';
      text(c, ch, cx, y + (1 - k) * o.size * 0.45, { w: w8, size: o.size, col: o.col, alpha: kk });
      c.restore();
    }
    cx += measureText(c, ch, w8, o.size);
  });
  return cx - x;
}

/**
 * Cenefa (manual Icesi, cap. 10): barras de la misma altura que engrosan de forma progresiva,
 * de una delgada a una al menos el doble de ancha. k (0..1) = cuántas barras ya entraron (de izquierda a derecha).
 */
export function cenefa(c: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, k: number, col: string, n = 12, r = 6) {
  if (k <= 0) return;
  const pesos = Array.from({ length: n }, (_, i) => 1 + (i * (r - 1)) / (n - 1));
  const gap = 0.9; // separación en unidades de la barra más delgada
  const u = w / (pesos.reduce((a, b) => a + b, 0) + gap * (n - 1));
  let cx = x;
  c.save(); c.fillStyle = col;
  pesos.forEach((p, i) => {
    const e = ease.outCubic(clamp(k * n - i));
    if (e > 0) c.fillRect(cx, y + h * (1 - e), p * u, h * e);
    cx += (p + gap) * u;
  });
  c.restore();
}

/**
 * Logo icesi animado (logos/icesi_logo.svg, blanco, 552×210): el símbolo se dibuja en un barrido circular
 * (un ciclo de aprendizaje) y luego la palabra aparece de izquierda a derecha. No se deforma ni se rota.
 */
export function logoAnimado(c: CanvasRenderingContext2D, im: HTMLImageElement | null, cx: number, cy: number, h: number, t: number, t0: number) {
  if (!im || t < t0) return;
  const s = h / 210, W = 552 * s, x0 = cx - W / 2, y0 = cy - h / 2;
  // símbolo: barrido circular alrededor de su centro
  const ks = ease.inOutCubic(clamp((t - t0) / 0.9));
  const sx = x0 + 128 * s, sy = y0 + 105 * s;
  if (ks > 0) {
    c.save();
    c.beginPath(); c.moveTo(sx, sy); c.arc(sx, sy, 130 * s, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * ks); c.closePath();
    c.clip();
    c.globalAlpha = clamp(ks * 3);
    c.drawImage(im, 0, 0, 230, 210, x0, y0, 230 * s, h);
    c.restore();
  }
  // palabra "icesi": barrido de izquierda a derecha con un leve deslizamiento
  const kw = ease.outCubic(clamp((t - t0 - 0.6) / 0.7));
  if (kw > 0) {
    const wx = x0 + 230 * s, ww = (552 - 230) * s;
    c.save();
    c.beginPath(); c.rect(wx, y0 - 10, ww * kw, h + 20); c.clip();
    c.globalAlpha = kw;
    c.drawImage(im, 230, 0, 322, 210, wx - (1 - kw) * 30, y0, ww, h);
    c.restore();
  }
  // un anillo que se abre cuando el símbolo se completa
  const kr = clamp((t - t0 - 0.9) / 1.0);
  if (kr > 0 && kr < 1) {
    c.save(); c.strokeStyle = C.blanco; c.globalAlpha = 0.5 * (1 - kr); c.lineWidth = 4;
    c.beginPath(); c.arc(sx, sy, (95 + 120 * ease.outCubic(kr)) * s, 0, Math.PI * 2); c.stroke(); c.restore();
  }
}
