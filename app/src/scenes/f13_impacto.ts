// 👉 AQUÍ SE REEMPLAZA ESTE CONTENIDO
// ESCENA 13 — Impacto (fondo blanco)
// Voz: "Así, una metodología académica evoluciona hacia un servicio de inteligencia estratégica escalable,
// accesible y contextualizado para Colombia y Latinoamérica."
// A la izquierda, "metodología académica" se convierte en "servicio de inteligencia estratégica" y llegan
// tres atributos. A la derecha, un mapa de puntos de Latinoamérica: en "Colombia" se enciende Bogotá y en
// "Latinoamérica" salen arcos hacia otras ciudades mientras el mapa se colorea en ondas.
import type { Frame, PostOverrides } from '../engine/scene';
import { C, Plate, at, clamp, decor, ease, float, hexA, inn, pop, quadPts, pt, ripple, strokeTrim, text } from './_kit';
import { arrow, box, ln } from './_foresight';

// contorno aproximado de Latinoamérica (lon, lat)
const OUT: [number, number][] = [
  [-117, 32.5], [-111, 31.3], [-108, 31.3], [-106, 31.8], [-103, 29], [-100, 28], [-97, 26], [-97.5, 22], [-96, 19], [-94, 18.5], [-91, 18.5], [-90.5, 21], [-87, 21.5], [-88, 18], [-88.5, 16], [-86, 16], [-83.5, 15], [-83.5, 11], [-82, 9], [-79.5, 9.5], [-77.5, 8.7], [-76, 9.5], [-75, 11], [-72, 12], [-71, 11], [-68, 10.5], [-64, 10.5], [-61, 10.5], [-60, 8.5], [-57, 6], [-52, 5], [-50, 1], [-48, -1], [-44, -2.5], [-40, -3], [-35, -5.5], [-35, -9], [-38.5, -13], [-39, -17], [-40.5, -21], [-42, -23], [-45, -23.5], [-48.5, -26], [-49, -29], [-51, -31], [-53.5, -34], [-56, -34.8], [-58, -34.5], [-57, -37], [-62, -39], [-62, -41], [-65, -41], [-64, -43], [-67, -46], [-66, -48], [-68.5, -50.5], [-68.5, -52.5], [-66, -55], [-70, -55.5], [-74, -52], [-75.5, -48], [-74, -44], [-73.5, -40], [-73, -37], [-71.5, -33], [-71.5, -28], [-70.5, -23], [-70, -18.5], [-72, -17], [-76, -14], [-78, -10], [-80, -7], [-81.2, -5], [-80.3, -3.5], [-80, -1], [-80, 1], [-79, 1.5], [-78, 3], [-77.3, 4], [-77.5, 6.5], [-78.2, 7.5], [-79.5, 8], [-80.5, 7.3], [-82, 8.2], [-84.5, 9.5], [-85.7, 11], [-87.5, 13], [-91, 14], [-92.5, 14.8], [-94.5, 16.1], [-96.5, 15.7], [-98, 16], [-101.5, 17.5], [-105.5, 20], [-105.3, 22.5], [-106.5, 23.5], [-109, 26], [-110.5, 27.5], [-112.5, 29.5], [-114.5, 31.5],
];
const K = 9.2, MX = 1390, MY = 545, LON0 = -76, LAT0 = -11.5;
const proj = (lon: number, lat: number) => ({ x: MX + (lon - LON0) * K, y: MY - (lat - LAT0) * K });
const BOG = proj(-74.1, 4.7);
const CITIES = [proj(-99.1, 19.4), proj(-77, -12), proj(-70.6, -33.4), proj(-58.4, -34.6), proj(-46.6, -23.5), proj(-90.5, 14.6), proj(-66.9, 10.5)];

function inside(x: number, y: number, poly: { x: number; y: number }[]) {
  let ins = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const a = poly[i]!, b = poly[j]!;
    if ((a.y > y) !== (b.y > y) && x < ((b.x - a.x) * (y - a.y)) / (b.y - a.y) + a.x) ins = !ins;
  }
  return ins;
}

export default class F13 extends Plate {
  dots: { x: number; y: number; d: number }[] = [];
  tMet = 0; tEvo = 0; tSer = 0; tEsc = 0; tAcc = 0; tCtx = 0; tCol = 0; tLat = 0;

  override setup() {
    const S = this.S, L = 'una metodología académica evoluciona';
    this.prevBg = C.azul;
    this.tMet = S.word(L, 'metodología').start;
    this.tEvo = S.word(L, 'evoluciona').start;
    this.tSer = S.word(L, 'servicio').start;
    this.tEsc = S.word(L, 'escalable').start;
    this.tAcc = S.word(L, 'accesible').start;
    this.tCtx = S.word(L, 'contextualizado').start;
    this.tCol = S.word(L, 'Colombia').start;
    this.tLat = S.word(L, 'Latinoamérica').start;
    const poly = OUT.map(([lo, la]) => proj(lo, la));
    for (let y = 120; y < 1000; y += 15) for (let x = 900; x < 1900; x += 15) {
      const xx = x + ((y / 15) % 2) * 7.5;
      if (inside(xx, y, poly)) this.dots.push({ x: xx, y, d: Math.hypot(xx - BOG.x, y - BOG.y) });
    }
  }

