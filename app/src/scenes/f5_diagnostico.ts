// 👉 AQUÍ SE REEMPLAZA ESTE CONTENIDO
// ESCENA 5 — Somos FactorUno y el diagnóstico (fondo hueso)
// Voz: "Somos FactorUno. Encontramos ese cobro y lo eliminamos. Usted sube sus últimas cinco facturas y en
// minutos sabe cuánto paga y cuánto ahorraría."
// El logo aparece grande y sube a la esquina. "Encontramos ese cobro y lo eliminamos." (segunda parte en gris).
// En "Usted" entra la web: suben las 5 facturas, "Ejecutando diagnóstico…" con el anillo de carga y el
// resultado "Sí necesita corrección" con cuánto paga y cuánto ahorraría.
import type { Frame, PostOverrides } from '../engine/scene';
import { FACTORUNO } from '../video.config';
import { F, FuPlate, blurText, button, clamp, drift, ein, eout, fe, ft, ico, iconBox, lerp, loader, logoFU, rgba, rise, tag, words, type BW } from './_fu';

export default class F5 extends FuPlate {
  enc: BW[] = []; elim: BW[] = [];
  tSomos = 0; tFU = 0; tEnc = 0; tUsted = 0; tSube = 0; tCinco = 0; tFact = 0; tMin = 0; tCuanto = 0; tPaga = 0; tCuanto2 = 0; tAhorr = 0;

  override setup() {
    const S = this.S, L1 = 'Somos FactorUno', L2 = 'Encontramos ese cobro', L3 = 'Usted sube';
    this.tSomos = S.line(L1).start;
    this.tFU = S.word(L1, 'FactorUno').start;
    this.tEnc = S.line(L2).start;
    this.enc = words(S, L2, 'Encontramos', 'cobro', F.carbon);
    this.elim = words(S, L2, 'y', 'eliminamos.', F.grisResalte);
    this.tUsted = S.line(L3).start;
    this.tSube = S.word(L3, 'sube').start;
    this.tCinco = S.word(L3, 'cinco').start;
    this.tFact = S.word(L3, 'facturas').start;
    this.tMin = S.word(L3, 'minutos').start;
    this.tCuanto = S.word(L3, 'cuánto').start;
    this.tPaga = S.word(L3, 'paga').start;
    this.tCuanto2 = S.word(L3, 'cuánto', 1).start;
    this.tAhorr = S.word(L3, 'ahorraría').start;
  }

