// 👉 AQUÍ SE REEMPLAZA ESTE CONTENIDO
// Dibujos propios del video "INNLAB Foresight · PDG 2026-2": documentos, scan cards, portadas de reportes,
// ventanas de la plataforma, bloques de calendario e íconos de fuentes. Se dibujan centrados en el origen.
// Son ilustraciones hechas con código; si quieres usar capturas reales (reportes, plataforma), ponlas en
// app/public/ y pídele a Claude que las cambie.
import { C, clamp, hexA, measureText, rrect, text } from './_kit';

export function ln(c: CanvasRenderingContext2D, col: string, lw: number) { c.strokeStyle = col; c.lineWidth = lw; c.lineCap = 'round'; c.lineJoin = 'round'; }

/** Generador pseudoaleatorio con semilla (determinista). */
export function rng(seed: number) {
  let s = (seed * 9301 + 49297) % 233280;
  return () => ((s = (s * 9301 + 49297) % 233280) / 233280);
}

/** Caja redondeada con sombra suave. */
export function box(c: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number, fill: string, o: { shadow?: number; stroke?: string; lw?: number } = {}) {
  c.save();
  if ((o.shadow ?? 1) > 0) { c.shadowColor = `rgba(20,20,60,${0.22 * (o.shadow ?? 1)})`; c.shadowBlur = 26; c.shadowOffsetY = 10; }
  c.fillStyle = fill; rrect(c, x, y, w, h, r); c.fill();
  c.restore();
  if (o.stroke) { c.strokeStyle = o.stroke; c.lineWidth = o.lw ?? 3; rrect(c, x, y, w, h, r); c.stroke(); }
}

/** Líneas grises de "texto" dentro de una tarjeta. */
export function bars(c: CanvasRenderingContext2D, x: number, y: number, w: number, n: number, gap: number, col: string, seed = 1, th = 10) {
  const r = rng(seed);
  c.fillStyle = col;
  for (let i = 0; i < n; i++) { const ww = w * (i === n - 1 ? 0.45 + r() * 0.2 : 0.75 + r() * 0.25); rrect(c, x, y + i * gap, ww, th, th / 2); c.fill(); }
}

export type DocKind = 'paper' | 'patente' | 'noticia' | 'reporte';
/** Un documento de fuente (paper, patente, noticia o reporte), de ancho s. */
export function doc(c: CanvasRenderingContext2D, s: number, kind: DocKind, seed = 1, accent: string = C.azul) {
  const w = s, h = s * 1.28;
  box(c, -w / 2, -h / 2, w, h, s * 0.06, C.blanco, { shadow: 0.8 });
  const x0 = -w / 2 + s * 0.1, ww = w - s * 0.2;
  if (kind === 'noticia') {
    text(c, 'NEWS', x0, -h / 2 + s * 0.2, { w: 800, size: s * 0.13, col: accent });
    c.fillStyle = hexA(accent, 0.18); rrect(c, x0, -h / 2 + s * 0.28, ww, s * 0.38, s * 0.03); c.fill();
    bars(c, x0, -h / 2 + s * 0.76, ww, 4, s * 0.1, C.gris2, seed, s * 0.045);
  } else if (kind === 'patente') {
    c.fillStyle = accent; rrect(c, x0, -h / 2 + s * 0.1, s * 0.34, s * 0.08, s * 0.04); c.fill();
    ln(c, accent, s * 0.025);
    c.beginPath(); c.arc(0, -h / 2 + s * 0.48, s * 0.17, 0, Math.PI * 2); c.stroke();
    c.beginPath(); c.moveTo(-s * 0.1, -h / 2 + s * 0.48); c.lineTo(s * 0.1, -h / 2 + s * 0.48); c.moveTo(0, -h / 2 + s * 0.38); c.lineTo(0, -h / 2 + s * 0.58); c.stroke();
    bars(c, x0, -h / 2 + s * 0.78, ww, 4, s * 0.1, C.gris2, seed, s * 0.045);
  } else if (kind === 'reporte') {
    c.fillStyle = accent; rrect(c, -w / 2, -h / 2, w, s * 0.34, [s * 0.06, s * 0.06, 0, 0]); c.fill();
    c.fillStyle = hexA(C.blanco, 0.85); rrect(c, x0, -h / 2 + s * 0.12, ww * 0.6, s * 0.06, s * 0.03); c.fill();
    // mini gráfica de barras
    const r = rng(seed); c.fillStyle = hexA(accent, 0.55);
    for (let i = 0; i < 5; i++) { const bh = s * (0.1 + r() * 0.22); rrect(c, x0 + i * ww * 0.2, -h / 2 + s * 0.78 - bh, ww * 0.13, bh, s * 0.02); c.fill(); }
    bars(c, x0, -h / 2 + s * 0.88, ww, 3, s * 0.1, C.gris2, seed, s * 0.045);
  } else {
    // paper académico: título centrado, dos columnas
    c.fillStyle = C.negro; rrect(c, x0 + ww * 0.1, -h / 2 + s * 0.12, ww * 0.8, s * 0.055, s * 0.03); c.fill();
    c.fillStyle = C.gris1; rrect(c, x0 + ww * 0.25, -h / 2 + s * 0.22, ww * 0.5, s * 0.035, s * 0.02); c.fill();
    const cw = ww * 0.47;
    bars(c, x0, -h / 2 + s * 0.36, cw, 7, s * 0.1, C.gris2, seed, s * 0.04);
    bars(c, x0 + ww * 0.53, -h / 2 + s * 0.36, cw, 7, s * 0.1, C.gris2, seed + 3, s * 0.04);
  }
}

