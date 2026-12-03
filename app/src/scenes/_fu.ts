// KIT FACTORUNO — el estilo gráfico de la landing de FactorUno (ver la guía "Estilo gráfico FactorUno"):
// colores lima / hueso / carbón, una sola fuente (Satoshi), títulos apretados, etiquetas [ENTRE CORCHETES],
// BlurText (palabras que bajan desenfocadas y se enfocan), esquinas rectas, anillos de medidor y fotos con velo.
// Las escenas f1…f9 usan este kit además de la sincronía de _kit.ts (Script, spoken, Plate).
//
// Fuente: si copias los archivos de Satoshi a app/public/fonts/satoshi/ (Satoshi-Regular, -Medium y -Bold,
// en .woff2, .woff, .otf o .ttf), el video los usa solos. Mientras no estén, usa Geist (muy parecida).
// Logo: app/public/logos/<marca>/logo.svg (blanco) y logo-oscuro.svg (oscuro). Si no están, dibuja el nombre.
// Fotos: app/public/fotos/banner.jpg (planta / ingeniero con el banco). Si no está, dibuja una planta ilustrada.
import { Plate, Script, clamp, lerp, loadImage, spoken, tinted } from './_kit';
import { FACTORUNO, MARCA } from '../video.config';

export { clamp, lerp, spoken };

// ------------------------------------------------------------------ colores
const LUMBRE = MARCA === 'lumbre';
/**
 * Paleta. FactorUno: lima sobre hueso y carbón. Lumbre: el mismo diseño con lima, cian y naranja sobre
 * negro y blanco puros. `cian` y `naranja` solo se usan en los videos de Lumbre.
 */
export const F = {
  lima: '#DFFF5B',
  cian: '#91FDFF',
  naranja: '#F5702D',
  hueso: LUMBRE ? '#FFFCF5' : '#FAFBF7', // Lumbre: blanco cálido
  carbon: LUMBRE ? '#1A1A1A' : '#222222',
  negro: LUMBRE ? '#0B0B0B' : '#141414',
  limaSuave: '#F1FFC2',
  gris1: LUMBRE ? '#F2F2F2' : '#F0F1EC',
  gris2: LUMBRE ? '#E6E6E6' : '#E4E6DF',
  grisTexto: LUMBRE ? '#5E5E5E' : '#62645E',
  grisResalte: LUMBRE ? '#9B9B9B' : '#9D9F98',
  grisClaro: LUMBRE ? '#A6A6A6' : '#A9ABA4',
} as const;

