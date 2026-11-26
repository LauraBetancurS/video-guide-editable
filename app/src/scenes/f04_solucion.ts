// 👉 AQUÍ SE REEMPLAZA ESTE CONTENIDO
// ESCENA 4 — La solución (fondo azul)
// Voz: "Así nace INNLAB Foresight, un sistema de vigilancia estratégica y prospectiva desarrollado desde el
// Centro de Innovación de la Universidad Icesi. Integramos inteligencia artificial, automatización y curaduría
// humana para transformar información dispersa en conocimiento estratégico accionable."
// Reveal del logo INNLAB + "Foresight". Luego tres componentes (IA, automatización, curaduría humana) que
// convergen en un solo sistema: entra información dispersa por la izquierda y sale conocimiento ordenado.
import type { Frame, PostOverrides } from '../engine/scene';
import { C, Plate, at, burst, clamp, decor, ease, float, hexA, inn, kinetic, lerp, loadImage, pop, spoken, text, type KWordT } from './_kit';
import { box, iconAI, iconGear, iconHuman, ln, rng } from './_foresight';

export default class F04 extends Plate {
  logo: HTMLImageElement | null = null;
  sub: KWordT[] = [];
  tInn = 0; tFor = 0; tCen = 0; tL2 = 0; tIA = 0; tAut = 0; tCur = 0; tTra = 0; tDis = 0; tCon = 0; tAcc = 0;
  override async load() { this.logo = await loadImage('logos/innlab_logo.svg'); }

  override setup() {
    const S = this.S, L1 = 'Así nace INNLAB', L2 = 'Integramos inteligencia';
    this.prevBg = C.blanco;
    this.tInn = S.word(L1, 'INNLAB').start;
    this.tFor = S.word(L1, 'Foresight').start;
    this.sub = spoken(S, L1, 'sistema', 'prospectiva');
    this.tCen = S.word(L1, 'Centro').start;
    this.tL2 = S.line(L2).start;
    this.tIA = S.word(L2, 'inteligencia').start;
    this.tAut = S.word(L2, 'automatización').start;
    this.tCur = S.word(L2, 'curaduría').start;
    this.tTra = S.word(L2, 'transformar').start;
    this.tDis = S.word(L2, 'dispersa').start;
    this.tCon = S.word(L2, 'conocimiento').start;
    this.tAcc = S.word(L2, 'accionable').start;
  }