/** Una scan card: código, título, etiqueta y nivel de impacto. w = ancho. */
export function scanCard(c: CanvasRenderingContext2D, w: number, i: number, o: { col?: string; tag?: string; code?: string; title?: string } = {}) {
  const h = w * 0.66, col = o.col ?? C.azul;
  box(c, -w / 2, -h / 2, w, h, w * 0.06, C.blanco, { shadow: 0.9 });
  c.fillStyle = col; rrect(c, -w / 2, -h / 2, w * 0.05, h, [w * 0.06, 0, 0, w * 0.06]); c.fill();
  const x0 = -w / 2 + w * 0.12;
  text(c, o.code ?? `SC-${String(101 + i * 7).padStart(3, '0')}`, x0, -h / 2 + w * 0.13, { w: 800, size: w * 0.075, col, ls: 1 });
  // puntos de impacto
  for (let k = 0; k < 3; k++) { c.fillStyle = k <= i % 3 ? col : C.gris2; c.beginPath(); c.arc(w / 2 - w * 0.1 - k * w * 0.065, -h / 2 + w * 0.105, w * 0.022, 0, Math.PI * 2); c.fill(); }
  if (o.title) text(c, o.title, x0, -h / 2 + w * 0.27, { w: 700, size: w * 0.075, col: C.negro });
  else bars(c, x0, -h / 2 + w * 0.2, w * 0.75, 2, w * 0.08, hexA(C.negro, 0.75), i + 2, w * 0.045);
  bars(c, x0, -h / 2 + w * 0.38, w * 0.75, 2, w * 0.065, C.gris2, i + 5, w * 0.03);
  const tag = o.tag ?? ['Tecnología', 'Regulación', 'Social', 'Mercado'][i % 4]!;
  const tw = measureText(c, tag, 700, w * 0.06) + w * 0.08;
  c.fillStyle = hexA(col, 0.14); rrect(c, x0, h / 2 - w * 0.15, tw, w * 0.1, w * 0.05); c.fill();
  text(c, tag, x0 + w * 0.04, h / 2 - w * 0.078, { w: 700, size: w * 0.06, col });
}

