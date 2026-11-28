// 👉 AQUÍ SE REEMPLAZA ESTE CONTENIDO
// ESCENA 9 — Lo que falta: validar STAGE (fondo papel)
// Voz: "Lo decimos claro: STAGE aún no está validado. En el primer semestre de 2027 lo pondremos a prueba con
// personas de todos los niveles de ACH, y contaremos los resultados, sean los que sean."
// La tarjeta de STAGE recibe el sello naranja "AÚN NO VALIDADO". Una línea de tiempo avanza de 2026-2 (diseño)
// a 2027-1 (a prueba). Valentina y Andrés llegan como "todos los niveles". Al final, "contaremos los
// resultados" con un check y una equis: sean los que sean.
import type { Frame, PostOverrides } from '../engine/scene';
import { C, Plate, Puppet, type PupKey, at, burst, clamp, decor, ease, float, hexA, icon, inn, kinetic, labelPill, pop, pt, spoken, stampShake, strokeTrim, tape, text, tornPaper, type KWordT } from './_kit';
import { stamp } from './_fv';

const TY = 520; // altura de la línea de tiempo

export default class F09 extends Plate {
  vale = new Puppet('valentina');
  andres = new Puppet('andres');
  kv: PupKey[] = []; ka: PupKey[] = [];
  claro: KWordT[] = [];
  tStage = 0; tVal = 0; tPrimer = 0; tAnio = 0; tPrueba = 0; tPers = 0; tNiv = 0; tCont = 0; tRes = 0; tSean = 0;
  override async load() { await Promise.all([this.vale.load(), this.andres.load()]); }

  override setup() {
    const S = this.S, L1 = 'Lo decimos claro', L2 = 'En el primer semestre';
    this.prevBg = C.azul;
    this.claro = spoken(S, L1, 'Lo', 'claro:');
    this.tStage = S.word(L1, 'STAGE').start;
    this.tVal = S.word(L1, 'validado').start;
    this.tPrimer = S.word(L2, 'primer').start;
    this.tAnio = S.word(L2, '2027').start;
    this.tPrueba = S.word(L2, 'prueba').start;
    this.tPers = S.word(L2, 'personas').start;
    this.tNiv = S.word(L2, 'niveles').start;
    this.tCont = S.word(L2, 'contaremos').start;
    this.tRes = S.word(L2, 'resultados').start;
    this.tSean = S.word(L2, 'sean').start;
    this.kv = [{ at: -1, pose: 'saluda', head: 'feliz' }, { at: this.tNiv, pose: 'celebra', head: 'feliz' }, { at: this.tCont, pose: 'explica', head: 'habla' }];
    this.ka = [{ at: -1, pose: 'neutral', head: 'sonrisa', flip: true }, { at: this.tNiv, pose: 'paz', head: 'guino', flip: true }, { at: this.tSean, pose: 'idea', head: 'sorpresa', flip: true }];
  }

