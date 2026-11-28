// 👉 AQUÍ SE REEMPLAZA ESTE CONTENIDO
// ESCENA 7 — Future Media (fondo papel)
// Voz: "La segunda: Future Media. Videos cortos sobre los insights y las tendencias del informe, para quienes no
// pueden estar en la sala. Los producimos con una plantilla en código que sincroniza animación y voz, palabra por
// palabra, y que ya pueden usar otras células de InnLab."
// Parte 1: "2 · Future Media". A la izquierda, "la sala" con pocas personas; a la derecha, muchas personas en gris.
// Salen pantallas de video ("insights", "tendencias") y las personas de afuera se encienden.
// Parte 2: la plantilla en código: un editor que se escribe solo + una onda de voz; las palabras "palabra por
// palabra" se encienden con la voz. Al final, tres células de InnLab reciben la plantilla.
import type { Frame, PostOverrides } from '../engine/scene';
import { C, Plate, at, burst, clamp, decor, doodle, doodleArrow, ease, float, hexA, inn, labelPill, outk, pop, pt, rrect, text, tornPaper } from './_kit';
import { mini, screen } from './_fv';

const CODE = [
  ['const', ' video = plantilla({'],
  ['  guion', ': "voz.txt",'],
  ['  voz', ': "voiceover.mp3",'],
  ['  estilo', ': "scrapbook",'],
  ['});', ''],
];

export default class F07 extends Plate {
  tFM = 0; tVideos = 0; tIns = 0; tTend = 0; tQuienes = 0; tSala = 0;
  tProd = 0; tPlant = 0; tCod = 0; tSinc = 0; tAnim = 0; tVoz = 0; tPal1 = 0; tPal2 = 0; tUsar = 0; tCel = 0; tInn = 0;

  override setup() {
    const S = this.S, L1 = 'La segunda: Future', L2 = 'Videos cortos', L3 = 'Los producimos';
    this.prevBg = C.azul;
    this.tFM = S.word(L1, 'Future').start;
    this.tVideos = S.word(L2, 'Videos').start;
    this.tIns = S.word(L2, 'insights').start;
    this.tTend = S.word(L2, 'tendencias').start;
    this.tQuienes = S.word(L2, 'quienes').start;
    this.tSala = S.word(L2, 'sala').start;
    this.tProd = S.word(L3, 'producimos').start;
    this.tPlant = S.word(L3, 'plantilla').start;
    this.tCod = S.word(L3, 'código').start;
    this.tSinc = S.word(L3, 'sincroniza').start;
    this.tAnim = S.word(L3, 'animación').start;
    this.tVoz = S.word(L3, 'voz').start;
    this.tPal1 = S.word(L3, 'palabra').start;
    this.tPal2 = S.word(L3, 'palabra', 1).start;
    this.tUsar = S.word(L3, 'usar').start;
    this.tCel = S.word(L3, 'células').start;
    this.tInn = S.word(L3, 'InnLab').start;
  }