  draw(c: CanvasRenderingContext2D, t: number, _f: Frame): PostOverrides {
    c.fillStyle = F.hueso; c.fillRect(0, 0, 1920, 1080);

    // ---- logo: grande en "FactorUno" y luego sube a la esquina
    const mv = fe((t - this.tEnc + 0.3) / 0.9);
    const lh = lerp(130, 56, mv), lx = 96, ly = lerp(420, 96, mv);
    rise(c, t, this.tFU - 0.25, () => logoFU(c, lx, ly + drift(t, 0, 2) * (1 - mv), lh, { dark: true }));
    rise(c, t, this.tSomos - 0.1, () => tag(c, 'Somos', 96, 380, { col: F.grisTexto }), { a: 1 - mv });

    // ---- titular
    blurText(c, t, this.enc, 96, 340 + drift(t, 1, 2), { size: 70, maxW: 740 });
    blurText(c, t, this.elim, 96, 420 + drift(t, 1, 2), { size: 70, maxW: 740 });

    // ---- pasos del diagnóstico, en la columna izquierda
    const steps: [string, string, number][] = [['01', 'Suba sus 5 facturas', this.tSube], ['02', 'Diagnóstico en minutos', this.tMin], ['03', 'Cuánto paga y cuánto ahorraría', this.tCuanto]];
    steps.forEach(([n, s, at], i) => rise(c, t, at - 0.1, () => {
      const y = 700 + i * 92;
      c.fillStyle = F.gris2; c.fillRect(96, y - 52, 680, 1.5);
      tag(c, n, 96, y, { col: F.grisTexto, brackets: false });
      ft(c, s, 170, y + 2, { w: 500, size: 34, col: F.carbon, ls: -0.02 });
    }, { dy: 24 }));

    // ---- la web (navegador) entra en "Usted"
    const bk = ein(t, this.tUsted - 0.2, 0.9);
    if (bk <= 0) return {};
    const bx = 860, by = 150, bw = 964, bh = 790;
    c.save();
    c.translate(0, 60 * (1 - bk)); c.globalAlpha = clamp(bk * 1.2);
    if (bk < 1) c.filter = `blur(${(6 * (1 - bk)).toFixed(2)}px)`;
    c.fillStyle = '#FFFFFF'; c.fillRect(bx, by, bw, bh);
    c.strokeStyle = F.gris2; c.lineWidth = 2; c.strokeRect(bx, by, bw, bh);
    c.fillStyle = F.gris1; c.fillRect(bx, by, bw, 60);
    for (let i = 0; i < 3; i++) { c.fillStyle = F.gris2; c.fillRect(bx + 24 + i * 26, by + 24, 14, 14); }
    c.fillStyle = F.hueso; c.fillRect(bx + 130, by + 14, 520, 32);
    ft(c, `${FACTORUNO.web}/diagnostico`, bx + 148, by + 38, { w: 400, size: 20, col: F.grisTexto });
    logoFU(c, bx + 40, by + 96, 30, { dark: true });
    c.fillStyle = F.gris2; c.fillRect(bx, by + 150, bw, 1.5);

    const cx = bx + 48, cw = bw - 96;
    // etapa 1: subir las 5 facturas
    const s1 = eout(t, this.tMin - 0.15, 0.35);
    if (s1 > 0) {
      c.save(); c.globalAlpha *= s1;
      tag(c, 'Paso 1 de 2', cx, by + 214, { col: F.grisTexto });
      ft(c, 'Suba sus 5 facturas', cx, by + 280, { w: 500, size: 52, col: F.carbon, ls: -0.035 });
      // zona de carga
      c.save(); c.setLineDash([10, 8]); c.strokeStyle = F.grisResalte; c.lineWidth = 2; c.strokeRect(cx, by + 320, cw, 130); c.restore();
      iconBox(c, cx + 30, by + 341, ico.upload);
      ft(c, 'Arrastre aquí sus facturas en PDF', cx + 150, by + 395, { w: 400, size: 28, col: F.grisTexto });
      // las 5 facturas, una por una
      const meses = ['mayo', 'junio', 'julio', 'agosto', 'septiembre'];
      const span = Math.max(1, this.tFact + 0.3 - this.tSube);
      meses.forEach((m, i) => {
        const k = ein(t, this.tSube + (i / 5) * span, 0.5);
        if (k <= 0) return;
        const y = by + 480 + i * 54;
        c.save(); c.globalAlpha *= k; c.translate(40 * (1 - k), 0);
        c.fillStyle = F.gris1; c.fillRect(cx, y, cw, 44);
        c.save(); c.translate(cx + 26, y + 22); ico.doc(c, 28, F.carbon, 2.4); c.restore();
        ft(c, `factura_${m}_2026.pdf`, cx + 56, y + 30, { w: 400, size: 22, col: F.carbon });
        const ok = fe((t - this.tSube - (i / 5) * span - 0.35) / 0.3);
        if (ok > 0) { c.fillStyle = F.limaSuave; c.fillRect(cx + cw - 44, y + 6, 32, 32); c.save(); c.translate(cx + cw - 28, y + 22); c.globalAlpha *= ok; ico.check(c, 24, F.carbon, 2.6); c.restore(); }
        c.restore();
      });
      // botón
      const press = t > this.tMin - 0.35 ? 0.97 : 1;
      rise(c, t, this.tFact + 0.15, () => {
        c.save(); c.translate(cx, by + bh - 40 - 76); c.scale(press, press);
        button(c, 'Ejecutar diagnóstico', 0, 0, { h: 76, size: 28, arrowDx: 6 * fe((t - this.tFact - 0.4) / 0.3) });
        c.restore();
      }, { dy: 16, d: 0.5 });
      c.restore();
    }
    // etapa 2: ejecutando diagnóstico
    const s2 = ein(t, this.tMin - 0.1, 0.4) * eout(t, this.tCuanto - 0.2, 0.3);
    if (s2 > 0) {
      c.save(); c.globalAlpha *= s2;
      const k = fe((t - this.tMin) / Math.max(0.5, this.tCuanto - this.tMin - 0.1));
      loader(c, bx + bw / 2, by + 430, 100, k, { lw: 5, size: 40, col: F.carbon, track: F.gris2 });
      ft(c, 'Ejecutando diagnóstico…', bx + bw / 2, by + 610, { w: 500, size: 40, col: F.carbon, align: 'center', ls: -0.02 });
      c.restore();
    }
    // etapa 3: el resultado
    const s3 = ein(t, this.tCuanto - 0.15, 0.5);
    if (s3 > 0) {
      c.save(); c.globalAlpha *= s3; c.translate(0, 30 * (1 - s3));
      tag(c, 'Resultado', cx, by + 214, { col: F.grisTexto });
      c.fillStyle = F.lima; c.fillRect(cx, by + 248, 22, 22);
      ft(c, 'Sí necesita corrección', cx + 40, by + 274, { w: 500, size: 52, col: F.carbon, ls: -0.035 });
      const cell = (x: number, lab: string, val: string, at: number, bar: boolean) => {
        const k = ein(t, at - 0.1, 0.6);
        if (k <= 0) return;
        c.save(); c.globalAlpha *= k;
        c.fillStyle = F.gris1; c.fillRect(x, by + 330, cw / 2 - 12, 300);
        tag(c, lab, x + 32, by + 390, { col: F.grisTexto, size: 20 });
        ft(c, val, x + 32, by + 520, { w: 400, size: 96, col: F.carbon, ls: -0.05 });
        if (bar) { c.fillStyle = F.lima; c.fillRect(x + 32, by + 570, (cw / 2 - 76) * fe((t - at) / 0.8), 14); }
        c.restore();
      };
      cell(cx, 'Usted paga / mes', '$8,25 M', this.tPaga, false);
      cell(cx + cw / 2 + 12, 'Ahorraría / mes', '$8,25 M', this.tAhorr, true);
      ft(c, 'Ejemplo: 200.000 kWh/mes, FP 0,80, Cali.', cx, by + 690, { w: 400, size: 22, col: F.grisTexto });
      c.restore();
    }
    c.restore();
    void rgba; void this.tCinco; void this.tCuanto2;
    return {};
  }
}