  draw(c: CanvasRenderingContext2D, t: number, _f: Frame): PostOverrides {
    decor(c, t, false, 131);
    const t0 = this.ctx.start;

    // ---- mapa de puntos
    const mk = inn(t, t0 + 0.1, 0.6);
    const waveR = t > this.tLat ? (t - this.tLat) * 900 : -1;
    const colR = t > this.tCol ? Math.min(90, (t - this.tCol) * 300) : -1;
    for (const d of this.dots) {
      let col = hexA(C.azul, 0.2 * mk), r = 3.4;
      if (d.d < colR) { col = C.azul; r = 4.4; }
      else if (waveR > 0 && d.d < waveR) { const e = clamp((waveR - d.d) / 200); col = hexA(C.azul, 0.2 + 0.55 * e); r = 3.4 + e * 0.8; }
      c.fillStyle = col; c.fillRect(d.x - r, d.y - r, r * 2, r * 2);
    }
    // arcos desde Bogotá
    CITIES.forEach((p, i) => {
      const k = ease.inOutCubic(clamp((t - this.tLat - i * 0.08) / 0.6));
      if (k <= 0) return;
      const mid = pt((BOG.x + p.x) / 2, (BOG.y + p.y) / 2 - 80);
      c.save(); c.strokeStyle = C.naranja; c.lineWidth = 4; strokeTrim(c, quadPts(BOG, mid, p, 30), k); c.restore();
      if (k >= 1) { c.fillStyle = C.naranja; c.beginPath(); c.arc(p.x, p.y, 9 + Math.sin(t * 4 + i) * 1.5, 0, Math.PI * 2); c.fill(); }
    });
    // Bogotá
    const bk = pop(t, this.tCol - 0.05, 0.45);
    if (bk > 0) {
      ripple(c, BOG.x, BOG.y, t, this.tCol, C.amarillo, 20, 120, 1.0);
      ripple(c, BOG.x, BOG.y, t, this.tCol + 0.5, C.amarillo, 20, 120, 1.0);
      at(c, BOG.x, BOG.y, { s: bk }, () => { c.fillStyle = C.amarillo; c.beginPath(); c.arc(0, 0, 18, 0, Math.PI * 2); c.fill(); ln(c, C.azul, 5); c.stroke(); });
      at(c, BOG.x + 150, BOG.y - 40, { s: bk }, () => { c.fillStyle = C.azul; c.beginPath(); c.roundRect(-105, -30, 210, 60, 30); c.fill(); text(c, 'Colombia', 0, 11, { w: 800, size: 30, col: C.blanco, align: 'center' }); });
    }
    const lk = pop(t, this.tLat + 0.2, 0.45);
    at(c, 1640, 930, { s: lk }, () => { c.fillStyle = C.naranja; c.beginPath(); c.roundRect(-160, -32, 320, 64, 32); c.fill(); text(c, 'Latinoamérica', 0, 11, { w: 800, size: 32, col: C.blanco, align: 'center' }); });

    // ---- izquierda: metodología → servicio
    const ak = pop(t, this.tMet - 0.05, 0.45);
    at(c, 470, 200 + float(t, 1, 3, 1.3), { s: ak }, () => {
      box(c, -300, -50, 600, 100, 50, '#EEEEF6', { shadow: 0 });
      text(c, 'Metodología académica', 0, 14, { w: 700, size: 40, col: C.gris1, align: 'center' });
    });
    arrow(c, 470, 265, 470, 335, inn(t, this.tEvo, 0.4), C.azul, 8);
    const sk = pop(t, this.tSer - 0.05, 0.5);
    at(c, 470, 440 + float(t, 2, 4, 1.2), { s: sk, r: -0.01 }, () => {
      box(c, -330, -80, 660, 160, 30, C.azul);
      text(c, 'Servicio de inteligencia', 0, -10, { w: 800, size: 44, col: C.blanco, align: 'center' });
      text(c, 'estratégica', 0, 44, { w: 800, size: 44, col: C.amarillo, align: 'center' });
    });
    const attrs: [number, string, string][] = [[this.tEsc, 'Escalable', C.verde], [this.tAcc, 'Accesible', C.morado], [this.tCtx, 'Contextualizado', C.naranja]];
    attrs.forEach(([tw, s, col], i) => {
      const k = pop(t, tw - 0.05, 0.42);
      at(c, 470, 640 + i * 105 + float(t, i + 4, 3, 1.5), { s: k, r: (i % 2 ? 1 : -1) * 0.015 }, () => {
        box(c, -250, -42, 500, 84, 42, C.blanco, { stroke: col, lw: 5 });
        c.fillStyle = col; c.beginPath(); c.arc(-205, 0, 22, 0, Math.PI * 2); c.fill();
        ln(c, C.blanco, 5); c.beginPath(); c.moveTo(-215, 0); c.lineTo(-207, 8); c.lineTo(-193, -8); c.stroke();
        text(c, s, -165, 13, { w: 800, size: 38, col: C.azul });
      });
    });
    return {};
  }
}
