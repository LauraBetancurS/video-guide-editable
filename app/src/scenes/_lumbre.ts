// LUMBRE — dibujos que comparten las escenas l1…l9 (además del kit FactorUno, _fu.ts, con la paleta de Lumbre):
// el pueblo de palafitos junto al río, el sol, la estación comunitaria con 4 paneles, la batería portátil
// (lima con naranja) y los aparatos de la casa. Todo plano, con líneas finas, esquinas rectas.
import { vnoise } from './_kit';
import { F, clamp, fe, ft, rgba } from './_fu';

/** Mezcla dos colores #rrggbb (k 0..1). */
export function mix(a: string, b: string, k: number) {
  const p = parseInt(a.slice(1), 16), q = parseInt(b.slice(1), 16), u = clamp(k);
  const ch = (s: number) => Math.round(((p >> s) & 255) * (1 - u) + ((q >> s) & 255) * u);
  return `rgb(${ch(16)},${ch(8)},${ch(0)})`;
}

/** Cielo: de día (blanco con un toque cian) a noche (negro). night 0..1. */
export function cielo(c: CanvasRenderingContext2D, night: number) {
  const g = c.createLinearGradient(0, 0, 0, 1080);
  g.addColorStop(0, mix('#E9FEFF', '#0B0B0B', night));
  g.addColorStop(0.7, mix('#FFFFFF', '#141414', night));
  g.addColorStop(1, mix('#FFFFFF', '#141414', night));
  c.fillStyle = g; c.fillRect(0, 0, 1920, 1080);
  // estrellas fijas (sin azar: semillas)
  if (night > 0.4) {
    for (let i = 0; i < 60; i++) {
      const x = (vnoise(i * 3.1, 2) * 0.5 + 0.5) * 1920, y = (vnoise(i * 7.7, 5) * 0.5 + 0.5) * 520;
      c.fillStyle = rgba(F.hueso, (night - 0.4) * 0.9 * (0.4 + 0.3 * (i % 3)));
      c.fillRect(x, y, 2, 2);
    }
  }
}

/** Sol (o luna) en (x, y). */
export function sol(c: CanvasRenderingContext2D, x: number, y: number, r: number, t: number, col: string = F.naranja) {
  const g = c.createRadialGradient(x, y, r * 0.6, x, y, r * 3);
  g.addColorStop(0, rgba(col, 0.35)); g.addColorStop(1, rgba(col, 0));
  c.fillStyle = g; c.fillRect(x - r * 3, y - r * 3, r * 6, r * 6);
  c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill();
  c.save(); c.strokeStyle = rgba(col, 0.6); c.lineWidth = 3; c.lineCap = 'round';
  c.beginPath();
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2 + t * 0.15;
    c.moveTo(x + Math.cos(a) * r * 1.35, y + Math.sin(a) * r * 1.35); c.lineTo(x + Math.cos(a) * r * 1.6, y + Math.sin(a) * r * 1.6);
  }
  c.stroke(); c.restore();
}

/** Casa de palafito: pilotes sobre el agua, paredes de madera, techo de zinc. (x, y) = centro del piso. */
export function palafito(c: CanvasRenderingContext2D, x: number, y: number, s: number, night: number, light: number, i = 0) {
  const wall = mix('#3B3B3B', '#1E1E1E', night), roof = mix('#5A5A5A', '#2A2A2A', night), stilt = mix('#2A2A2A', '#111111', night);
  c.save(); c.translate(x, y); c.scale(s, s);
  c.fillStyle = stilt; for (let k = -2; k <= 2; k++) c.fillRect(k * 46 - 4, 0, 8, 90);
  c.fillRect(-120, -6, 240, 10);
  c.fillStyle = wall; c.fillRect(-110, -130, 220, 126);
  c.strokeStyle = rgba(F.hueso, 0.08 + 0.04 * (1 - night)); c.lineWidth = 2;
  for (let k = 1; k < 8; k++) { c.beginPath(); c.moveTo(-110 + k * 27.5, -130); c.lineTo(-110 + k * 27.5, -4); c.stroke(); }
  c.fillStyle = roof; c.beginPath(); c.moveTo(-136, -128); c.lineTo(0, -196 - (i % 2) * 10); c.lineTo(136, -128); c.closePath(); c.fill();
  // ventana: con luz (lima cálido) cuando hay energía
  const wx = i % 2 ? 30 : -60;
  c.fillStyle = mix('#151515', '#0A0A0A', night); c.fillRect(wx, -100, 48, 48);
  if (light > 0) {
    c.fillStyle = rgba(F.lima, 0.9 * light); c.fillRect(wx, -100, 48, 48);
    const g = c.createRadialGradient(wx + 24, -76, 4, wx + 24, -76, 120);
    g.addColorStop(0, rgba(F.lima, 0.35 * light)); g.addColorStop(1, rgba(F.lima, 0));
    c.fillStyle = g; c.fillRect(wx - 100, -196, 248, 240);
  }
  c.fillStyle = mix('#151515', '#0A0A0A', night); c.fillRect(i % 2 ? -70 : 30, -96, 40, 92);
  c.restore();
}

