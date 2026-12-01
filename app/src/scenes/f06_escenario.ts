// 👉 AQUÍ SE REEMPLAZA ESTE CONTENIDO
// ESCENA 6 — STAGE aplicado a un futuro posible (fondo azul)
// Voz: "Lo aplicamos a uno de los futuros posibles del informe: una crisis de confianza en los pagos digitales, en 2028. Carlos ve su pago
// congelado, sin explicación. Seis personajes, como el banco, el regulador o una cooperativa, chocan entre sí.
// Y cualquiera puede detener la escena y proponer otra salida. Aquí nadie actúa su cargo: todos asumen un rol nuevo."
// Parte 1: tira "Un futuro posible · 2028" y "crisis de confianza". Andrés es Carlos: mira su celular, el pago se
// congela (hielo) y queda "sin explicación". Parte 2: seis tarjetas de personajes en círculo que chocan; cae la
// señal de ALTO, la escena se congela y una flecha marca "otra salida". Parte 3: el gafete del cargo se tacha
// y aparece la máscara: "un rol nuevo".
import type { Frame, PostOverrides } from '../engine/scene';
import { C, Plate, Puppet, type PupKey, at, burst, clamp, decor, doodle, doodleArrow, ease, float, hexA, icon, inn, kinetic, labelPill, outk, pop, pt, rrect, scratchOut, spoken, stampShake, tape, text, tornPaper, type KWordT } from './_kit';
import { badge, bank, coin, mask, snow, stopSign } from './_fv';

const ROLES: { name: string; q?: string; col: string; ic: (c: CanvasRenderingContext2D, s: number, col: string) => void }[] = [
  { name: 'Carlos', col: C.naranja, ic: (c, s, col) => icon.person(c, s, col) },
  { name: 'Operador', col: C.verde, ic: (c, s, col) => icon.refresh(c, s, col) },
  { name: 'Banco', q: 'banco', col: C.azul, ic: (c, s, col) => bank(c, s, col) },
  { name: 'Antifraude', col: C.morado, ic: (c, s, col) => icon.magnifier(c, s, col) },
  { name: 'Regulador', q: 'regulador', col: C.azul, ic: (c, s, col) => icon.scale(c, s, col) },
  { name: 'Cooperativa', q: 'cooperativa', col: C.verde, ic: (c, s, col) => icon.group(c, s, col) },
];
const CX = 960, CY = 590;

export default class F06 extends Plate {
  andres = new Puppet('andres');
  keys: PupKey[] = [];
  crisis: KWordT[] = [];
  tEsc = 0; tAnio = 0; tCrisis = 0; tCarlos = 0; tPago = 0; tCong = 0; tSin = 0;
  tSeis = 0; tChocan = 0; tCualq = 0; tDetener = 0; tOtra = 0; tAqui = 0; tCargo = 0; tTodos = 0; tRol = 0;
  tRole: number[] = [];
  override async load() { await this.andres.load(); }

  override setup() {
    const S = this.S, L1 = 'Lo aplicamos a uno de', L2 = 'Carlos ve su pago', L3 = 'Seis personajes', L4 = 'Y cualquiera puede', L5 = 'Aquí nadie actúa';
    this.prevBg = C.blanco;
    this.crisis = spoken(S, L1, 'una', 'digitales,');
    this.tEsc = S.word(L1, 'futuros').start;
    this.tAnio = S.word(L1, '2028').start;
    this.tCrisis = S.word(L1, 'crisis').start;
    this.tCarlos = S.word(L2, 'Carlos').start;
    this.tPago = S.word(L2, 'pago').start;
    this.tCong = S.word(L2, 'congelado').start;
    this.tSin = S.word(L2, 'sin').start;
    this.tSeis = S.word(L3, 'Seis').start;
    this.tChocan = S.word(L3, 'chocan').start;
    this.tCualq = S.word(L4, 'cualquiera').start;
    this.tDetener = S.word(L4, 'detener').start;
    this.tOtra = S.word(L4, 'otra').start;
    this.tAqui = S.word(L5, 'Aquí').start;
    this.tCargo = S.word(L5, 'cargo').start;
    this.tTodos = S.word(L5, 'todos').start;
    this.tRol = S.word(L5, 'rol').start;
    this.tRole = ROLES.map((r, i) => (r.q ? S.word(L3, r.q).start : this.tSeis + i * 0.1));
    this.keys = [
      { at: -1, pose: 'neutral', head: 'sonrisa' },
      { at: this.tPago, pose: 'explica', head: 'habla' },
      { at: this.tCong, pose: 'encoge', head: 'sorpresa' },
      { at: this.tSin, pose: 'jarras', head: 'duda' },
    ];
  }

