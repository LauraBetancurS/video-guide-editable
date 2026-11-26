// 👉 AQUÍ SE REEMPLAZA ESTE CONTENIDO
// ESCENA 10 — La plataforma (fondo azul)
// Voz: "Desde la plataforma, los usuarios pueden acceder a sus reportes, explorar escenarios y consultar
// oportunidades."
// Valentina saluda y señala la pantalla. En la ventana de la plataforma el menú cambia con la voz: biblioteca
// de reportes ("acceder"), matriz de escenarios ("explorar") y tarjetas de oportunidad ("consultar").
// (Para usar un screen recording real, ponlo en app/public/ y pídele a Claude que lo cambie.)
import type { Frame, PostOverrides } from '../engine/scene';
import { C, Plate, Puppet, type PupKey, at, clamp, decor, doodle, ease, float, hexA, inn, lerp, pop, rrect, text } from './_kit';
import { bars, box, browser, ln } from './_foresight';

const BX = 1180, BY = 500, BW = 1260, BH = 720;
const MENU = ['Mis reportes', 'Escenarios', 'Oportunidades'];

export default class F10 extends Plate {
  vale = new Puppet('valentina');
  keys: PupKey[] = [];
  tPla = 0; tAcc = 0; tExp = 0; tCon = 0;
  override async load() { await this.vale.load(); }

  override setup() {
    const S = this.S, L = 'Desde la plataforma';
    this.prevBg = C.blanco;
    this.tPla = S.word(L, 'plataforma').start;
    this.tAcc = S.word(L, 'acceder').start;
    this.tExp = S.word(L, 'explorar').start;
    this.tCon = S.word(L, 'consultar').start;
    this.keys = [
      { at: -1, pose: 'saluda', head: 'feliz' },
      { at: this.tAcc, pose: 'senala', head: 'sonrisa' },
      { at: this.tExp, pose: 'explica', head: 'habla' },
      { at: this.tCon, pose: 'senala', head: 'sorpresa' },
    ];
  }