/** Palmera sencilla. */
export function palma(c: CanvasRenderingContext2D, x: number, y: number, s: number, t: number, night: number, i = 0) {
  const col = mix('#2E2E2E', '#151515', night);
  c.save(); c.translate(x, y); c.scale(s, s);
  c.strokeStyle = col; c.lineWidth = 10; c.lineCap = 'round';
  c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(14, -120, 4, -240); c.stroke();
  c.lineWidth = 7;
  for (let k = 0; k < 6; k++) {
    const a = -Math.PI / 2 + (k - 2.5) * 0.55 + 0.04 * Math.sin(t * 1.2 + i + k);
    c.beginPath(); c.moveTo(4, -240);
    c.quadraticCurveTo(4 + Math.cos(a) * 70, -240 + Math.sin(a) * 70 - 20, 4 + Math.cos(a) * 130, -240 + Math.sin(a) * 50 + 40);
    c.stroke();
  }
  c.restore();
}

/** El pueblo junto al río: palafitos, palmas y el agua con reflejos. `light` = casas con luz (0..1). */
export function pueblo(c: CanvasRenderingContext2D, t: number, night: number, light: number, o: { y?: number; x0?: number; scale?: number } = {}) {
  const y = o.y ?? 820, s = o.scale ?? 1, x0 = o.x0 ?? 0;
  // río
  const g = c.createLinearGradient(0, y + 60 * s, 0, 1080);
  g.addColorStop(0, mix('#DDF7F8', '#101414', night)); g.addColorStop(1, mix('#CFEFF1', '#0B0E0E', night));
  c.fillStyle = g; c.fillRect(0, y + 60 * s, 1920, 1080);
  c.strokeStyle = rgba(night > 0.5 ? F.cian : '#7FC9CC', 0.25); c.lineWidth = 2;
  for (let k = 0; k < 14; k++) {
    const yy = y + 80 * s + k * 16, off = (t * 30 + k * 57) % 260;
    c.beginPath();
    for (let xx = -260 + off; xx < 1920; xx += 260) { c.moveTo(xx, yy); c.lineTo(xx + 90, yy); }
    c.stroke();
  }
  // palmas y casas
  palma(c, x0 + 120, y + 40 * s, 1.1 * s, t, night, 0);
  palma(c, x0 + 1830, y + 40 * s, 1.2 * s, t, night, 1);
  const houses = [260, 560, 860, 1180, 1500];
  houses.forEach((hx, i) => palafito(c, x0 + hx * 1, y - 20 * s + (i % 2) * 14, (0.92 + 0.08 * (i % 3)) * s, night, light * (i === 2 ? 1 : clamp(light * 1.2 - i * 0.05)), i));
}

/** Batería portátil Lumbre: cuerpo lima, franja naranja, asa y luces de carga. (x, y) = centro; level 0..1. */
export function bateria(c: CanvasRenderingContext2D, x: number, y: number, s: number, level = 1, o: { glow?: number } = {}) {
  c.save(); c.translate(x, y); c.scale(s, s);
  if (o.glow) {
    const g = c.createRadialGradient(0, 0, 20, 0, 0, 200);
    g.addColorStop(0, rgba(F.lima, 0.35 * o.glow)); g.addColorStop(1, rgba(F.lima, 0));
    c.fillStyle = g; c.fillRect(-200, -200, 400, 400);
  }
  c.strokeStyle = F.carbon; c.lineWidth = 8; c.lineCap = 'square';
  c.beginPath(); c.moveTo(-40, -92); c.lineTo(-40, -118); c.lineTo(40, -118); c.lineTo(40, -92); c.stroke();
  c.fillStyle = F.lima; c.fillRect(-80, -92, 160, 184);
  c.fillStyle = F.naranja; c.fillRect(-80, -92, 160, 40);
  c.fillStyle = F.carbon; c.fillRect(-80, 92, 160, 10);
  // luces de carga
  for (let i = 0; i < 4; i++) {
    c.fillStyle = i < Math.round(level * 4) ? F.carbon : rgba(F.carbon, 0.18);
    c.fillRect(-54 + i * 30, 50, 20, 14);
  }
  // rayo
  c.strokeStyle = F.carbon; c.lineWidth = 6; c.lineJoin = 'round';
  c.beginPath(); c.moveTo(6, -36); c.lineTo(-14, 6); c.lineTo(4, 6); c.lineTo(-6, 34); c.lineTo(16, -6); c.lineTo(-2, -6); c.closePath(); c.stroke();
  c.restore();
}