/** Portada de un reporte (título y subtítulo), de ancho w. */
export function cover(c: CanvasRenderingContext2D, w: number, title: string, sub: string, col: string = C.azul, o: { ink?: string; badge?: string; seed?: number } = {}) {
  const h = w * 1.3, ink = o.ink ?? C.blanco;
  box(c, -w / 2, -h / 2, w, h, w * 0.04, col, { shadow: 1 });
  // formas geométricas de portada
  c.save(); c.beginPath(); rrect(c, -w / 2, -h / 2, w, h, w * 0.04); c.clip();
  const r = rng(o.seed ?? 3);
  for (let i = 0; i < 4; i++) {
    c.strokeStyle = hexA(ink, 0.16); c.lineWidth = w * 0.02;
    c.beginPath(); c.arc(w * (0.1 + r() * 0.5), -h * (0.05 + r() * 0.3), w * (0.18 + i * 0.12), 0, Math.PI * 2); c.stroke();
  }
  c.restore();
  text(c, 'INNLAB FORESIGHT', -w / 2 + w * 0.09, -h / 2 + w * 0.14, { w: 800, size: w * 0.055, col: hexA(ink, 0.85), ls: 2 });
  const size = Math.min(w * 0.13, (w * 0.82 * w * 0.13) / Math.max(1, measureText(c, title, 800, w * 0.13)));
  text(c, title, -w / 2 + w * 0.09, h / 2 - w * 0.36, { w: 800, size, col: ink });
  text(c, sub, -w / 2 + w * 0.09, h / 2 - w * 0.22, { w: 500, size: w * 0.06, col: hexA(ink, 0.85) });
  c.fillStyle = hexA(ink, 0.85); rrect(c, -w / 2 + w * 0.09, h / 2 - w * 0.14, w * 0.18, w * 0.02, w * 0.01); c.fill();
  if (o.badge) {
    const bw = measureText(c, o.badge, 800, w * 0.06) + w * 0.12;
    c.fillStyle = C.amarillo; rrect(c, w / 2 - bw - w * 0.06, -h / 2 + w * 0.22, bw, w * 0.11, w * 0.055); c.fill();
    text(c, o.badge, w / 2 - bw / 2 - w * 0.06, -h / 2 + w * 0.3, { w: 800, size: w * 0.06, col: C.azul, align: 'center' });
  }
}

/** Ventana de navegador (w × h) con barra superior; `fn` dibuja el contenido en coordenadas locales (0,0 = arriba izq. del contenido). */
export function browser(c: CanvasRenderingContext2D, w: number, h: number, url: string, fn: (cw: number, ch: number) => void, o: { shadow?: number } = {}) {
  const bar = Math.max(34, w * 0.045);
  box(c, -w / 2, -h / 2, w, h, w * 0.018, C.blanco, { shadow: o.shadow ?? 1 });
  c.fillStyle = '#EEEEF6'; rrect(c, -w / 2, -h / 2, w, bar, [w * 0.018, w * 0.018, 0, 0]); c.fill();
  [C.naranja, C.amarillo, C.verde].forEach((col, i) => { c.fillStyle = col; c.beginPath(); c.arc(-w / 2 + bar * 0.6 + i * bar * 0.5, -h / 2 + bar / 2, bar * 0.14, 0, Math.PI * 2); c.fill(); });
  c.fillStyle = C.blanco; rrect(c, -w / 2 + bar * 2.2, -h / 2 + bar * 0.2, w * 0.5, bar * 0.6, bar * 0.3); c.fill();
  text(c, url, -w / 2 + bar * 2.5, -h / 2 + bar * 0.63, { w: 500, size: bar * 0.38, col: C.gris1 });
  c.save(); c.beginPath(); c.rect(-w / 2, -h / 2 + bar, w, h - bar); c.clip();
  c.translate(-w / 2, -h / 2 + bar); fn(w, h - bar);
  c.restore();
}

/** Bloque de calendario (un mes): w de ancho. */
export function calendar(c: CanvasRenderingContext2D, w: number, label: string, col: string = C.azul, fillK = 1) {
  const h = w * 1.0;
  box(c, -w / 2, -h / 2, w, h, w * 0.08, C.blanco, { shadow: 0.9 });
  c.fillStyle = col; rrect(c, -w / 2, -h / 2, w, h * 0.24, [w * 0.08, w * 0.08, 0, 0]); c.fill();
  text(c, label, 0, -h / 2 + h * 0.165, { w: 800, size: w * 0.13, col: C.blanco, align: 'center' });
  const g = w * 0.13, x0 = -w / 2 + w * 0.12, y0 = -h / 2 + h * 0.34;
  for (let r = 0; r < 4; r++) for (let k = 0; k < 6; k++) {
    const idx = r * 6 + k, on = idx / 24 < fillK;
    c.fillStyle = on ? hexA(col, 0.75) : '#EBEBF3';
    rrect(c, x0 + k * g, y0 + r * g, g * 0.72, g * 0.72, g * 0.16); c.fill();
  }
}