  draw(c: CanvasRenderingContext2D, t: number, _f: Frame): PostOverrides {
    c.fillStyle = C.azul; c.fillRect(0, 0, 1920, 1080);
    decor(c, t, true, 601);
    const [sx, sy] = stampShake(t, this.tDetener + 0.2, 10);
    c.save(); c.translate(sx, sy);

    // ================= Parte 1: el escenario y Carlos
    const p1 = outk(t, this.tSeis - 0.15, 0.35);
    if (p1 > 0) {
      c.save(); c.globalAlpha *= p1;
      // tira "Un futuro posible · 2028"
      at(c, 960, 140 + float(t, 0, 4, 1.2), { s: pop(t, this.tEsc - 0.05, 0.45), r: -0.02 }, () => {
        tornPaper(c, 820, 110, C.amarillo, 61, { tear: 8 });
        text(c, t > this.tAnio ? 'Un futuro posible  ·  2028' : 'Un futuro posible', 0, 19, { w: 800, size: 54, col: C.azul, align: 'center' });
      });
      kinetic(c, t, this.crisis, 960, 270, { w: 700, size: 50, col: C.blanco, align: 'center' });
      // Andrés es Carlos
      const ak = pop(t, this.tCrisis, 0.45);
      at(c, 560, 1000, { s: ak }, () => this.andres.draw(c, 0, 0, 600, t, this.keys, { seed: 3 }));
      const nk = pop(t, this.tCarlos - 0.05, 0.4);
      at(c, 560, 380, { s: nk }, () => labelPill(c, 'Carlos', 0, 0, { fill: C.naranja, col: C.blanco, size: 34 }));
      // el celular con el pago
      const pk = ease.outBack(clamp((t - this.tPago + 0.1) / 0.45), 1.4);
      const frz = inn(t, this.tCong, 0.5);
      at(c, 1220, 640 + float(t, 1, 5, 1.1) * (1 - frz), { s: pk, r: 0.04 }, () => {
        c.save(); c.shadowColor = 'rgba(0,0,0,0.3)'; c.shadowBlur = 26; c.shadowOffsetY = 12;
        c.fillStyle = '#2C2A7A'; rrect(c, -180, -300, 360, 600, 48); c.fill(); c.restore();
        c.fillStyle = C.blanco; rrect(c, -160, -250, 320, 520, 26); c.fill();
        text(c, 'Tu pago', 0, -180, { w: 700, size: 34, col: C.gris1, align: 'center' });
        at(c, 0, -90, { s: 1 - 0.3 * frz }, () => coin(c, 56));
        // hielo
        if (frz > 0) {
          c.fillStyle = `rgba(190,220,255,${0.55 * frz})`; rrect(c, -160, -250, 320, 520, 26); c.fill();
          for (let i = 0; i < 5; i++) at(c, -100 + (i % 3) * 100, -40 + Math.floor(i / 3) * 140, { s: frz, r: t * 0.3 + i }, () => snow(c, 60, hexA(C.azul, 0.7)));
          labelPill(c, 'Congelado', 0, 40, { fill: C.azul, col: C.blanco, size: 34, alpha: frz });
        }
        const ek = pop(t, this.tSin, 0.4);
        at(c, 0, 170, { s: ek }, () => {
          c.fillStyle = hexA(C.naranja, 0.15); rrect(c, -130, -36, 260, 72, 14); c.fill();
          text(c, 'Código: ???', 0, 12, { w: 700, size: 30, col: C.naranja, align: 'center' });
        });
      });
      const ek = pop(t, this.tSin, 0.4);
      at(c, 1560, 860 + float(t, 2, 4, 1.3), { s: ek, r: -0.05 }, () => { tornPaper(c, 380, 90, C.blanco, 62, { tear: 7 }); text(c, 'sin explicación', 0, 14, { w: 800, size: 40, col: C.naranja, align: 'center' }); });
      c.restore();
    }

    // ================= Parte 2: seis personajes, ¡ALTO!, otra salida
    const p2 = inn(t, this.tSeis + 0.15, 0.4) * outk(t, this.tAqui - 0.15, 0.35);
    if (p2 > 0) {
      c.save(); c.globalAlpha *= p2;
      text(c, 'Seis personajes', 960, 150, { w: 800, size: 64, col: C.blanco, align: 'center' });
      const frozen = t > this.tDetener;
      const clash = frozen ? 0 : inn(t, this.tChocan, 0.3);
      ROLES.forEach((r, i) => {
        const a = -Math.PI / 2 + (i * Math.PI * 2) / 6;
        const k = pop(t, this.tRole[i]! - 0.05, 0.42);
        const pull = clash * 60 * (0.5 + 0.5 * Math.sin(t * 9 + i * 2));
        const x = CX + Math.cos(a) * (520 - pull), y = CY + 40 + Math.sin(a) * (290 - pull * 0.6);
        const hi = r.q ? pop(t, this.tRole[i]!, 0.35) : 0;
        at(c, x, y + (frozen ? 0 : float(t, i, 5, 1.4)), { s: k * (1 + 0.08 * Math.sin(Math.PI * clamp(hi))), r: (i % 2 ? 1 : -1) * (0.03 + clash * 0.05 * Math.sin(t * 11 + i)) }, () => {
          tornPaper(c, 300, 120, C.blanco, 63 + i, { tear: 8 });
          c.fillStyle = r.col; c.beginPath(); c.arc(-100, 0, 40, 0, Math.PI * 2); c.fill();
          at(c, -100, 0, {}, () => r.ic(c, 46, C.blanco));
          text(c, r.name, 40, 12, { w: 800, size: r.name.length > 9 ? 30 : 36, col: C.azul, align: 'center' });
        });
      });
      // chispas del choque
      if (clash > 0) for (let i = 0; i < 3; i++) doodle(c, 'spark', CX - 120 + i * 120, CY + 40 + Math.sin(t * 7 + i) * 30, 24, C.amarillo, clash);
      // ¡ALTO!
      const st = clamp((t - this.tDetener) / 0.22);
      if (st > 0) {
        at(c, CX, CY + 40, { s: 2 - ease.inQuad(st), a: clamp(st * 2), r: -0.05 }, () => stopSign(c, 120));
        burst(c, CX, CY + 40, t, this.tDetener + 0.22, C.amarillo, 220, 14);
        if (t > this.tCualq) labelPill(c, 'cualquiera puede detener la escena', 960, 235, { fill: hexA(C.blanco, 0.16), col: C.blanco, size: 30, alpha: inn(t, this.tDetener, 0.4) });
      }
      // otra salida
      const ok = ease.inOutCubic(clamp((t - this.tOtra) / 0.45));
      doodleArrow(c, pt(CX + 140, CY + 40), pt(1300, CY - 10), pt(1530, CY + 40), ok, C.amarillo, 9);
      at(c, 1710, CY + 40 + float(t, 8, 4, 1.3), { s: pop(t, this.tOtra + 0.3, 0.4), r: 0.05 }, () => {
        tornPaper(c, 300, 90, C.amarillo, 69, { tear: 7 });
        text(c, 'otra salida', 0, 14, { w: 800, size: 42, col: C.azul, align: 'center' });
      });
      c.restore();
    }

    // ================= Parte 3: nadie actúa su cargo, todos un rol nuevo
    const p3 = inn(t, this.tAqui - 0.1, 0.4);
    if (p3 > 0) {
      c.save(); c.globalAlpha *= p3;
      kinetic(c, t, spoken(this.S, 'Aquí nadie actúa', 'Aquí', 'cargo:'), 960, 200, { w: 700, size: 56, col: C.blanco, align: 'center' });
      at(c, 620, 600 + float(t, 0, 5, 1.2), { s: pop(t, this.tAqui, 0.45), r: -0.06 }, () => badge(c, 300, 'Mi cargo'));
      scratchOut(c, 470, 470, 300, 200, ease.inOutCubic(clamp((t - this.tCargo - 0.05) / 0.35)), C.naranja, 12);
      doodleArrow(c, pt(800, 600), pt(960, 520), pt(1120, 600), ease.inOutCubic(clamp((t - this.tTodos) / 0.4)), C.amarillo, 8);
      const mk = pop(t, this.tRol - 0.2, 0.45);
      at(c, 1330, 590 + float(t, 1, 6, 1.3), { s: mk, r: 0.08 }, () => mask(c, 260, C.blanco, C.morado));
      burst(c, 1330, 590, t, this.tRol + 0.15, C.amarillo, 220, 12);
      at(c, 1330, 830, { s: pop(t, this.tRol, 0.4), r: -0.02 }, () => {
        tornPaper(c, 420, 100, C.amarillo, 70, { tear: 8 });
        text(c, 'un rol nuevo', 0, 18, { w: 800, size: 54, col: C.azul, align: 'center' });
      });
      c.restore();
    }
    c.restore();
    return {};
  }
}