/**
 * Estación comunitaria: techo con 4 paneles solares, gabinete carbón con la compuerta lima (se abre con `door`),
 * almacenamiento con su nivel (`store`) y baterías adentro. (x, y) = centro de la base.
 */
export function estacion(c: CanvasRenderingContext2D, x: number, y: number, s: number, t: number, o: { door?: number; store?: number; night?: number; slots?: number[]; panelGlow?: number } = {}) {
  const night = o.night ?? 0;
  c.save(); c.translate(x, y); c.scale(s, s);
  // postes y techo
  c.fillStyle = mix('#3A3A3A', '#2A2A2A', night);
  c.fillRect(-250, -560, 14, 560); c.fillRect(236, -560, 14, 560);
  // 4 paneles inclinados
  for (let i = 0; i < 4; i++) {
    const px = -290 + i * 148, py = -640;
    c.save(); c.translate(px, py); c.transform(1, 0, -0.25, 1, 0, 0);
    c.fillStyle = '#1F2A2C'; c.fillRect(0, 0, 140, 90);
    c.strokeStyle = rgba(F.cian, 0.55 + 0.4 * (o.panelGlow ?? 0) * (0.5 + 0.5 * Math.sin(t * 3 + i))); c.lineWidth = 2;
    c.strokeRect(1, 1, 138, 88);
    c.beginPath();
    for (let k = 1; k < 4; k++) { c.moveTo(k * 35, 0); c.lineTo(k * 35, 90); }
    c.moveTo(0, 45); c.lineTo(140, 45); c.stroke();
    c.restore();
  }
  c.fillStyle = mix('#4A4A4A', '#333333', night); c.fillRect(-300, -548, 620, 12);
  // gabinete
  c.fillStyle = F.carbon; c.fillRect(-200, -420, 400, 420);
  c.strokeStyle = rgba(F.hueso, 0.15); c.lineWidth = 2; c.strokeRect(-200, -420, 400, 420);
  // izquierda: ALMACENAMIENTO de la estación (módulos fijos, borde cian; NO son las baterías portátiles)
  const st = clamp(o.store ?? 0.8);
  for (let i = 0; i < 4; i++) {
    const my = -110 - i * 74, fill = clamp(st * 4 - i);
    c.fillStyle = '#101414'; c.fillRect(-184, my - 60, 112, 64);
    c.fillStyle = rgba(F.cian, 0.85); c.fillRect(-184, my + 4 - 64 * fill, 112 * 0.18, 64 * fill);
    c.fillRect(-184, my - 60 + 64 * (1 - fill), 112, 0);
    c.strokeStyle = rgba(F.cian, 0.9); c.lineWidth = 2.5; c.strokeRect(-184, my - 60, 112, 64);
    c.fillStyle = rgba(F.cian, 0.85 * fill); c.fillRect(-160, my - 42, 70 * fill, 10);
  }
  c.fillStyle = rgba(F.hueso, 0.12); c.fillRect(-58, -410, 2, 380);
  // derecha: bahía de baterías PORTÁTILES (se ven con la compuerta abierta)
  const slots = o.slots ?? [1, 1, 1, 1];
  slots.forEach((lv, i) => { if (lv >= 0) bateria(c, 4 + (i % 2) * 120, -300 + Math.floor(i / 2) * 170, 0.44, lv); });
  // compuerta lima de la bahía (se abre hacia la derecha, como una puerta que gira)
  const d = clamp(o.door ?? 0);
  const dw = 250 * (1 - fe(d) * 0.92);
  c.fillStyle = F.lima; c.fillRect(-46, -410, dw, 380);
  if (dw > 20) {
    c.fillStyle = F.carbon; c.fillRect(-46 + dw - 24, -230, 10, 60);
    ft(c, 'LUMBRE', -46 + dw / 2, -360, { w: 500, size: 22, col: F.carbon, align: 'center', ls: 0.1, alpha: clamp(dw / 160) });
  }
  // base
  c.fillStyle = mix('#555555', '#2E2E2E', night); c.fillRect(-280, 0, 560, 16);
  c.restore();
}

