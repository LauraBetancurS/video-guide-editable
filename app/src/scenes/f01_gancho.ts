// 👉 AQUÍ SE REEMPLAZA ESTE CONTENIDO
// ESCENA 1 — Gancho (papel → limpio)
// Voz: "Las empresas no necesitan más información. Necesitan saber qué hacer con ella."
// La pantalla se satura de titulares, documentos y notificaciones mientras se escribe la primera frase.
// En "Necesitan" hay un corte seco a una composición mínima: "Necesitan saber qué hacer con ella."
import type { Frame, PostOverrides } from '../engine/scene';
import { C, Plate, at, clamp, ease, float, hexA, inn, kinetic, pop, rrect, spoken, strokeTrim, pt, text, type KWordT } from './_kit';
import { box, doc, rng, type DocKind } from './_foresight';

const HEAD = [
  'Nueva regulación de IA', 'Paper: agricultura de precisión', 'Patente: baterías de sodio', 'Tendencia: pagos invisibles',
  'Informe: futuro del trabajo', 'Estudio: consumo en Latam', 'Norma fintech en consulta', 'Nuevo modelo de negocio',
  'Reporte: cadenas de suministro', 'Alerta: cambio climático', 'Encuesta: talento digital', 'Paper: biotecnología',
  'Startup levanta ronda', 'Regulación de datos', 'Tendencia: economía circular', 'Patente: sensores agrícolas',
];

interface Item { x: number; y: number; r: number; at: number; kind: 'head' | 'doc' | 'notif'; i: number; dk: DocKind }

export default class F01 extends Plate {
  l1: KWordT[] = []; l2: KWordT[] = []; tCut = 0; tHacer = 0; tElla = 0; items: Item[] = [];

  override setup() {
    const S = this.S;
    this.prevBg = C.azul;
    this.l1 = spoken(S, 'Las empresas no necesitan');
    this.l2 = spoken(S, 'Necesitan saber qué hacer');
    this.tCut = S.line('Necesitan saber qué hacer').start - 0.08;
    this.tHacer = S.word('Necesitan saber', 'hacer').start;
    this.tElla = S.word('Necesitan saber', 'ella').end;
    // los elementos llegan cada vez más rápido hasta el corte
    const r = rng(7), t0 = this.ctx.start + 0.25, span = this.tCut - t0 - 0.2, n = 46;
    const kinds: DocKind[] = ['paper', 'patente', 'noticia', 'reporte'];
    for (let i = 0; i < n; i++) {
      const u = Math.pow(i / n, 0.7);
      const k = r();
      this.items.push({
        x: 80 + r() * 1760, y: 70 + r() * 900, r: (r() - 0.5) * 0.35, at: t0 + u * span,
        kind: k < 0.45 ? 'head' : k < 0.75 ? 'doc' : 'notif', i, dk: kinds[i % 4]!,
      });
    }
  }

  draw(c: CanvasRenderingContext2D, t: number, _f: Frame): PostOverrides {
    if (t < this.tCut) {
      // ---- saturación
      c.fillStyle = '#F3F3FA'; c.fillRect(0, 0, 1920, 1080);
      for (const it of this.items) {
        const k = pop(t, it.at, 0.35);
        if (k <= 0) continue;
        const jit = float(t, it.i, 4, 2.2);
        at(c, it.x, it.y + jit, { s: k, r: it.r }, () => {
          if (it.kind === 'doc') doc(c, 130, it.dk, it.i, [C.azul, C.morado, C.naranja, C.verde][it.i % 4]!);
          else if (it.kind === 'notif') {
            box(c, -170, -40, 340, 80, 20, C.blanco, { shadow: 0.9 });
            c.fillStyle = [C.naranja, C.azul, C.morado][it.i % 3]!; c.beginPath(); c.arc(-125, 0, 22, 0, Math.PI * 2); c.fill();
            text(c, `${(it.i * 37) % 900 + 12} nuevas alertas`, -90, 9, { w: 700, size: 24, col: C.negro });
          } else {
            const s = HEAD[it.i % HEAD.length]!;
            box(c, -230, -48, 460, 96, 14, C.blanco, { shadow: 0.9 });
            c.fillStyle = C.azul; rrect(c, -230, -48, 10, 96, [14, 0, 0, 14]); c.fill();
            text(c, 'ÚLTIMA HORA', -200, -14, { w: 800, size: 16, col: C.azul, ls: 2 });
            text(c, s, -200, 22, { w: 700, size: 26, col: C.negro });
          }
        });
      }
      // franja con la primera frase
      const bk = inn(t, this.l1[0]!.at - 0.2, 0.35);
      if (bk > 0) {
        c.save(); c.globalAlpha = bk;
        c.fillStyle = C.azul; c.fillRect(0, 470, 1920, 150);
        c.restore();
        kinetic(c, t, this.l1, 960, 570, { w: 800, size: 70, col: C.blanco, align: 'center' });
      }
      return {};
    }

    // ---- corte seco: composición mínima
    c.fillStyle = C.blanco; c.fillRect(0, 0, 1920, 1080);
    const lw = kinetic(c, t, this.l2, 960, 575, { w: 800, size: 100, col: C.azul, align: 'center' });
    // subrayado amarillo bajo "qué hacer"
    const uk = ease.inOutCubic(clamp((t - this.tHacer - 0.1) / 0.45));
    if (uk > 0) {
      const x0 = 960 - lw / 2;
      c.save(); c.strokeStyle = C.amarillo; c.lineWidth = 16;
      const a = x0 + lw * 0.47, b = x0 + lw * 0.76;
      strokeTrim(c, [pt(a, 610), pt(b, 606)], uk);
      c.restore();
    }
    // un punto azul que respira: lo único que queda de la saturación
    const dk = inn(t, this.tElla, 0.4);
    c.fillStyle = hexA(C.azul, 0.9 * dk);
    c.beginPath(); c.arc(960, 380 + float(t, 1, 6, 1.4), 14 * (1 + 0.15 * Math.sin(t * 3)), 0, Math.PI * 2); c.fill();
    return {};
  }
}
