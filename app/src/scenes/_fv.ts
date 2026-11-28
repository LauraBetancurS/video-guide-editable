// 👉 AQUÍ SE REEMPLAZA ESTE CONTENIDO
// Íconos propios del video "Futuros Vivos" (video del proyecto): el informe de foresight, una máscara de
// teatro, una pantalla de video, un banco, una moneda, una cuadrícula de personas, una señal de ALTO y un
// sello. Se dibujan en el origen, de tamaño ~s. Todo es determinista (sin Math.random).
import { C, clamp, hexA, icon, rrect, text, vnoise } from './_kit';

/** Número fijo entre 0 y 1 para el índice i (en vez de Math.random). */
export const r01 = (i: number, seed = 0) => (vnoise(i, seed) + 1) / 2;

function ln(c: CanvasRenderingContext2D, col: string, lw: number) { c.strokeStyle = col; c.lineWidth = lw; c.lineCap = 'round'; c.lineJoin = 'round'; }

/** El informe de foresight: hoja con portada azul, título y renglones. w×h centrado en el origen. */
export function informe(c: CanvasRenderingContext2D, w: number, h: number, o: { title?: string; sub?: string; dust?: number } = {}) {
  c.save(); c.shadowColor = 'rgba(40,30,20,0.25)'; c.shadowBlur = 22; c.shadowOffsetX = 6; c.shadowOffsetY = 12;
  // hojas de atrás (grosor)
  c.fillStyle = '#F1EEE6'; rrect(c, -w / 2 + 10, -h / 2 + 10, w, h, 10); c.fill();
  c.fillStyle = C.blanco; rrect(c, -w / 2, -h / 2, w, h, 10); c.fill();
  c.restore();
  // portada azul arriba
  c.fillStyle = C.azul; rrect(c, -w / 2, -h / 2, w, h * 0.46, [10, 10, 0, 0]); c.fill();
  text(c, 'FORESIGHT', -w / 2 + w * 0.09, -h / 2 + h * 0.1, { w: 700, size: Math.max(12, w * 0.05), col: hexA(C.blanco, 0.85), ls: 3 });
  if (o.title) {
    const size = w * 0.085;
    const words = o.title.split(' ');
    const half = Math.ceil(words.length / 2);
    text(c, words.slice(0, half).join(' '), -w / 2 + w * 0.09, -h / 2 + h * 0.25, { w: 800, size, col: C.blanco });
    text(c, words.slice(half).join(' '), -w / 2 + w * 0.09, -h / 2 + h * 0.25 + size * 1.2, { w: 800, size, col: C.blanco });
  }
  c.fillStyle = C.amarillo; c.beginPath(); c.arc(w / 2 - w * 0.16, -h / 2 + h * 0.36, w * 0.06, 0, Math.PI * 2); c.fill();
  if (o.sub) text(c, o.sub, -w / 2 + w * 0.09, -h / 2 + h * 0.56, { w: 600, size: w * 0.05, col: C.azul });
  // renglones
  c.fillStyle = C.gris2;
  for (let i = 0; i < 6; i++) { const lw = [0.82, 0.7, 0.78, 0.6, 0.8, 0.5][i]!; rrect(c, -w / 2 + w * 0.09, -h / 2 + h * (o.sub ? 0.63 : 0.56) + i * h * 0.055, w * lw, h * 0.022, 3); c.fill(); }
  // polvo (0..1): una capa gris encima
  if (o.dust && o.dust > 0) { c.fillStyle = `rgba(150,140,120,${0.28 * clamp(o.dust)})`; rrect(c, -w / 2, -h / 2, w, h, 10); c.fill(); }
}

/** Máscara de teatro (blanca con rasgos del color `ink`). */
export function mask(c: CanvasRenderingContext2D, s: number, fill: string = C.blanco, ink: string = C.azul) {
  c.fillStyle = fill;
  c.beginPath();
  c.moveTo(-s * 0.45, -s * 0.38);
  c.quadraticCurveTo(0, -s * 0.5, s * 0.45, -s * 0.38);
  c.quadraticCurveTo(s * 0.5, s * 0.2, 0, s * 0.5);
  c.quadraticCurveTo(-s * 0.5, s * 0.2, -s * 0.45, -s * 0.38);
  c.fill();
  c.fillStyle = ink;
  for (const sx of [-1, 1]) { c.beginPath(); c.ellipse(sx * s * 0.18, -s * 0.12, s * 0.1, s * 0.06, sx * 0.25, 0, Math.PI * 2); c.fill(); }
  ln(c, ink, s * 0.06);
  c.beginPath(); c.arc(0, s * 0.08, s * 0.18, 0.15 * Math.PI, 0.85 * Math.PI); c.stroke();
}

/** Pantalla de video con botón de play. w×h centrada. */
export function screen(c: CanvasRenderingContext2D, w: number, h: number, col: string = C.azul, label?: string) {
  c.save(); c.shadowColor = 'rgba(40,30,20,0.22)'; c.shadowBlur = 14; c.shadowOffsetY = 8;
  c.fillStyle = col; rrect(c, -w / 2, -h / 2, w, h, Math.min(w, h) * 0.12); c.fill(); c.restore();
  c.fillStyle = C.blanco; c.beginPath(); c.arc(0, label ? -h * 0.08 : 0, Math.min(w, h) * 0.22, 0, Math.PI * 2); c.fill();
  c.fillStyle = col; const r = Math.min(w, h) * 0.1, cy = label ? -h * 0.08 : 0;
  c.beginPath(); c.moveTo(-r * 0.6, cy - r); c.lineTo(r * 1.1, cy); c.lineTo(-r * 0.6, cy + r); c.closePath(); c.fill();
  if (label) text(c, label, 0, h * 0.36, { w: 700, size: h * 0.14, col: C.blanco, align: 'center' });
}