/** Línea de flujo de energía: puntos que avanzan por un camino (polilínea), k = cuánto del camino está dibujado. */
export function flujo(c: CanvasRenderingContext2D, pts: [number, number][], t: number, k: number, col: string, o: { lw?: number; speed?: number } = {}) {
  if (k <= 0) return;
  const lens: number[] = [0];
  for (let i = 1; i < pts.length; i++) lens.push(lens[i - 1]! + Math.hypot(pts[i]![0] - pts[i - 1]![0], pts[i]![1] - pts[i - 1]![1]));
  const L = lens[lens.length - 1]! * clamp(k);
  const at = (d: number): [number, number] => {
    for (let i = 1; i < pts.length; i++) if (d <= lens[i]!) { const u = (d - lens[i - 1]!) / Math.max(1e-6, lens[i]! - lens[i - 1]!); return [pts[i - 1]![0] + (pts[i]![0] - pts[i - 1]![0]) * u, pts[i - 1]![1] + (pts[i]![1] - pts[i - 1]![1]) * u]; }
    return pts[pts.length - 1]!;
  };
  c.save(); c.strokeStyle = rgba(col, 0.35); c.lineWidth = o.lw ?? 3; c.lineCap = 'round';
  c.beginPath(); c.moveTo(pts[0]![0], pts[0]![1]);
  for (let d = 0; d <= L; d += 8) { const p = at(d); c.lineTo(p[0], p[1]); }
  c.stroke();
  // pulsos que viajan
  c.fillStyle = col;
  const sp = o.speed ?? 260, gap = 70;
  for (let d = ((t * sp) % gap); d < L; d += gap) { const p = at(d); c.fillRect(p[0] - 5, p[1] - 5, 10, 10); }
  c.restore();
}