  draw(c: CanvasRenderingContext2D, t: number, _f: Frame): PostOverrides {
    c.fillStyle = C.azul; c.fillRect(0, 0, 1920, 1080);
    decor(c, t, true, 101);
    const t0 = this.ctx.start;
    const tab = t < this.tExp - 0.05 ? 0 : t < this.tCon - 0.05 ? 1 : 2;
    const tabT = [this.tAcc, this.tExp, this.tCon][tab]!;

    const bk = ease.outBack(clamp((t - t0 - 0.1) / 0.5), 1.2);
    at(c, BX, BY + float(t, 1, 4, 1.1), { s: bk }, () => browser(c, BW, BH, 'innlab.co/foresight/mi-espacio', (w, h) => {
      // barra lateral
      c.fillStyle = '#F3F3FA'; c.fillRect(0, 0, 270, h);
      text(c, 'INNLAB Foresight', 28, 52, { w: 800, size: 24, col: C.azul });
      MENU.forEach((m, i) => {
        const on = i === tab;
        if (on) { c.fillStyle = C.azul; rrect(c, 16, 92 + i * 64, 238, 50, 14); c.fill(); }
        text(c, m, 36, 125 + i * 64, { w: on ? 800 : 600, size: 24, col: on ? C.blanco : C.gris1 });
      });
      // contenido
      const k = inn(t, tabT - 0.05, 0.4);
      c.save(); c.globalAlpha = k; c.translate(300, 30 + (1 - k) * 20);
      text(c, MENU[tab]!, 0, 30, { w: 800, size: 38, col: C.negro });
      if (tab === 0) {
        const cols = [C.azul, C.verde, C.morado, C.naranja, C.azul, C.verde];
        const names = ['BMI', 'Agrotech', 'Fintech', 'A medida', 'BMI Q2', 'Agrotech Q2'];
        for (let i = 0; i < 6; i++) {
          const x = (i % 3) * 300, y = 70 + Math.floor(i / 3) * 290, pk = pop(t, tabT + i * 0.08, 0.35);
          at(c, x + 130, y + 125, { s: pk }, () => {
            box(c, -130, -125, 260, 250, 16, cols[i]!, { shadow: 0.5 });
            text(c, names[i]!, -105, 85, { w: 800, size: 28, col: C.blanco });
            c.fillStyle = hexA(C.blanco, 0.7); rrect(c, -105, 100, 80, 8, 4); c.fill();
            c.strokeStyle = hexA(C.blanco, 0.25); c.lineWidth = 10; c.beginPath(); c.arc(70, -50, 60, 0, Math.PI * 2); c.stroke();
          });
        }
      } else if (tab === 1) {
        const cx = 440, cy = 330;
        ln(c, C.gris2, 5);
        c.beginPath(); c.moveTo(cx - 400, cy); c.lineTo(cx + 400, cy); c.moveTo(cx, cy - 260); c.lineTo(cx, cy + 260); c.stroke();
        const q = [C.verde, C.amarillo, C.naranja, C.morado], nm = ['Escenario A', 'Escenario B', 'Escenario C', 'Escenario D'];
        for (let i = 0; i < 4; i++) {
          const pk = pop(t, tabT + 0.1 + i * 0.12, 0.4);
          at(c, cx + (i % 2 ? 200 : -200), cy + (i < 2 ? -130 : 130), { s: pk }, () => {
            c.fillStyle = q[i]!; c.beginPath(); c.roundRect(-170, -90, 340, 180, 20); c.fill();
            text(c, nm[i]!, 0, -20, { w: 800, size: 30, col: i === 1 ? C.azul : C.blanco, align: 'center' });
            c.fillStyle = hexA(i === 1 ? C.azul : C.blanco, 0.6); rrect(c, -110, 15, 220, 12, 6); c.fill(); rrect(c, -80, 42, 160, 12, 6); c.fill();
          });
        }
      } else {
        for (let i = 0; i < 4; i++) {
          const pk = pop(t, tabT + i * 0.12, 0.38);
          const y = 70 + i * 140;
          at(c, 440, y + 60, { s: pk }, () => {
            box(c, -440, -58, 880, 116, 18, C.blanco, { shadow: 0.4, stroke: i === 0 ? C.amarillo : '#E6E6F0', lw: i === 0 ? 6 : 2 });
            c.fillStyle = C.amarillo; c.beginPath(); c.arc(-370, 0, 36, 0, Math.PI * 2); c.fill();
            doodle(c, 'star', -370, 0, 20, C.azul);
            bars(c, -310, -22, 420, 2, 34, i === 0 ? hexA(C.negro, 0.75) : C.gris2, i + 1, 14);
            c.fillStyle = [C.verde, C.azul, C.morado, C.naranja][i]!; rrect(c, 270, -20, 130, 40, 20); c.fill();
          });
        }
      }
      c.restore();
      // cursor
      const cx2 = lerp(360, [520, 700, 520][tab]!, inn(t, tabT, 0.6)), cy2 = lerp(300, [220, 260, 130][tab]!, inn(t, tabT, 0.6));
      at(c, cx2, cy2, { s: 1 }, () => {
        c.fillStyle = C.negro; c.strokeStyle = C.blanco; c.lineWidth = 3;
        c.beginPath(); c.moveTo(0, 0); c.lineTo(0, 40); c.lineTo(11, 30); c.lineTo(20, 48); c.lineTo(28, 44); c.lineTo(19, 27); c.lineTo(33, 26); c.closePath(); c.fill(); c.stroke();
      });
    }));

    // pastillas: acceder · explorar · consultar
    const steps: [number, string][] = [[this.tAcc, 'Acceder'], [this.tExp, 'Explorar'], [this.tCon, 'Consultar']];
    steps.forEach(([tw, s], i) => {
      const k = pop(t, tw - 0.05, 0.4);
      at(c, 860 + i * 320, 950, { s: k }, () => {
        const on = i === tab;
        c.fillStyle = on ? C.amarillo : C.blanco; c.beginPath(); c.roundRect(-140, -36, 280, 72, 36); c.fill();
        text(c, s, 0, 12, { w: 800, size: 34, col: C.azul, align: 'center' });
      });
    });

    // Valentina
    at(c, 290, 960, { s: pop(t, t0 + 0.2, 0.5) }, () => this.vale.draw(c, 0, 0, 640, t, this.keys, { seed: 6 }));
    void this.tPla;
    return {};
  }
}