/** Ícono: chip (tecnologías). */
export function iconChip(c: CanvasRenderingContext2D, s: number, col: string) {
  ln(c, col, s * 0.07);
  rrect(c, -s * 0.3, -s * 0.3, s * 0.6, s * 0.6, s * 0.08); c.stroke();
  rrect(c, -s * 0.13, -s * 0.13, s * 0.26, s * 0.26, s * 0.04); c.stroke();
  c.beginPath();
  for (const k of [-0.15, 0, 0.15]) { c.moveTo(k * s, -s * 0.3); c.lineTo(k * s, -s * 0.45); c.moveTo(k * s, s * 0.3); c.lineTo(k * s, s * 0.45); c.moveTo(-s * 0.3, k * s); c.lineTo(-s * 0.45, k * s); c.moveTo(s * 0.3, k * s); c.lineTo(s * 0.45, k * s); }
  c.stroke();
}
/** Ícono: documento con líneas (investigaciones). */
export function iconPaper(c: CanvasRenderingContext2D, s: number, col: string) {
  ln(c, col, s * 0.07);
  c.beginPath(); c.moveTo(-s * 0.3, -s * 0.42); c.lineTo(s * 0.12, -s * 0.42); c.lineTo(s * 0.3, -s * 0.24); c.lineTo(s * 0.3, s * 0.42); c.lineTo(-s * 0.3, s * 0.42); c.closePath(); c.stroke();
  c.beginPath(); c.moveTo(-s * 0.16, -s * 0.1); c.lineTo(s * 0.16, -s * 0.1); c.moveTo(-s * 0.16, s * 0.06); c.lineTo(s * 0.16, s * 0.06); c.moveTo(-s * 0.16, s * 0.22); c.lineTo(s * 0.06, s * 0.22); c.stroke();
}
/** Ícono: diana (a la medida). */
export function iconTarget(c: CanvasRenderingContext2D, s: number, col: string) {
  ln(c, col, s * 0.07);
  for (const r of [0.42, 0.27, 0.12]) { c.beginPath(); c.arc(0, 0, s * r, 0, Math.PI * 2); c.stroke(); }
  c.beginPath(); c.moveTo(0, 0); c.lineTo(s * 0.42, -s * 0.42); c.stroke();
}
/** Ícono: radar (barrido que gira con t). */
export function iconRadar(c: CanvasRenderingContext2D, s: number, col: string, t: number) {
  ln(c, col, s * 0.06);
  for (const r of [0.45, 0.3, 0.15]) { c.beginPath(); c.arc(0, 0, s * r, 0, Math.PI * 2); c.stroke(); }
  const a = t * 2.2;
  c.save(); c.fillStyle = hexA(col, 0.25); c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, s * 0.45, a - 0.7, a); c.closePath(); c.fill(); c.restore();
  c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(a) * s * 0.45, Math.sin(a) * s * 0.45); c.stroke();
  c.fillStyle = col; for (const [x, y] of [[0.2, -0.15], [-0.25, 0.1], [0.05, 0.3]]) { c.beginPath(); c.arc(x! * s, y! * s, s * 0.04, 0, Math.PI * 2); c.fill(); }
}
/** Ícono: engranaje (automatización). `t` lo hace girar. */
export function iconGear(c: CanvasRenderingContext2D, s: number, col: string, t = 0, hole: string = C.blanco) {
  c.save(); c.rotate(t * 0.8);
  c.fillStyle = col; c.beginPath();
  const n = 8;
  for (let i = 0; i < n * 2; i++) { const a = (i / (n * 2)) * Math.PI * 2, r = i % 2 ? s * 0.34 : s * 0.44; const a2 = a + Math.PI / (n * 2); c.lineTo(Math.cos(a) * r, Math.sin(a) * r); c.lineTo(Math.cos(a2) * r, Math.sin(a2) * r); }
  c.closePath(); c.fill();
  c.fillStyle = hole; c.beginPath(); c.arc(0, 0, s * 0.15, 0, Math.PI * 2); c.fill();
  c.restore();
}
/** Ícono: cerebro/IA (nodos conectados). */
export function iconAI(c: CanvasRenderingContext2D, s: number, col: string, t = 0) {
  const P = [[0, -0.32], [-0.3, -0.1], [0.3, -0.1], [-0.18, 0.26], [0.18, 0.26], [0, 0]] as const;
  ln(c, col, s * 0.05);
  const E = [[0, 1], [0, 2], [1, 3], [2, 4], [3, 4], [5, 0], [5, 1], [5, 2], [5, 3], [5, 4]];
  c.beginPath(); for (const [a, b] of E) { c.moveTo(P[a!]![0] * s, P[a!]![1] * s); c.lineTo(P[b!]![0] * s, P[b!]![1] * s); } c.stroke();
  P.forEach(([x, y], i) => { c.fillStyle = col; c.beginPath(); c.arc(x * s, y * s, s * (0.075 + 0.02 * Math.sin(t * 4 + i)), 0, Math.PI * 2); c.fill(); });
}
/** Ícono: lupa con persona (curaduría humana). */
export function iconHuman(c: CanvasRenderingContext2D, s: number, col: string) {
  c.fillStyle = col;
  c.beginPath(); c.arc(0, -s * 0.18, s * 0.17, 0, Math.PI * 2); c.fill();
  c.beginPath(); c.ellipse(0, s * 0.3, s * 0.32, s * 0.24, 0, Math.PI, 0); c.closePath(); c.fill();
  ln(c, C.blanco, s * 0.05);
  c.beginPath(); c.moveTo(-s * 0.1, s * 0.2); c.lineTo(-s * 0.02, s * 0.27); c.lineTo(s * 0.12, s * 0.13); c.stroke();
}