  draw(c: CanvasRenderingContext2D, t: number, _f: Frame): PostOverrides {
    c.fillStyle = C.azul; c.fillRect(0, 0, 1920, 1080);
    decor(c, t, true, 43);
    // anillos de fondo
    c.save(); c.translate(960, 560);
    for (let i = 0; i < 3; i++) {
      c.rotate(t * (0.12 + i * 0.05) * (i % 2 ? -1 : 1));
      c.strokeStyle = hexA(C.blanco, 0.07); c.lineWidth = 3; c.setLineDash([26, 22]);
      c.beginPath(); c.arc(0, 0, 300 + i * 130, 0, Math.PI * 2); c.stroke();
    }
    c.setLineDash([]); c.restore();

    // ---- fase A: la marca (sube y se encoge cuando empieza la segunda frase)
    const up = ease.inOutCubic(clamp((t - this.tL2 + 0.2) / 0.6));
    const sA = lerp(1, 0.52, up), yA = lerp(0, -330, up);
    c.save(); c.translate(960, 540 + yA); c.scale(sA, sA);
    const lk = pop(t, this.tInn - 0.1, 0.5);
    if (this.logo && lk > 0) {
      const h = 120, w = (this.logo.naturalWidth / this.logo.naturalHeight) * h;
      at(c, 0, -170, { s: lk }, () => c.drawImage(this.logo!, -w / 2, -h / 2, w, h));
    }
    const fk = ease.outBack(clamp((t - this.tFor + 0.05) / 0.45), 1.4);
    if (fk > 0) at(c, 0, 10, { s: fk }, () => text(c, 'Foresight', 0, 50, { w: 800, size: 150, col: C.blanco, align: 'center' }));
    burst(c, 420, -40, t, this.tFor + 0.3, C.amarillo, 120, 10);
    c.restore();
    // subtítulo y procedencia (solo en la fase A)
    const aA = 1 - inn(t, this.tL2 - 0.25, 0.3);
    if (aA > 0) {
      c.save(); c.globalAlpha = aA;
      kinetic(c, t, this.sub, 960, 720, { w: 600, size: 46, col: C.blanco, align: 'center' });
      const ck = pop(t, this.tCen - 0.05, 0.45);
      at(c, 960, 840, { s: ck }, () => {
        c.fillStyle = C.blanco; c.beginPath(); c.roundRect(-430, -40, 860, 80, 40); c.fill();
        text(c, 'Centro de Innovación · Universidad Icesi', 0, 13, { w: 700, size: 34, col: C.azul, align: 'center' });
      });
      c.restore();
    }

    // ---- fase B: tres componentes que convergen
    if (t < this.tL2 - 0.1) return {};
    const merge = ease.inOutCubic(clamp((t - this.tTra) / 0.7));
    const comps: [number, string, (s: number) => void][] = [
      [this.tIA, 'Inteligencia artificial', (s) => iconAI(c, s, C.azul, t)],
      [this.tAut, 'Automatización', (s) => iconGear(c, s, C.azul, t)],
      [this.tCur, 'Curaduría humana', (s) => iconHuman(c, s, C.azul)],
    ];
    // el sistema (círculo que se forma al converger)
    if (merge > 0) {
      c.save(); c.globalAlpha = merge;
      c.fillStyle = hexA(C.blanco, 0.14); c.beginPath(); c.arc(960, 590, 215, 0, Math.PI * 2); c.fill();
      ln(c, C.amarillo, 6); c.beginPath(); c.arc(960, 590, 215, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * merge); c.stroke();
      c.restore();
      text(c, 'INNLAB Foresight', 960, 860, { w: 800, size: 40, col: C.blanco, align: 'center', alpha: merge });
    }
    comps.forEach(([tw, label, ic], i) => {
      const k = pop(t, tw - 0.08, 0.45);
      if (k <= 0) return;
      const a = -Math.PI / 2 + (i - 1) * (Math.PI * 2 / 3);
      const x = lerp(560 + i * 400, 960 + Math.cos(a) * 95, merge), y = lerp(590, 590 + Math.sin(a) * 95, merge);
      const s = lerp(1, 0.62, merge);
      at(c, x, y + float(t, i, 5, 1.3) * (1 - merge), { s: k * s }, () => {
        c.fillStyle = C.blanco; c.beginPath(); c.arc(0, 0, 120, 0, Math.PI * 2); c.fill();
        ic(130);
      });
      text(c, label, 560 + i * 400, 790, { w: 700, size: 36, col: C.blanco, align: 'center', alpha: k * (1 - merge) });
      text(c, '+', 760 + i * 400, 610, { w: 800, size: 70, col: hexA(C.blanco, 0.7), align: 'center', alpha: i < 2 ? inn(t, comps[i + 1]![0] - 0.1, 0.3) * (1 - merge) : 0 });
    });

    // información dispersa → conocimiento accionable
    const dk = inn(t, this.tDis - 0.1, 0.4);
    if (dk > 0) {
      const r = rng(9);
      for (let i = 0; i < 26; i++) {
        const x0 = 120 + r() * 420, y0 = 380 + r() * 420, ph = r();
        const u = ((t - this.tDis) * 0.45 + ph) % 1;
        const x = lerp(x0, 760, ease.inCubic(u)), y = lerp(y0, 590, ease.inCubic(u));
        c.fillStyle = hexA(C.blanco, dk * (0.85 - u * 0.6));
        c.beginPath(); c.arc(x, y, 8 + 4 * r(), 0, Math.PI * 2); c.fill();
      }
      text(c, 'Información dispersa', 330, 880, { w: 700, size: 34, col: C.blanco, align: 'center', alpha: dk });
    }
    const ok = inn(t, this.tCon - 0.1, 0.4);
    if (ok > 0) {
      for (let i = 0; i < 4; i++) {
        const k = pop(t, this.tCon + i * 0.2, 0.4);
        at(c, 1590, 440 + i * 105 + float(t, i, 3, 1.4), { s: k, r: -0.01 }, () => {
          box(c, -200, -40, 400, 80, 18, C.blanco, { shadow: 0.6 });
          c.fillStyle = [C.verde, C.amarillo, C.naranja, C.morado][i]!; c.beginPath(); c.arc(-160, 0, 16, 0, Math.PI * 2); c.fill();
          c.fillStyle = C.gris2; c.beginPath(); c.roundRect(-128, -12, 240 - i * 30, 24, 12); c.fill();
        });
      }
      ln(c, hexA(C.blanco, 0.6), 5);
      c.beginPath(); c.moveTo(1180, 590); c.lineTo(1180 + 170 * ok, 590); c.stroke();
      text(c, 'Conocimiento estratégico', 1590, 880, { w: 700, size: 34, col: C.blanco, align: 'center', alpha: ok });
      const ak = pop(t, this.tAcc - 0.05, 0.4);
      at(c, 1590, 940, { s: ak }, () => {
        c.fillStyle = C.amarillo; c.beginPath(); c.roundRect(-130, -28, 260, 56, 28); c.fill();
        text(c, 'accionable', 0, 11, { w: 800, size: 30, col: C.azul, align: 'center' });
      });
    }
    return {};
  }
}