export function rgba(hex: string, a: number) {
  const n = parseInt(hex.replace('#', ''), 16);
  return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`;
}

// ------------------------------------------------------------------ movimiento
/** cubic-bezier(0.22, 1, 0.36, 1): arranque rápido y frenado suave (la curva de la web). */
export function fe(x: number) {
  x = clamp(x);
  if (x === 0 || x === 1) return x;
  const x1 = 0.22, y1 = 1, x2 = 0.36, y2 = 1;
  const bx = (u: number) => 3 * x1 * u * (1 - u) ** 2 + 3 * x2 * u * u * (1 - u) + u ** 3;
  const by = (u: number) => 3 * y1 * u * (1 - u) ** 2 + 3 * y2 * u * u * (1 - u) + u ** 3;
  let lo = 0, hi = 1, u = x;
  for (let i = 0; i < 30; i++) { u = (lo + hi) / 2; if (bx(u) < x) lo = u; else hi = u; }
  return by(u);
}
/** Entrada 0→1 con la curva de la web. */
export const ein = (t: number, t0: number, d = 0.8) => fe((t - t0) / d);
/** Salida 1→0 (suave, 0,4 s). */
export const eout = (t: number, t1: number, d = 0.4) => 1 - fe((t - t1) / d);
/** Deriva lenta para que nada quede quieto (px). */
export const drift = (t: number, i = 0, amp = 3, sp = 0.6) => amp * Math.sin(t * sp + i * 1.9);

/** "Aparición al hacer scroll": sube 40 px, se enfoca (6 px → 0) y aparece en 0,8 s. */
export function rise(c: CanvasRenderingContext2D, t: number, t0: number, fn: (k: number) => void, o: { d?: number; dy?: number; blur?: number; a?: number } = {}) {
  const k = ein(t, t0, o.d ?? 0.8) * (o.a ?? 1);
  if (k <= 0.001) return;
  c.save();
  c.translate(0, (o.dy ?? 40) * (1 - k));
  c.globalAlpha *= clamp(k * 1.25);
  const b = (o.blur ?? 6) * (1 - k);
  if (b > 0.05) c.filter = `blur(${b.toFixed(2)}px)`;
  fn(k);
  c.restore();
}

// ------------------------------------------------------------------ tipografía
let fontsReady: Promise<void> | null = null;
/** true si cargó Satoshi; false si usa Geist de reemplazo. */
export let SATOSHI = false;
async function tryFace(name: string, files: string[], weight: string) {
  for (const f of files) {
    try {
      const r = await fetch(f, { method: 'HEAD' });
      if (!r.ok || (r.headers.get('content-type') ?? '').includes('html')) continue;
      const face = new FontFace(name, `url(${f})`, { weight, style: 'normal' });
      await face.load(); document.fonts.add(face); return true;
    } catch { /* probar el siguiente formato */ }
  }
  return false;
}
export function loadFU() {
  if (!fontsReady) {
    fontsReady = (async () => {
      const exts = ['woff2', 'woff', 'otf', 'ttf'];
      const files = (n: string) => exts.map((e) => `fonts/satoshi/Satoshi-${n}.${e}`);
      if (await tryFace('FU', files('Variable'), '300 900')) SATOSHI = true;
      else {
        const r = await tryFace('FU', files('Regular'), '400');
        const m = await tryFace('FU', files('Medium'), '500');
        await tryFace('FU', files('Bold'), '700');
        SATOSHI = r && m;
      }
      if (!SATOSHI) await tryFace('FU', ['fonts/geist/Geist-Variable.woff2'], '100 900');
      await document.fonts.ready;
    })();
  }
  return fontsReady;
}
export const ffont = (w: number, size: number) => `${w} ${size}px FU`;

export interface FTO { w?: number; size?: number; col?: string; align?: CanvasTextAlign; alpha?: number; ls?: number; base?: CanvasTextBaseline }
/** Texto. `ls` = interletrado en fracción del tamaño (−0.035 = −3,5 %). */
export function ft(c: CanvasRenderingContext2D, s: string, x: number, y: number, o: FTO = {}) {
  const size = o.size ?? 36;
  c.save();
  c.font = ffont(o.w ?? 400, size);
  c.letterSpacing = `${((o.ls ?? 0) * size).toFixed(2)}px`;
  c.fillStyle = o.col ?? F.carbon;
  c.textAlign = o.align ?? 'left';
  c.textBaseline = o.base ?? 'alphabetic';
  c.globalAlpha *= o.alpha ?? 1;
  c.fillText(s, x, y);
  c.restore();
}
export function fw(c: CanvasRenderingContext2D, s: string, w: number, size: number, ls = 0) {
  c.save(); c.font = ffont(w, size); c.letterSpacing = `${(ls * size).toFixed(2)}px`;
  const m = c.measureText(s).width; c.restore(); return m;
}

/** Una palabra para BlurText: texto, segundo en que entra y color/peso opcional. */
export interface BW { s: string; at: number; col?: string; w?: number }
/** Palabras de la voz (spoken) como BW, con un color para todas. */
export function words(S: Script, line: string, from?: string, to?: string, col?: string, w?: number): BW[] {
  return spoken(S, line, from, to).map((x) => ({ s: x.s, at: x.at, col, w }));
}
/** Palabras de un texto fijo que entran una tras otra cada `gap` s desde t0 (BlurText de la web). */
export function stagger(s: string, t0: number, gap = 0.09, col?: string, w?: number): BW[] {
  return s.split(' ').map((x, i) => ({ s: x, at: t0 + i * gap, col, w }));
}
export interface BTO { size?: number; w?: number; col?: string; ls?: number; lh?: number; maxW?: number; align?: 'left' | 'center'; d?: number; alpha?: number }
/**
 * BlurText: cada palabra aparece desenfocada (10 px → 0), baja 50 px desde arriba y se enfoca, en su segundo.
 * Hace salto de línea a `maxW`. Devuelve el ancho mayor y el alto del bloque.
 */
export function blurText(c: CanvasRenderingContext2D, t: number, ws: BW[], x: number, y: number, o: BTO = {}) {
  const size = o.size ?? 88, ls = o.ls ?? -0.035, lh = (o.lh ?? 1.06) * size, maxW = o.maxW ?? Infinity, d = o.d ?? 0.6;
  const sp = fw(c, ' ', 400, size, 0);
  const lines: { w: BW; x: number; wd: number }[][] = [[]];
  let cx = 0;
  for (const w of ws) {
    const wd = fw(c, w.s, w.w ?? o.w ?? 500, size, ls);
    if (cx > 0 && cx + wd > maxW) { lines.push([]); cx = 0; }
    lines[lines.length - 1]!.push({ w, x: cx, wd });
    cx += wd + sp;
  }
  let maxLine = 0;
  lines.forEach((ln, i) => {
    const lw = ln.length ? ln[ln.length - 1]!.x + ln[ln.length - 1]!.wd : 0;
    maxLine = Math.max(maxLine, lw);
    const ox = o.align === 'center' ? x - lw / 2 : x;
    for (const it of ln) {
      const k = fe((t - it.w.at + 0.04) / d);
      if (k <= 0.001) continue;
      c.save();
      c.globalAlpha *= clamp(k * 1.3) * (o.alpha ?? 1);
      if (k < 1) c.filter = `blur(${(10 * (1 - k)).toFixed(2)}px)`;
      ft(c, it.w.s, ox + it.x, y + i * lh - 50 * (1 - k), { w: it.w.w ?? o.w ?? 500, size, col: it.w.col ?? o.col ?? F.carbon, ls });
      c.restore();
    }
  });
  return { w: maxLine, h: lines.length * lh, lines: lines.length };
}

/** Texto en tramos con distinto color en una línea (para resaltar: gris resalte sobre claro, lima sobre oscuro). */
export function runs(c: CanvasRenderingContext2D, parts: { s: string; col: string; w?: number }[], x: number, y: number, o: { size: number; w?: number; ls?: number; align?: 'left' | 'center'; alpha?: number }) {
  const ls = o.ls ?? -0.035;
  const ws = parts.map((p) => fw(c, p.s, p.w ?? o.w ?? 500, o.size, ls));
  const total = ws.reduce((a, b) => a + b, 0);
  let cx = o.align === 'center' ? x - total / 2 : x;
  parts.forEach((p, i) => { ft(c, p.s, cx, y, { w: p.w ?? o.w ?? 500, size: o.size, col: p.col, ls, alpha: o.alpha }); cx += ws[i]!; });
  return total;
}

// ------------------------------------------------------------------ elementos gráficos
/** Etiqueta de sección: cuadrito lima de 14 px con borde, y texto Medium de 28 px. */
export function secLabel(c: CanvasRenderingContext2D, s: string, x: number, y: number, o: { dark?: boolean; alpha?: number } = {}) {
  c.save(); c.globalAlpha *= o.alpha ?? 1;
  c.fillStyle = F.lima; c.fillRect(x, y - 14, 14, 14);
  c.strokeStyle = o.dark ? F.hueso : F.carbon; c.lineWidth = 1.5; c.strokeRect(x + 0.75, y - 13.25, 12.5, 12.5);
  ft(c, s, x + 30, y, { w: 500, size: 28, col: o.dark ? F.hueso : F.carbon, ls: -0.01 });
  c.restore();
}
/** Etiqueta técnica entre corchetes: MAYÚSCULAS, +10 % de interletrado. */
export function tag(c: CanvasRenderingContext2D, s: string, x: number, y: number, o: { col?: string; size?: number; align?: CanvasTextAlign; alpha?: number; brackets?: boolean } = {}) {
  const txt = o.brackets === false ? s.toUpperCase() : `[${s.toUpperCase()}]`;
  ft(c, txt, x, y, { w: 500, size: o.size ?? 23, col: o.col ?? F.grisClaro, ls: 0.1, align: o.align, alpha: o.alpha });
  return fw(c, txt, 500, o.size ?? 23, 0.1);
}
/** Botón: rectángulo recto con la esquina inferior derecha recortada, texto a la izquierda y flecha a la derecha. */
export function button(c: CanvasRenderingContext2D, s: string, x: number, y: number, o: { fill?: string; col?: string; size?: number; h?: number; w?: number; arrowDx?: number; alpha?: number } = {}) {
  const size = o.size ?? 32, h = o.h ?? 88, cut = 20;
  const w = o.w ?? fw(c, s, 500, size) + 150;
  c.save(); c.globalAlpha *= o.alpha ?? 1;
  c.beginPath(); c.moveTo(x, y); c.lineTo(x + w, y); c.lineTo(x + w, y + h - cut); c.lineTo(x + w - cut, y + h); c.lineTo(x, y + h); c.closePath();
  c.fillStyle = o.fill ?? F.lima; c.fill();
  const col = o.col ?? F.carbon;
  ft(c, s, x + 36, y + h / 2 + size * 0.36, { w: 500, size, col });
  const ax = x + w - 58 + (o.arrowDx ?? 0), ay = y + h / 2;
  c.strokeStyle = col; c.lineWidth = 3; c.lineCap = 'round'; c.lineJoin = 'round';
  c.beginPath(); c.moveTo(ax - 14, ay); c.lineTo(ax + 14, ay); c.moveTo(ax + 3, ay - 11); c.lineTo(ax + 14, ay); c.lineTo(ax + 3, ay + 11); c.stroke();
  c.restore();
  return w;
}
/** Escuadras en las 4 esquinas, como un visor. */
export function corners(c: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, o: { len?: number; col?: string; lw?: number; alpha?: number } = {}) {
  const L = o.len ?? 36;
  c.save(); c.globalAlpha *= o.alpha ?? 1; c.strokeStyle = o.col ?? rgba(F.hueso, 0.7); c.lineWidth = o.lw ?? 2; c.lineCap = 'square';
  c.beginPath();
  c.moveTo(x, y + L); c.lineTo(x, y); c.lineTo(x + L, y);
  c.moveTo(x + w - L, y); c.lineTo(x + w, y); c.lineTo(x + w, y + L);
  c.moveTo(x + w, y + h - L); c.lineTo(x + w, y + h); c.lineTo(x + w - L, y + h);
  c.moveTo(x + L, y + h); c.lineTo(x, y + h); c.lineTo(x, y + h - L);
  c.stroke(); c.restore();
}
/** Línea fina que se dibuja de izquierda a derecha (k 0→1). */
export function hline(c: CanvasRenderingContext2D, x: number, y: number, w: number, k: number, col: string = F.gris2, lw = 2) {
  if (k <= 0) return;
  c.save(); c.strokeStyle = col; c.lineWidth = lw; c.lineCap = 'butt';
  c.beginPath(); c.moveTo(x, y); c.lineTo(x + w * clamp(k), y); c.stroke(); c.restore();
}
/** Panel de cifras sobre foto: carbón translúcido y cuadrícula fina blanca al 6 %. */
export function gridPanel(c: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, o: { alpha?: number; fill?: string; step?: number } = {}) {
  c.save(); c.globalAlpha *= o.alpha ?? 1;
  c.fillStyle = o.fill ?? 'rgba(20,20,20,0.78)'; c.fillRect(x, y, w, h);
  c.beginPath(); c.rect(x, y, w, h); c.clip();
  c.strokeStyle = 'rgba(255,255,255,0.06)'; c.lineWidth = 1;
  const st = o.step ?? 44;
  c.beginPath();
  for (let gx = x + st; gx < x + w; gx += st) { c.moveTo(gx, y); c.lineTo(gx, y + h); }
  for (let gy = y + st; gy < y + h; gy += st) { c.moveTo(x, gy); c.lineTo(x + w, gy); }
  c.stroke(); c.restore();
}
/** Anillos del medidor (cierre): círculos concéntricos con marcas cada 3° (más largas cada 15°), una vuelta cada 120 s. */
export function rings(c: CanvasRenderingContext2D, cx: number, cy: number, t: number, o: { alpha?: number; R?: number[]; col?: string } = {}) {
  const R = o.R ?? [250, 340, 430, 540, 660];
  const col = o.col ?? F.hueso;
  const rot = (t / 120) * Math.PI * 2;
  c.save(); c.globalAlpha *= o.alpha ?? 1; c.lineCap = 'butt';
  R.forEach((r, i) => {
    c.strokeStyle = rgba(col, 0.12 + 0.04 * (i % 3)); c.lineWidth = 1.5;
    c.beginPath(); c.arc(cx, cy, r, 0, Math.PI * 2); c.stroke();
    if (i % 2 === 1) {
      const dir = i % 4 === 1 ? 1 : -1;
      c.beginPath();
      for (let a = 0; a < 360; a += 3) {
        const ang = (a * Math.PI) / 180 + rot * dir, long = a % 15 === 0, L = long ? 22 : 10;
        c.moveTo(cx + Math.cos(ang) * r, cy + Math.sin(ang) * r);
        c.lineTo(cx + Math.cos(ang) * (r - L), cy + Math.sin(ang) * (r - L));
      }
      c.strokeStyle = rgba(col, 0.2); c.lineWidth = 1.4; c.stroke();
    }
  });
  c.restore();
}
/** Anillo de carga: pista gris y arco lima que se llena (k 0→1). */
export function loader(c: CanvasRenderingContext2D, cx: number, cy: number, r: number, k: number, o: { lw?: number; track?: string; pct?: boolean; size?: number; col?: string } = {}) {
  c.save(); c.lineCap = 'butt';
  c.strokeStyle = o.track ?? rgba(F.hueso, 0.14); c.lineWidth = o.lw ?? 6;
  c.beginPath(); c.arc(cx, cy, r, 0, Math.PI * 2); c.stroke();
  if (k > 0) { c.strokeStyle = F.lima; c.beginPath(); c.arc(cx, cy, r, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * clamp(k)); c.stroke(); }
  if (o.pct !== false) ft(c, `${Math.round(clamp(k) * 100)} %`, cx, cy + (o.size ?? 44) * 0.36, { w: 400, size: o.size ?? 44, col: o.col ?? F.hueso, align: 'center', ls: -0.04 });
  c.restore();
}

// ------------------------------------------------------------------ íconos de línea (sin relleno, puntas redondas)
function ln(c: CanvasRenderingContext2D, col: string, lw: number) { c.strokeStyle = col; c.lineWidth = lw; c.lineCap = 'round'; c.lineJoin = 'round'; }
export const ico = {
  doc(c: CanvasRenderingContext2D, s: number, col: string, lw = 3.2) {
    ln(c, col, lw);
    c.beginPath(); c.moveTo(-s * 0.32, -s * 0.45); c.lineTo(s * 0.14, -s * 0.45); c.lineTo(s * 0.32, -s * 0.27); c.lineTo(s * 0.32, s * 0.45); c.lineTo(-s * 0.32, s * 0.45); c.closePath(); c.stroke();
    c.beginPath(); c.moveTo(-s * 0.16, -s * 0.05); c.lineTo(s * 0.16, -s * 0.05); c.moveTo(-s * 0.16, s * 0.15); c.lineTo(s * 0.16, s * 0.15); c.stroke();
  },
  upload(c: CanvasRenderingContext2D, s: number, col: string, lw = 3.2) {
    ln(c, col, lw);
    c.beginPath(); c.moveTo(0, s * 0.2); c.lineTo(0, -s * 0.38); c.moveTo(-s * 0.2, -s * 0.18); c.lineTo(0, -s * 0.38); c.lineTo(s * 0.2, -s * 0.18); c.stroke();
    c.beginPath(); c.moveTo(-s * 0.42, s * 0.1); c.lineTo(-s * 0.42, s * 0.4); c.lineTo(s * 0.42, s * 0.4); c.lineTo(s * 0.42, s * 0.1); c.stroke();
  },
  bolt(c: CanvasRenderingContext2D, s: number, col: string, lw = 3.2) {
    ln(c, col, lw);
    c.beginPath(); c.moveTo(s * 0.08, -s * 0.46); c.lineTo(-s * 0.26, s * 0.06); c.lineTo(0, s * 0.06); c.lineTo(-s * 0.08, s * 0.46); c.lineTo(s * 0.26, -s * 0.06); c.lineTo(0, -s * 0.06); c.closePath(); c.stroke();
  },
  bell(c: CanvasRenderingContext2D, s: number, col: string, lw = 3.2) {
    ln(c, col, lw);
    c.beginPath(); c.moveTo(-s * 0.32, s * 0.22); c.lineTo(-s * 0.32, -s * 0.05); c.arc(0, -s * 0.05, s * 0.32, Math.PI, 0); c.lineTo(s * 0.32, s * 0.22); c.lineTo(s * 0.4, s * 0.3); c.lineTo(-s * 0.4, s * 0.3); c.lineTo(-s * 0.32, s * 0.22); c.stroke();
    c.beginPath(); c.moveTo(-s * 0.09, s * 0.42); c.lineTo(s * 0.09, s * 0.42); c.stroke();
  },
  shield(c: CanvasRenderingContext2D, s: number, col: string, lw = 3.2) {
    ln(c, col, lw);
    c.beginPath(); c.moveTo(0, -s * 0.45); c.lineTo(s * 0.36, -s * 0.3); c.lineTo(s * 0.36, s * 0.02); c.quadraticCurveTo(s * 0.32, s * 0.32, 0, s * 0.46); c.quadraticCurveTo(-s * 0.32, s * 0.32, -s * 0.36, s * 0.02); c.lineTo(-s * 0.36, -s * 0.3); c.closePath(); c.stroke();
    c.beginPath(); c.moveTo(-s * 0.14, 0); c.lineTo(-s * 0.02, s * 0.12); c.lineTo(s * 0.18, -s * 0.1); c.stroke();
  },
  check(c: CanvasRenderingContext2D, s: number, col: string, lw = 3.2) {
    ln(c, col, lw);
    c.beginPath(); c.moveTo(-s * 0.3, 0); c.lineTo(-s * 0.08, s * 0.22); c.lineTo(s * 0.32, -s * 0.2); c.stroke();
  },
};
/** Cuadrito lima suave de 88 px con un ícono de línea carbón dentro. */
export function iconBox(c: CanvasRenderingContext2D, x: number, y: number, draw: (c: CanvasRenderingContext2D, s: number, col: string) => void, o: { size?: number; alpha?: number } = {}) {
  const s = o.size ?? 88;
  c.save(); c.globalAlpha *= o.alpha ?? 1;
  c.fillStyle = F.limaSuave; c.fillRect(x, y, s, s);
  c.translate(x + s / 2, y + s / 2); draw(c, s * 0.5, F.carbon);
  c.restore();
}

// ------------------------------------------------------------------ logo
let LOGO_W: HTMLImageElement | null = null, LOGO_D: HTMLImageElement | null = null, LOGO_TRIED = false;
export async function loadLogoFU() {
  if (!LOGO_TRIED) {
    LOGO_TRIED = true;
    [LOGO_W, LOGO_D] = await Promise.all([loadImage(`logos/${MARCA}/logo.svg`), loadImage(`logos/${MARCA}/logo-oscuro.svg`)]);
  }
}
/** Logo FactorUno con su alto en px; (x, y) = esquina superior izquierda (o centro con align 'center'). dark = versión carbón. */
export function logoFU(c: CanvasRenderingContext2D, x: number, y: number, h: number, o: { dark?: boolean; align?: 'left' | 'center'; alpha?: number } = {}) {
  const im = o.dark ? LOGO_D ?? (LOGO_W ? tinted(LOGO_W, F.carbon) : null) : LOGO_W;
  c.save(); c.globalAlpha *= o.alpha ?? 1;
  if (im) {
    const iw = 'naturalWidth' in im ? im.naturalWidth : im.width, ih = 'naturalHeight' in im ? im.naturalHeight : im.height;
    const w = (iw / ih) * h;
    c.drawImage(im, o.align === 'center' ? x - w / 2 : x, y, w, h);
    c.restore(); return w;
  }
  // reemplazo mientras no esté el archivo del logo: ícono cuadrado + nombre
  const col = o.dark ? F.carbon : F.hueso;
  const name = FACTORUNO.nombre;
  const size = h * 0.78, tw = fw(c, name, 500, size, -0.035), w = h + h * 0.32 + tw;
  const x0 = o.align === 'center' ? x - w / 2 : x;
  if (LUMBRE) {
    // ícono de reemplazo: un sol naranja con rayos lima
    const cx = x0 + h / 2, cy = y + h / 2;
    c.fillStyle = F.naranja; c.beginPath(); c.arc(cx, cy, h * 0.26, 0, Math.PI * 2); c.fill();
    c.strokeStyle = F.lima; c.lineWidth = Math.max(2, h * 0.07); c.lineCap = 'round';
    c.beginPath();
    for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2; c.moveTo(cx + Math.cos(a) * h * 0.38, cy + Math.sin(a) * h * 0.38); c.lineTo(cx + Math.cos(a) * h * 0.48, cy + Math.sin(a) * h * 0.48); }
    c.stroke();
  } else {
    c.strokeStyle = col; c.lineWidth = Math.max(2, h * 0.07); c.strokeRect(x0 + c.lineWidth / 2, y + c.lineWidth / 2, h - c.lineWidth, h - c.lineWidth);
    c.fillStyle = F.lima; c.fillRect(x0 + h * 0.28, y + h * 0.28, h * 0.44, h * 0.44);
  }
  ft(c, name, x0 + h * 1.32, y + h * 0.8, { w: 500, size, col, ls: -0.035 });
  c.restore();
  return w;
}

// ------------------------------------------------------------------ fotos con velo
let BANNER: HTMLImageElement | null = null, BANNER_TRIED = false;
export async function loadBanner() {
  if (!BANNER_TRIED) { BANNER_TRIED = true; BANNER = await loadImage('fotos/banner.jpg'); }
  return BANNER;
}
export const hasBanner = () => !!BANNER;
/**
 * Foto de borde a borde con zoom y velo oscuro. Si no hay foto, `fallback` dibuja la ilustración en 1920×1080.
 * zoom: escala (1,08 → 1 en la portada); fx/fy: punto hacia donde se acerca (0..1); veil 'left' (texto a la izquierda) o 'center' (velo plano 62 %).
 */
export function photo(c: CanvasRenderingContext2D, o: { zoom?: number; fx?: number; fy?: number; veil?: 'left' | 'center' | 'none'; veilK?: number; fallback: () => void; im?: HTMLImageElement | null }) {
  const z = o.zoom ?? 1, fx = (o.fx ?? 0.5) * 1920, fy = (o.fy ?? 0.5) * 1080;
  c.save();
  c.translate(fx, fy); c.scale(z, z); c.translate(-fx, -fy);
  const im = o.im === undefined ? BANNER : o.im;
  if (im) {
    const s = Math.max(1920 / im.naturalWidth, 1080 / im.naturalHeight);
    const w = im.naturalWidth * s, h = im.naturalHeight * s;
    c.drawImage(im, (1920 - w) / 2, (1080 - h) / 2, w, h);
  } else o.fallback();
  c.restore();
  const vk = o.veilK ?? 1;
  if (o.veil === 'left') {
    let g = c.createLinearGradient(0, 0, 1920, 0);
    g.addColorStop(0, `rgba(20,20,20,${0.78 * vk})`); g.addColorStop(1, `rgba(20,20,20,${0.05 * vk})`);
    c.fillStyle = g; c.fillRect(0, 0, 1920, 1080);
    g = c.createLinearGradient(0, 1080, 0, 0);
    g.addColorStop(0, `rgba(20,20,20,${0.55 * vk})`); g.addColorStop(0.6, 'rgba(20,20,20,0)');
    c.fillStyle = g; c.fillRect(0, 0, 1920, 1080);
  } else if (o.veil === 'center') {
    c.fillStyle = `rgba(20,20,20,${0.62 * vk})`; c.fillRect(0, 0, 1920, 1080);
  }
}

// ------------------------------------------------------------------ ilustraciones de reemplazo (planta industrial)
/** Nave industrial en penumbra: pared, luces del techo, piso en perspectiva. */
export function naveFondo(c: CanvasRenderingContext2D, t: number) {
  let g = c.createLinearGradient(0, 0, 0, 1080);
  g.addColorStop(0, '#2a2c28'); g.addColorStop(0.62, '#1b1c1a'); g.addColorStop(1, '#111210');
  c.fillStyle = g; c.fillRect(0, 0, 1920, 1080);
  // vigas y luces del techo
  c.strokeStyle = 'rgba(250,251,247,0.05)'; c.lineWidth = 3;
  for (let i = 0; i < 7; i++) { const x = 140 + i * 280; c.beginPath(); c.moveTo(x, 0); c.lineTo(960 + (x - 960) * 0.55, 420); c.stroke(); }
  for (let i = 0; i < 5; i++) {
    const x = 300 + i * 330, y = 70 + Math.abs(i - 2) * 12;
    const lg = c.createRadialGradient(x, y, 4, x, y, 260);
    lg.addColorStop(0, 'rgba(250,251,247,0.20)'); lg.addColorStop(1, 'rgba(250,251,247,0)');
    c.fillStyle = lg; c.fillRect(x - 260, y - 260, 520, 520);
    c.fillStyle = 'rgba(250,251,247,0.75)'; c.fillRect(x - 60, y - 3, 120, 6);
  }
  // piso
  const hz = 640;
  g = c.createLinearGradient(0, hz, 0, 1080); g.addColorStop(0, '#1f201d'); g.addColorStop(1, '#0e0f0d');
  c.fillStyle = g; c.fillRect(0, hz, 1920, 1080 - hz);
  c.strokeStyle = 'rgba(250,251,247,0.05)'; c.lineWidth = 2;
  for (let i = -8; i <= 8; i++) { c.beginPath(); c.moveTo(960 + i * 60, hz); c.lineTo(960 + i * 360, 1080); c.stroke(); }
  for (let j = 1; j < 6; j++) { const y = hz + (1080 - hz) * (j / 6) ** 1.6; c.beginPath(); c.moveTo(0, y); c.lineTo(1920, y); c.stroke(); }
  // franja de seguridad del piso, apagada
  c.fillStyle = 'rgba(223,255,91,0.06)'; c.fillRect(0, hz + 6, 1920, 4);
  void t;
}
const M1 = '#3a3c37', M2 = '#2c2e2a', M3 = '#4a4c46', HL = 'rgba(250,251,247,0.16)';
/** Motor eléctrico con su ventilador girando. (x, y) = centro de la base. */
export function motor(c: CanvasRenderingContext2D, x: number, y: number, s: number, t: number) {
  c.save(); c.translate(x, y); c.scale(s, s);
  c.fillStyle = M2; c.fillRect(-170, -30, 340, 30);
  c.fillStyle = M1; c.fillRect(-150, -190, 260, 160);
  c.fillStyle = HL; for (let i = 0; i < 11; i++) c.fillRect(-140 + i * 23, -186, 3, 152);
  c.fillStyle = M3; c.fillRect(110, -170, 40, 120); c.fillRect(150, -118, 60, 16);
  c.fillStyle = M2; c.fillRect(-60, -230, 90, 42);
  c.strokeStyle = 'rgba(250,251,247,0.3)'; c.lineWidth = 3; c.strokeRect(-150, -190, 260, 160);
  // ventilador
  c.translate(-150, -110); c.rotate(t * 3);
  c.strokeStyle = 'rgba(250,251,247,0.22)'; c.lineWidth = 6;
  for (let i = 0; i < 4; i++) { c.rotate(Math.PI / 2); c.beginPath(); c.moveTo(0, 0); c.lineTo(0, -60); c.stroke(); }
  c.restore();
}
/** Compresor: tanque vertical con manómetro y unidad al lado. */
export function compresor(c: CanvasRenderingContext2D, x: number, y: number, s: number, t: number) {
  c.save(); c.translate(x, y); c.scale(s, s);
  c.fillStyle = M1; c.beginPath(); c.roundRect(-90, -420, 180, 400, 90); c.fill();
  c.fillStyle = HL; c.fillRect(-60, -380, 8, 320);
  c.strokeStyle = 'rgba(250,251,247,0.28)'; c.lineWidth = 3; c.beginPath(); c.roundRect(-90, -420, 180, 400, 90); c.stroke();
  c.fillStyle = M2; c.fillRect(-120, -24, 240, 24);
  c.fillStyle = M3; c.fillRect(100, -200, 170, 180);
  c.strokeStyle = 'rgba(250,251,247,0.25)'; c.strokeRect(100, -200, 170, 180);
  for (let i = 0; i < 6; i++) { c.fillStyle = 'rgba(20,20,20,0.5)'; c.fillRect(118, -182 + i * 26, 134, 10); }
  // manómetro
  c.fillStyle = '#d9dad4'; c.beginPath(); c.arc(0, -300, 30, 0, Math.PI * 2); c.fill();
  c.strokeStyle = F.carbon; c.lineWidth = 3; const a = -2.2 + 0.25 * Math.sin(t * 1.3);
  c.beginPath(); c.moveTo(0, -300); c.lineTo(Math.cos(a) * 22, -300 + Math.sin(a) * 22); c.stroke();
  c.restore();
}
/** Horno industrial: caja grande con ventana que brilla. */
export function horno(c: CanvasRenderingContext2D, x: number, y: number, s: number, t: number) {
  c.save(); c.translate(x, y); c.scale(s, s);
  c.fillStyle = M1; c.fillRect(-200, -380, 400, 360);
  c.strokeStyle = 'rgba(250,251,247,0.28)'; c.lineWidth = 3; c.strokeRect(-200, -380, 400, 360);
  c.fillStyle = M2; c.fillRect(-60, -470, 70, 90); c.fillRect(-220, -24, 440, 24);
  const glow = 0.55 + 0.1 * Math.sin(t * 2.1);
  const g = c.createRadialGradient(0, -230, 10, 0, -230, 150);
  g.addColorStop(0, `rgba(255,236,200,${glow})`); g.addColorStop(1, 'rgba(255,200,140,0.05)');
  c.fillStyle = g; c.fillRect(-120, -300, 240, 140);
  c.strokeStyle = 'rgba(250,251,247,0.4)'; c.strokeRect(-120, -300, 240, 140);
  for (let i = 0; i < 4; i++) { c.fillStyle = 'rgba(250,251,247,0.12)'; c.fillRect(-170 + i * 90, -120, 60, 70); }
  c.restore();
}
/** Banco de condensadores: gabinete con condensadores y el tablero que marca el factor de potencia. */
export function bancoCondensadores(c: CanvasRenderingContext2D, x: number, y: number, s: number, t: number, fp = '0,99') {
  c.save(); c.translate(x, y); c.scale(s, s);
  c.fillStyle = '#30322e'; c.fillRect(-330, -720, 660, 700);
  c.strokeStyle = 'rgba(250,251,247,0.3)'; c.lineWidth = 3; c.strokeRect(-330, -720, 660, 700);
  c.fillStyle = M2; c.fillRect(-350, -24, 700, 24);
  // condensadores (cilindros) en 3 filas
  for (let r = 0; r < 3; r++) for (let i = 0; i < 5; i++) {
    const cx = -240 + i * 120, cy = -340 + r * 110;
    c.fillStyle = '#b9bbb4'; c.fillRect(cx - 34, cy - 40, 68, 84);
    c.fillStyle = 'rgba(20,20,20,0.25)'; c.fillRect(cx + 14, cy - 40, 20, 84);
    c.fillStyle = '#5c5e58'; c.fillRect(cx - 34, cy - 48, 68, 10);
    c.fillStyle = '#222'; c.fillRect(cx - 14, cy - 58, 8, 10); c.fillRect(cx + 6, cy - 58, 8, 10);
  }
  // tablero con pantalla del FP
  c.fillStyle = '#1a1b19'; c.fillRect(-260, -660, 520, 200);
  c.strokeStyle = 'rgba(250,251,247,0.35)'; c.strokeRect(-260, -660, 520, 200);
  c.fillStyle = '#0d0e0c'; c.fillRect(-220, -630, 300, 140);
  const blink = 0.85 + 0.15 * Math.sin(t * 4);
  c.save(); c.shadowColor = F.lima; c.shadowBlur = 24;
  ft(c, fp, -70, -530, { w: 500, size: 92, col: rgba(F.lima, blink), align: 'center', ls: -0.02 });
  c.restore();
  ft(c, 'FP', 140, -600, { w: 500, size: 34, col: rgba(F.hueso, 0.8) });
  for (let i = 0; i < 3; i++) { c.fillStyle = i === 0 ? F.lima : 'rgba(250,251,247,0.25)'; c.beginPath(); c.arc(150 + i * 40, -520, 9, 0, Math.PI * 2); c.fill(); }
  c.restore();
}

// ------------------------------------------------------------------ escena base
/** Escena FactorUno: sin footer ni acabado de papel; las transiciones son fundidos (TRANSICION en video.config.ts). */
export abstract class FuPlate extends Plate {
  override footer = false;
  override async init() {
    await loadFU();
    await loadLogoFU();
    await loadBanner();
    await super.init();
  }
}

export { lerp as mix };