  draw(c: CanvasRenderingContext2D, t: number, _f: Frame): PostOverrides {
    decor(c, t, false, 701);

    // ---- título "2 · Future Media" (sube un poco en la parte 2)
    const up = ease.inOutCubic(clamp((t - this.tProd + 0.2) / 0.5));
    const tk = ease.outBack(clamp((t - this.tFM + 0.1) / 0.45), 1.5);
    at(c, 960, 150 - 30 * up + float(t, 0, 4, 1.1), { s: tk * (1 - 0.2 * up), r: -0.018 }, () => {
      tornPaper(c, 640, 130, C.verde, 71, { tear: 9 });
      text(c, 'Future Media', 30, 30, { w: 800, size: 84, col: C.blanco, align: 'center' });
      c.fillStyle = C.amarillo; c.beginPath(); c.arc(-280, 0, 40, 0, Math.PI * 2); c.fill();
      text(c, '2', -280, 18, { w: 800, size: 54, col: C.azul, align: 'center' });
    });
    if (t < this.tFM + 0.4) text(c, 'La segunda…', 960, 160, { w: 700, size: 50, col: hexA(C.azul, 1 - tk), align: 'center' });

    // ================= Parte 1: videos para quienes no están en la sala
    const p1 = outk(t, this.tProd - 0.15, 0.35);
    if (p1 > 0) {
      c.save(); c.globalAlpha *= p1;
      // la sala
      const rk = inn(t, this.tVideos - 0.2, 0.4);
      at(c, 380, 600, { a: rk }, () => {
        c.save(); c.strokeStyle = C.azul; c.lineWidth = 6; c.setLineDash([18, 12]); rrect(c, -200, -170, 400, 340, 24); c.stroke(); c.restore();
        for (let i = 0; i < 6; i++) at(c, -110 + (i % 3) * 110, -50 + Math.floor(i / 3) * 110 + float(t, i, 2, 1.4), {}, () => mini(c, 60, C.azul));
      });
      const sk = inn(t, this.tSala, 0.35);
      if (sk > 0) labelPill(c, 'la sala', 380, 410, { fill: C.azul, col: C.blanco, size: 30, alpha: sk });
      // las personas de afuera
      const lit = (i: number) => inn(t, this.tQuienes + 0.15 + i * 0.03, 0.3);
      for (let i = 0; i < 24; i++) {
        const x = 1250 + (i % 6) * 95, y = 500 + Math.floor(i / 6) * 100;
        at(c, x, y + float(t, i + 2, 2, 1.4), { s: pop(t, this.tVideos + i * 0.015, 0.35) }, () => mini(c, 62, lit(i) > 0.5 ? C.verde : C.gris2));
      }
      if (t > this.tQuienes) labelPill(c, 'para quienes no pueden estar', 1490, 920, { fill: C.verde, col: C.blanco, size: 30, alpha: inn(t, this.tQuienes, 0.4) });
      // pantallas que vuelan de la sala hacia afuera
      const scr: [number, string, string][] = [[this.tIns, 'insights', C.azul], [this.tTend, 'tendencias', C.morado], [this.tQuienes, '', C.naranja]];
      scr.forEach(([tw, label, col], i) => {
        const k = ease.outCubic(clamp((t - tw + 0.1) / 0.8));
        if (k <= 0) return;
        const tx = 900 + i * 330, ty = 360;
        const x = 380 + (tx - 380) * k, y = 600 + (ty - 600) * k + Math.sin(k * Math.PI) * -90 + float(t, i + 5, 5, 1.3);
        at(c, x, y, { s: 0.5 + 0.5 * k, r: (i - 1) * 0.06 }, () => screen(c, 240, 150, col, label || undefined));
      });
      c.restore();
    }

    // ================= Parte 2: la plantilla en código
    const p2 = inn(t, this.tProd - 0.1, 0.4);
    if (p2 > 0) {
      c.save(); c.globalAlpha *= p2;
      // editor de código
      const ek = ease.outBack(clamp((t - this.tPlant + 0.1) / 0.45), 1.3);
      at(c, 620, 520 + float(t, 1, 4, 1.1), { s: ek, r: -0.025 }, () => {
        c.save(); c.shadowColor = 'rgba(0,0,0,0.25)'; c.shadowBlur = 24; c.shadowOffsetY = 12;
        c.fillStyle = '#23224F'; rrect(c, -380, -200, 760, 400, 24); c.fill(); c.restore();
        [C.naranja, C.amarillo, C.verde].forEach((col, i) => { c.fillStyle = col; c.beginPath(); c.arc(-340 + i * 30, -170, 9, 0, Math.PI * 2); c.fill(); });
        text(c, 'plantilla.ts', 330, -162, { w: 600, size: 22, col: hexA(C.blanco, 0.6), align: 'right' });
        const chars = Math.floor(clamp((t - this.tCod) * 38, 0, 200));
        let left = chars;
        CODE.forEach(([a, b], i) => {
          const sA = a!.slice(0, Math.max(0, left)); left -= a!.length;
          const sB = b!.slice(0, Math.max(0, left)); left -= b!.length;
          const y = -100 + i * 58;
          if (sA) text(c, sA, -330, y, { w: 700, size: 34, col: i === 0 || i === 4 ? '#B9A6FF' : C.amarillo });
          if (sB) text(c, sB, -330 + measure(c, a!), y, { w: 500, size: 34, col: C.blanco });
        });
        if (Math.floor(t * 2) % 2 === 0) { c.fillStyle = C.blanco; c.fillRect(-330 + 0, 150, 16, 4); }
      });
      if (ek > 0) labelPill(c, 'plantilla en código', 620, 790, { fill: C.azul, col: C.blanco, size: 32, alpha: ek });

      // onda de voz + "animación" y "voz"
      const vk = inn(t, this.tSinc - 0.1, 0.4);
      at(c, 1420, 430, { a: vk }, () => {
        for (let i = 0; i < 26; i++) {
          const h = 20 + 90 * Math.abs(Math.sin(t * 5 + i * 0.7)) * (0.4 + 0.6 * Math.abs(Math.sin(i * 1.3)));
          c.fillStyle = i % 2 ? C.azul : C.morado; rrect(c, -330 + i * 26, -h / 2, 14, h, 7); c.fill();
        }
      });
      const ak = pop(t, this.tAnim, 0.4), zk = pop(t, this.tVoz, 0.4);
      at(c, 1260, 300, { s: ak, r: -0.05 }, () => { tornPaper(c, 250, 70, C.amarillo, 72, { tear: 6 }); text(c, 'animación', 0, 12, { w: 800, size: 34, col: C.azul, align: 'center' }); });
      at(c, 1600, 300, { s: zk, r: 0.05 }, () => { tornPaper(c, 140, 70, C.amarillo, 73, { tear: 6 }); text(c, 'voz', 0, 12, { w: 800, size: 34, col: C.azul, align: 'center' }); });
      // "palabra por palabra": tres fichas que se encienden con la voz
      const ws: [string, number][] = [['palabra', this.tPal1], ['por', this.S.word('Los producimos', 'por').start], ['palabra', this.tPal2]];
      ws.forEach(([w, tw], i) => {
        const k = inn(t, tw - 0.03, 0.2);
        const x = 1250 + i * 175;
        at(c, x, 600, { s: 0.9 + 0.1 * k }, () => {
          c.fillStyle = k > 0.5 ? C.azul : hexA(C.azul, 0.12); rrect(c, -80, -36, 160, 72, 36); c.fill();
          text(c, w, 0, 12, { w: 700, size: 32, col: k > 0.5 ? C.blanco : C.azul, align: 'center' });
        });
      });
      // otras células de InnLab
      const ck = inn(t, this.tUsar - 0.1, 0.4);
      if (ck > 0) {
        doodleArrow(c, pt(1010, 640), pt(1100, 780), pt(1210, 800), ease.inOutCubic(clamp((t - this.tUsar) / 0.45)), C.verde, 7);
        ['Foresight', 'Futuros Vivos', 'otras células'].forEach((label, i) => {
          const k = pop(t, this.tCel + i * 0.12, 0.4);
          at(c, 1340 + i * 200, 820 + float(t, i + 8, 4, 1.3), { s: k, r: (i - 1) * 0.04 }, () => {
            c.fillStyle = C.verde; c.beginPath(); c.arc(0, 0, 74, 0, Math.PI * 2); c.fill();
            text(c, label.split(' ')[0]!, 0, label.includes(' ') ? -4 : 8, { w: 800, size: 22, col: C.blanco, align: 'center' });
            if (label.includes(' ')) text(c, label.split(' ').slice(1).join(' '), 0, 22, { w: 800, size: 22, col: C.blanco, align: 'center' });
          });
        });
        const ik = pop(t, this.tInn, 0.4);
        at(c, 1540, 935, { s: ik }, () => labelPill(c, 'InnLab', 0, 0, { fill: C.azul, col: C.blanco, size: 30 }));
        burst(c, 1540, 820, t, this.tInn + 0.2, C.amarillo, 260, 12);
      }
      c.restore();
    }
    doodle(c, 'heart', 1820, 170, 24, C.naranja, inn(t, this.tFM + 0.5, 0.5));
    return {};
  }
}

function measure(c: CanvasRenderingContext2D, s: string) { c.save(); c.font = '700 34px Jakarta'; const w = c.measureText(s).width; c.restore(); return w; }