/** Un banco (frontón y columnas). */
export function bank(c: CanvasRenderingContext2D, s: number, col: string = C.blanco) {
  c.fillStyle = col;
  c.beginPath(); c.moveTo(-s * 0.5, -s * 0.18); c.lineTo(0, -s * 0.48); c.lineTo(s * 0.5, -s * 0.18); c.closePath(); c.fill();
  rrect(c, -s * 0.48, s * 0.3, s * 0.96, s * 0.12, 3); c.fill();
  for (let i = 0; i < 4; i++) { rrect(c, -s * 0.38 + i * s * 0.24, -s * 0.12, s * 0.1, s * 0.4, 2); c.fill(); }
}

/** Moneda amarilla con "$". */
export function coin(c: CanvasRenderingContext2D, r: number) {
  c.fillStyle = C.amarillo; c.beginPath(); c.arc(0, 0, r, 0, Math.PI * 2); c.fill();
  ln(c, hexA(C.azul, 0.5), r * 0.14); c.beginPath(); c.arc(0, 0, r * 0.72, 0, Math.PI * 2); c.stroke();
  text(c, '$', 0, r * 0.38, { w: 800, size: r * 1.05, col: C.azul, align: 'center' });
}

/** Una persona chiquita (ícono lleno). */
export function mini(c: CanvasRenderingContext2D, s: number, col: string) { icon.person(c, s, col); }

/** Señal de ALTO (octágono naranja). */
export function stopSign(c: CanvasRenderingContext2D, s: number, label = '¡ALTO!') {
  c.save(); c.shadowColor = 'rgba(0,0,0,0.25)'; c.shadowBlur = 20; c.shadowOffsetY = 10;
  c.fillStyle = C.naranja; c.beginPath();
  for (let i = 0; i < 8; i++) { const a = Math.PI / 8 + (i * Math.PI) / 4; const x = Math.cos(a) * s, y = Math.sin(a) * s; if (i) c.lineTo(x, y); else c.moveTo(x, y); }
  c.closePath(); c.fill(); c.restore();
  ln(c, C.blanco, s * 0.06); c.beginPath();
  for (let i = 0; i < 8; i++) { const a = Math.PI / 8 + (i * Math.PI) / 4; const x = Math.cos(a) * s * 0.88, y = Math.sin(a) * s * 0.88; if (i) c.lineTo(x, y); else c.moveTo(x, y); }
  c.closePath(); c.stroke();
  text(c, label, 0, s * 0.17, { w: 800, size: s * 0.46, col: C.blanco, align: 'center' });
}

/** Sello de tinta: rectángulo con borde doble y texto, del color col. */
export function stamp(c: CanvasRenderingContext2D, label: string, w: number, h: number, col: string) {
  ln(c, col, 7); rrect(c, -w / 2, -h / 2, w, h, 14); c.stroke();
  ln(c, col, 3); rrect(c, -w / 2 + 12, -h / 2 + 12, w - 24, h - 24, 8); c.stroke();
  text(c, label, 0, h * 0.17, { w: 800, size: h * 0.42, col, align: 'center', ls: 2 });
}

/** Gafete de cargo (tarjeta con cordón). */
export function badge(c: CanvasRenderingContext2D, s: number, label: string) {
  ln(c, C.gris1, s * 0.03); c.beginPath(); c.moveTo(-s * 0.2, -s * 0.9); c.lineTo(0, -s * 0.5); c.lineTo(s * 0.2, -s * 0.9); c.stroke();
  c.fillStyle = C.blanco; c.save(); c.shadowColor = 'rgba(0,0,0,0.2)'; c.shadowBlur = 12; c.shadowOffsetY = 6;
  rrect(c, -s * 0.5, -s * 0.5, s, s * 0.7, s * 0.08); c.fill(); c.restore();
  c.fillStyle = C.azul; rrect(c, -s * 0.5, -s * 0.5, s, s * 0.16, [s * 0.08, s * 0.08, 0, 0]); c.fill();
  c.save(); c.translate(-s * 0.26, -s * 0.06); icon.person(c, s * 0.34, C.gris1); c.restore();
  text(c, label, s * 0.2, -s * 0.03, { w: 700, size: s * 0.11, col: C.azul, align: 'center' });
  c.fillStyle = C.gris2; rrect(c, -s * 0.02, s * 0.03, s * 0.36, s * 0.04, 2); c.fill();
}

/** Copos de hielo (para "congelado"). */
export function snow(c: CanvasRenderingContext2D, s: number, col: string = C.azul) {
  ln(c, col, s * 0.1);
  for (let i = 0; i < 3; i++) {
    const a = (i * Math.PI) / 3;
    c.beginPath(); c.moveTo(-Math.cos(a) * s * 0.5, -Math.sin(a) * s * 0.5); c.lineTo(Math.cos(a) * s * 0.5, Math.sin(a) * s * 0.5); c.stroke();
  }
}
