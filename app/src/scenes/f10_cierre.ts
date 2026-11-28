// 👉 AQUÍ SE REEMPLAZA ESTE CONTENIDO
// ESCENA 10 — Cierre (fondo azul)
// Voz: "Porque el futuro de una organización no debería solo leerse. Debería ensayarse, entre todos, antes de que
// llegue. ¿Qué futuro quieres ensayar primero?"
// Arriba, "…no debería solo leerse." junto al informe, que se cierra. Con "ensayarse" se abre un telón:
// en el escenario aparecen Valentina, Andrés y Camila, juntos ("entre todos"). La pregunta final cae en una tira
// amarilla. Al terminar la voz, todo se recoge y quedan los logos de InnLab e Icesi.
import type { Frame, PostOverrides } from '../engine/scene';
import { C, Plate, Puppet, type PupKey, at, burst, clamp, decor, doodle, drawLogos, ease, float, hexA, inn, kinetic, loadLogos, measureText, outk, pop, rrect, scratchOut, spoken, tape, text, tornPaper, type KWordT } from './_kit';

const SX = 960, SY = 610, SW = 900, SH = 400; // escenario

export default class F10 extends Plate {
  logos: (HTMLImageElement | null)[] = [];
  vale = new Puppet('valentina'); andres = new Puppet('andres'); camila = new Puppet('camila');
  kv: PupKey[] = []; ka: PupKey[] = []; kc: PupKey[] = [];
  l1: KWordT[] = []; q: KWordT[] = [];
  tLeer = 0; tEns = 0; tTodos = 0; tLlegue = 0; tQ = 0; tOut = 0;
  override async load() { [this.logos] = await Promise.all([loadLogos(), this.vale.load(), this.andres.load(), this.camila.load()]); }

  override setup() {
    const S = this.S, L1 = 'Porque el futuro de una', L2 = 'Debería ensayarse', L3 = 'Qué futuro quieres';
    this.prevBg = C.blanco;
    this.l1 = spoken(S, L1);
    this.q = spoken(S, L3);
    this.tLeer = S.word(L1, 'leerse').start;
    this.tEns = S.word(L2, 'ensayarse').start;
    this.tTodos = S.word(L2, 'todos').start;
    this.tLlegue = S.word(L2, 'llegue').start;
    this.tQ = S.line(L3).start;
    this.tOut = S.line(L3).end + 0.4;
    this.kv = [{ at: -1, pose: 'saluda', head: 'feliz' }, { at: this.tTodos, pose: 'celebra', head: 'feliz' }, { at: this.tQ, pose: 'senala', head: 'habla' }];
    this.ka = [{ at: -1, pose: 'explica', head: 'habla', flip: true }, { at: this.tTodos, pose: 'celebra', head: 'feliz', flip: true }, { at: this.tQ, pose: 'piensa', head: 'duda', flip: true }];
    this.kc = [{ at: -1, head: 'sonrisa' }, { at: this.tTodos, head: 'feliz' }, { at: this.tQ, head: 'sorpresa' }];
  }