/** Insignia "check" pequeña (fuente verificable). */
export function verified(c: CanvasRenderingContext2D, r: number, k = 1) {
  if (k <= 0) return;
  c.save(); c.scale(k, k);
  c.fillStyle = C.verde; c.beginPath(); c.arc(0, 0, r, 0, Math.PI * 2); c.fill();
  ln(c, C.blanco, r * 0.24); c.beginPath(); c.moveTo(-r * 0.42, 0); c.lineTo(-r * 0.1, r * 0.32); c.lineTo(r * 0.45, -r * 0.3); c.stroke();
  c.restore();
}

/** Flecha recta con punta, de a hacia b, dibujada hasta la fracción k. */
export function arrow(c: CanvasRenderingContext2D, ax: number, ay: number, bx: number, by: number, k: number, col: string, lw = 6) {
  k = clamp(k); if (k <= 0) return;
  const x = ax + (bx - ax) * k, y = ay + (by - ay) * k;
  ln(c, col, lw); c.beginPath(); c.moveTo(ax, ay); c.lineTo(x, y); c.stroke();
  const a = Math.atan2(by - ay, bx - ax), hs = lw * 3;
  c.beginPath(); c.moveTo(x - Math.cos(a - 0.5) * hs, y - Math.sin(a - 0.5) * hs); c.lineTo(x, y); c.lineTo(x - Math.cos(a + 0.5) * hs, y - Math.sin(a + 0.5) * hs); c.stroke();
}

/** Etiqueta en pastilla centrada en (0,0). */
export function tag(c: CanvasRenderingContext2D, s: string, size: number, fill: string, ink: string, o: { w?: number; padX?: number } = {}) {
  const tw = measureText(c, s, o.w ?? 700, size) + (o.padX ?? size * 1.1) * 2, h = size * 2;
  c.fillStyle = fill; rrect(c, -tw / 2, -h / 2, tw, h, h / 2); c.fill();
  text(c, s, 0, size * 0.36, { w: o.w ?? 700, size, col: ink, align: 'center' });
  return tw;
}