  draw(c: CanvasRenderingContext2D, t: number, _f: Frame): PostOverrides {
    decor(c, t, false, 901);
    const [sx, sy] = stampShake(t, this.tVal + 0.2, 9);
    c.save(); c.translate(sx, sy);

    kinetic(c, t, this.claro, 960, 120, { w: 700, size: 44, col: C.azul, align: 'center' });

    // ---- la tarjeta STAGE con el sello
    const ck = ease.outBack(clamp((t - this.tStage + 0.1) / 0.45), 1.5);
    at(c, 960, 260 + float(t, 0, 4, 1.1), { s: ck, r: -0.02 }, () => {
      tornPaper(c, 520, 150, C.morado, 91, { tear: 9 });
      text(c, 'STAGE', 0, 40, { w: 800, size: 110, col: C.blanco, align: 'center', ls: 6 });
    });
    if (ck >= 1) tape(c, 960 - 230, 195, 110, -0.5, undefined, 92);
    const st = clamp((t - this.tVal) / 0.22);
    if (st > 0) {
      at(c, 1420, 300, { s: 2 - ease.inQuad(st), r: 0.08, a: clamp(st * 2) * 0.95 }, () => stamp(c, 'AÚN NO VALIDADO', 470, 100, C.naranja));
      burst(c, 1420, 300, t, this.tVal + 0.22, C.naranja, 260, 12);
    }

    // ---- la línea de tiempo 2026-2 → 2027-1
    const lk = ease.inOutCubic(clamp((t - this.tPrimer + 0.2) / 0.6));
    c.save(); c.strokeStyle = C.azul; c.lineWidth = 8; strokeTrim(c, [pt(520, TY), pt(1400, TY)], lk); c.restore();
    const dots: [number, string, string, string][] = [[this.tPrimer - 0.2, '2026-2', 'diseño', C.azul], [this.tAnio, '2027-1', 'a prueba', C.naranja]];
    dots.forEach(([tw, a, b, col], i) => {
      const k = pop(t, tw, 0.4);
      const x = i ? 1400 : 520;
      at(c, x, TY, { s: k }, () => {
        c.fillStyle = col; c.beginPath(); c.arc(0, 0, 26, 0, Math.PI * 2); c.fill();
        text(c, a, 0, -50, { w: 800, size: 40, col, align: 'center' });
        text(c, b, 0, 70, { w: 600, size: 30, col: C.gris1, align: 'center' });
      });
    });
    // el punto que viaja
    const mk = ease.inOutCubic(clamp((t - this.tAnio) / 0.8));
    if (t > this.tPrimer) at(c, 520 + 880 * mk, TY, {}, () => { c.fillStyle = C.amarillo; c.beginPath(); c.arc(0, 0, 16, 0, Math.PI * 2); c.fill(); });
    const pk = pop(t, this.tPrueba, 0.4);
    at(c, 1640, TY, { s: pk, r: 0.05 }, () => { tornPaper(c, 290, 90, C.amarillo, 93, { tear: 7 }); text(c, '¡a prueba!', 0, 14, { w: 800, size: 44, col: C.azul, align: 'center' }); });

    // ---- todos los niveles: Valentina y Andrés
    const gk = pop(t, this.tPers - 0.1, 0.45);
    at(c, 820, 1010, { s: gk }, () => this.vale.draw(c, 0, 0, 360, t, this.kv, { seed: 6 }));
    at(c, 1080, 1010, { s: pop(t, this.tPers + 0.05, 0.45) }, () => this.andres.draw(c, 0, 0, 360, t, this.ka, { seed: 7 }));
    const nk = inn(t, this.tNiv, 0.4);
    if (nk > 0) labelPill(c, 'todos los niveles', 560, 840, { fill: C.azul, col: C.blanco, size: 30, alpha: nk });

    // ---- contaremos los resultados, sean los que sean
    const rk = ease.outBack(clamp((t - this.tCont) / 0.45), 1.4);
    at(c, 1560, 800 + float(t, 3, 4, 1.2), { s: rk, r: -0.02 }, () => {
      tornPaper(c, 520, 200, C.blanco, 94, { tear: 8 });
      text(c, 'contaremos', 0, -40, { w: 700, size: 36, col: C.gris1, align: 'center' });
      text(c, 'los resultados', 0, 12, { w: 800, size: 50, col: C.azul, align: 'center' });
      const sk = inn(t, this.tSean, 0.3);
      text(c, 'sean los que sean', 60, 70, { w: 700, size: 30, col: hexA(C.naranja, sk), align: 'center', italic: true });
      at(c, -180, 62, { s: pop(t, this.tSean, 0.35) }, () => icon.check(c, 22, C.verde));
      at(c, -126, 62, { s: pop(t, this.tSean + 0.15, 0.35) }, () => {
        c.fillStyle = C.naranja; c.beginPath(); c.arc(0, 0, 22, 0, Math.PI * 2); c.fill();
        c.strokeStyle = C.blanco; c.lineWidth = 5; c.beginPath(); c.moveTo(-8, -8); c.lineTo(8, 8); c.moveTo(8, -8); c.lineTo(-8, 8); c.stroke();
      });
    });
    c.restore();
    return {};
  }
}