  draw(c: CanvasRenderingContext2D, t: number, _f: Frame): PostOverrides {
    c.fillStyle = C.azul; c.fillRect(0, 0, 1920, 1080);
    decor(c, t, true, 1001);
    const out = outk(t, this.tOut, 0.45);

    if (out > 0) {
      c.save(); c.globalAlpha *= out;
      // ---- "Porque el futuro de una organización no debería solo leerse."
      const w = kinetic(c, t, this.l1, 960, 140, { w: 700, size: 48, col: C.blanco, align: 'center' });
      const lw = measureText(c, 'leerse.', 700, 48);
      scratchOut(c, 960 + w / 2 - lw, 112, lw - 10, 40, ease.inOutCubic(clamp((t - this.tEns) / 0.3)), C.amarillo, 7);

      // ---- "Debería ensayarse": título + telón
      const ek = ease.outBack(clamp((t - this.tEns + 0.1) / 0.45), 1.5);
      at(c, 960, 280 + float(t, 1, 4, 1.1), { s: ek, r: -0.02 }, () => {
        tornPaper(c, 620, 120, C.amarillo, 101, { tear: 9 });
        text(c, 'Debería ensayarse', 0, 26, { w: 800, size: 68, col: C.azul, align: 'center' });
      });
      if (ek >= 1) tape(c, 960 + 270, 230, 110, 0.5, undefined, 102);
      const sk = inn(t, this.tEns - 0.2, 0.4);
      if (sk > 0) {
        c.save(); c.globalAlpha *= sk;
        // fondo del escenario y piso
        c.fillStyle = '#3F3FC4'; rrect(c, SX - SW / 2, SY - SH / 2, SW, SH, 18); c.fill();
        c.fillStyle = C.morado; c.fillRect(SX - SW / 2 - 30, SY + SH / 2 - 26, SW + 60, 40);
        // luz
        const lk = inn(t, this.tEns + 0.3, 0.6);
        const g = c.createRadialGradient(SX, SY + 120, 10, SX, SY + 120, 420);
        g.addColorStop(0, `rgba(228,235,96,${0.35 * lk})`); g.addColorStop(1, 'rgba(228,235,96,0)');
        c.fillStyle = g; c.fillRect(SX - SW / 2, SY - SH / 2, SW, SH);
        // personas (pies sobre el piso)
        c.save(); c.beginPath(); c.rect(SX - SW / 2, SY - SH / 2, SW, SH); c.clip();
        const pk = (d: number) => pop(t, this.tEns + 0.25 + d, 0.45);
        at(c, SX + 40, SY + SH / 2 - 20, { s: pk(0.12) }, () => this.camila.draw(c, 0, 0, 300, t, this.kc, { seed: 9 }));
        at(c, SX - 270, SY + SH / 2 - 20, { s: pk(0) }, () => this.vale.draw(c, 0, 0, 340, t, this.kv, { seed: 8 }));
        at(c, SX + 300, SY + SH / 2 - 20, { s: pk(0.24) }, () => this.andres.draw(c, 0, 0, 340, t, this.ka, { seed: 10 }));
        c.restore();
        // el telón que se abre
        const ck = ease.inOutCubic(clamp((t - this.tEns) / 0.9));
        for (const side of [-1, 1]) {
          const cw = (SW / 2 + 20) * (1 - 0.82 * ck);
          const x0 = side < 0 ? SX - SW / 2 - 20 : SX + SW / 2 + 20 - cw;
          c.fillStyle = C.naranja; c.fillRect(x0, SY - SH / 2 - 20, cw, SH + 20);
          c.strokeStyle = hexA('#000000', 0.12); c.lineWidth = 4;
          for (let i = 1; i < 6; i++) { const x = x0 + (cw * i) / 6; c.beginPath(); c.moveTo(x, SY - SH / 2 - 20); c.lineTo(x, SY + SH / 2); c.stroke(); }
        }
        c.fillStyle = C.naranja; rrect(c, SX - SW / 2 - 40, SY - SH / 2 - 50, SW + 80, 50, 14); c.fill();
        c.restore();
        const tk = inn(t, this.tTodos, 0.35);
        if (tk > 0) text(c, 'entre todos, antes de que llegue', SX, SY - SH / 2 - 8, { w: 700, size: 30, col: hexA(C.blanco, tk), align: 'center' });
        burst(c, SX, SY, t, this.tLlegue, C.amarillo, 520, 18);
      }

      // ---- la pregunta
      const qk = ease.outBack(clamp((t - this.tQ + 0.1) / 0.45), 1.4);
      if (qk > 0) {
        at(c, 1060, 905, { s: qk, r: -0.012 }, () => tornPaper(c, 1060, 110, C.blanco, 103, { tear: 9 }));
        kinetic(c, t, this.q, 1060, 925, { w: 800, size: 52, col: C.azul, align: 'center' });
      }
      doodle(c, 'star', 1780, 300, 30, C.amarillo, inn(t, this.tEns + 0.5, 0.5));
      doodle(c, 'spark', 150, 560, 26, C.blanco, inn(t, this.tTodos, 0.5));
      c.restore();
    }

    // ---- logos y firma
    const lk = inn(t, this.tOut + 0.35, 0.5);
    if (lk > 0) {
      text(c, 'Futuros Vivos', 960, 400 + (1 - lk) * 20, { w: 800, size: 96, col: hexA(C.blanco, lk), align: 'center' });
      text(c, 'El futuro no se lee, se ensaya.', 960, 470 + (1 - lk) * 20, { w: 600, size: 36, col: hexA(C.amarillo, lk), align: 'center', italic: true });
      drawLogos(c, this.logos, 960, 640, lk);
      text(c, 'Laura Betancur · Daniela Rojas · Juan Uribe · Mariana Lizcano  ·  Tutor: Daniel Gómez', 960, 800, { w: 500, size: 24, col: hexA(C.blanco, 0.8 * lk), align: 'center' });
    }
    return {};
  }
}