// ------------------------------------------------------------------ aparatos de la casa (líneas, sin relleno)
function lw(c: CanvasRenderingContext2D, col: string, w = 5) { c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round'; c.lineJoin = 'round'; }
export const aparato = {
  celular(c: CanvasRenderingContext2D, s: number, col: string, k: number) {
    lw(c, col); c.strokeRect(-s * 0.3, -s * 0.5, s * 0.6, s);
    c.fillStyle = F.lima; c.fillRect(-s * 0.18, s * 0.28 - s * 0.6 * k, s * 0.36, s * 0.6 * k);
    c.strokeRect(-s * 0.18, -s * 0.32, s * 0.36, s * 0.6);
  },
  lampara(c: CanvasRenderingContext2D, s: number, col: string, k: number) {
    if (k > 0) {
      const g = c.createRadialGradient(0, -s * 0.15, 4, 0, -s * 0.15, s * 1.1);
      g.addColorStop(0, rgba(F.lima, 0.55 * k)); g.addColorStop(1, rgba(F.lima, 0));
      c.fillStyle = g; c.fillRect(-s * 1.1, -s * 1.25, s * 2.2, s * 2.2);
      c.fillStyle = rgba(F.lima, k); c.beginPath(); c.arc(0, -s * 0.15, s * 0.26, 0, Math.PI * 2); c.fill();
    }
    lw(c, col); c.beginPath(); c.arc(0, -s * 0.15, s * 0.3, Math.PI * 0.8, Math.PI * 2.2); c.stroke();
    c.beginPath(); c.moveTo(-s * 0.14, s * 0.18); c.lineTo(s * 0.14, s * 0.18); c.moveTo(-s * 0.1, s * 0.3); c.lineTo(s * 0.1, s * 0.3); c.stroke();
  },
  radio(c: CanvasRenderingContext2D, s: number, col: string, k: number, t: number) {
    lw(c, col); c.strokeRect(-s * 0.5, -s * 0.25, s, s * 0.6);
    c.beginPath(); c.moveTo(-s * 0.3, -s * 0.25); c.lineTo(s * 0.2, -s * 0.55); c.stroke();
    c.beginPath(); c.arc(-s * 0.2, s * 0.05, s * 0.15, 0, Math.PI * 2); c.stroke();
    c.beginPath(); c.moveTo(s * 0.1, -s * 0.05); c.lineTo(s * 0.35, -s * 0.05); c.moveTo(s * 0.1, s * 0.1); c.lineTo(s * 0.35, s * 0.1); c.stroke();
    if (k > 0) {
      c.strokeStyle = rgba(F.cian, k); c.lineWidth = 4;
      for (let i = 0; i < 3; i++) {
        const r = s * (0.62 + i * 0.16) + ((t * 40) % (s * 0.16));
        c.beginPath(); c.arc(0, s * 0.05, r, -0.5, 0.5); c.stroke();
        c.beginPath(); c.arc(0, s * 0.05, r, Math.PI - 0.5, Math.PI + 0.5); c.stroke();
      }
    }
  },
  portatil(c: CanvasRenderingContext2D, s: number, col: string, k: number) {
    if (k > 0) { c.fillStyle = rgba(F.cian, 0.85 * k); c.fillRect(-s * 0.42, -s * 0.42, s * 0.84, s * 0.52); }
    lw(c, col); c.strokeRect(-s * 0.46, -s * 0.46, s * 0.92, s * 0.6);
    c.beginPath(); c.moveTo(-s * 0.6, s * 0.2); c.lineTo(s * 0.6, s * 0.2); c.lineTo(s * 0.52, s * 0.3); c.lineTo(-s * 0.52, s * 0.3); c.closePath(); c.stroke();
  },
  casa(c: CanvasRenderingContext2D, s: number, col: string) {
    lw(c, col, 4);
    c.beginPath(); c.moveTo(-s * 0.4, -s * 0.05); c.lineTo(0, -s * 0.42); c.lineTo(s * 0.4, -s * 0.05); c.stroke();
    c.strokeRect(-s * 0.3, -s * 0.08, s * 0.6, s * 0.46);
    c.strokeRect(-s * 0.08, s * 0.12, s * 0.16, s * 0.26);
  },
  estacionIco(c: CanvasRenderingContext2D, s: number, col: string) {
    lw(c, col, 4);
    c.save(); c.transform(1, 0, -0.25, 1, 0, 0); c.strokeRect(-s * 0.36, -s * 0.46, s * 0.72, s * 0.22); c.restore();
    c.beginPath(); c.moveTo(-s * 0.3, -s * 0.22); c.lineTo(-s * 0.3, s * 0.42); c.moveTo(s * 0.3, -s * 0.22); c.lineTo(s * 0.3, s * 0.42); c.stroke();
    c.strokeRect(-s * 0.2, -s * 0.05, s * 0.4, s * 0.47);
  },
  bateriaIco(c: CanvasRenderingContext2D, s: number, col: string) {
    lw(c, col, 4);
    c.strokeRect(-s * 0.25, -s * 0.35, s * 0.5, s * 0.75);
    c.beginPath(); c.moveTo(-s * 0.1, -s * 0.35); c.lineTo(-s * 0.1, -s * 0.45); c.lineTo(s * 0.1, -s * 0.45); c.lineTo(s * 0.1, -s * 0.35); c.stroke();
    c.beginPath(); c.moveTo(s * 0.03, -s * 0.15); c.lineTo(-s * 0.08, s * 0.05); c.lineTo(s * 0.06, s * 0.05); c.lineTo(-s * 0.04, s * 0.25); c.stroke();
  },
  solIco(c: CanvasRenderingContext2D, s: number, col: string) {
    lw(c, col, 4);
    c.beginPath(); c.arc(0, 0, s * 0.2, 0, Math.PI * 2); c.stroke();
    c.beginPath();
    for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2; c.moveTo(Math.cos(a) * s * 0.32, Math.sin(a) * s * 0.32); c.lineTo(Math.cos(a) * s * 0.44, Math.sin(a) * s * 0.44); }
    c.stroke();
  },
};

/** «Modelo propuesto · Piloto Arusí»: marca discreta arriba a la derecha en todas las escenas de Lumbre. */
export function piloto(c: CanvasRenderingContext2D, dark: boolean, alpha = 1) {
  ft(c, 'MODELO PROPUESTO · PILOTO ARUSÍ', 1824, 66, { w: 500, size: 18, col: dark ? rgba(F.hueso, 0.55) : rgba(F.carbon, 0.45), align: 'right', ls: 0.12, alpha });
}
