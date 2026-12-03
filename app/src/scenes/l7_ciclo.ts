// 👉 AQUÍ SE REEMPLAZA ESTE CONTENIDO
// ESCENA 7 — El ciclo (fondo negro)
// Voz: "Y así, el ciclo vuelve a comenzar."
// Diagrama circular: sol → estación → batería → hogar → (de vuelta a la) estación. Un arco lima recorre el
// círculo y el sol vuelve a salir. "Un ciclo de energía compartida."
import type { Frame, PostOverrides } from '../engine/scene';
import { F, FuPlate, blurText, clamp, drift, ein, fe, iconBox, rgba, rings, tag } from './_fu';
import { aparato, piloto } from './_lumbre';

export default class L7 extends FuPlate {
  tY = 0; tCiclo = 0; tVuelve = 0; tComenzar = 0;
  override setup() {
    const S = this.S, L = 'el ciclo vuelve a comenzar';
    this.tY = S.line(L).start;
    this.tCiclo = S.word(L, 'ciclo').start;
    this.tVuelve = S.word(L, 'vuelve').start;
    this.tComenzar = S.word(L, 'comenzar').start;
  }
  draw(c: CanvasRenderingContext2D, t: number, _f: Frame): PostOverrides {
    c.fillStyle = F.negro; c.fillRect(0, 0, 1920, 1080);
    const cx = 960, cy = 600, R = 300;
    rings(c, cx, cy, t, { alpha: 0.4, R: [R - 80, R + 120, R + 240] });
    // el círculo se recorre una vez (y el pulso sigue girando)
    const k = fe((t - this.tY) / Math.max(1.2, this.tComenzar + 0.4 - this.tY));
    c.save(); c.strokeStyle = rgba(F.hueso, 0.14); c.lineWidth = 3; c.beginPath(); c.arc(cx, cy, R, 0, Math.PI * 2); c.stroke();
    c.strokeStyle = F.lima; c.lineWidth = 6; c.lineCap = 'round';
    c.beginPath(); c.arc(cx, cy, R, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * k); c.stroke();
    const pa = -Math.PI / 2 + Math.PI * 2 * ((k + Math.max(0, t - this.tComenzar - 0.4) * 0.35) % 1);
    c.fillStyle = F.lima; c.fillRect(cx + Math.cos(pa) * R - 9, cy + Math.sin(pa) * R - 9, 18, 18);
    c.restore();
    // nodos: sol (arriba), estación (derecha), batería (abajo), hogar (izquierda)
    const nodes: [number, string, (c: CanvasRenderingContext2D, s: number, col: string) => void][] = [
      [-Math.PI / 2, 'Sol', aparato.solIco],
      [0, 'Estación', aparato.estacionIco],
      [Math.PI / 2, 'Batería', aparato.bateriaIco],
      [Math.PI, 'Hogar', aparato.casa],
    ];
    nodes.forEach(([a, lab, ico], i) => {
      const nk = ein(t, this.tY + i * 0.25 - 0.1, 0.5);
      if (nk <= 0) return;
      const x = cx + Math.cos(a) * R, y = cy + Math.sin(a) * R;
      c.save(); c.globalAlpha = nk;
      // el sol vuelve a salir: su cuadrito se vuelve naranja al final
      if (i === 0 && t > this.tComenzar) { c.fillStyle = rgba(F.naranja, clamp((t - this.tComenzar) / 0.4)); c.fillRect(x - 54, y - 54, 108, 108); }
      iconBox(c, x - 44, y - 44 + drift(t, i, 2), ico, { size: 88 });
      const lx = a === 0 ? x + 70 : a === Math.PI ? x - 70 : x, ly = a === -Math.PI / 2 ? y - 70 : a === Math.PI / 2 ? y + 86 : y + 8;
      tag(c, lab, lx, ly, { size: 20, col: F.hueso, align: a === 0 ? 'left' : a === Math.PI ? 'right' : 'center' });
      c.restore();
    });
    blurText(c, t, [{ s: 'Un', at: this.tCiclo - 0.1 }, { s: 'ciclo', at: this.tCiclo }, { s: 'de', at: this.tVuelve, col: F.lima }, { s: 'energía', at: this.tVuelve + 0.1, col: F.lima }, { s: 'compartida.', at: this.tComenzar, col: F.lima }], 960, 180, { size: 72, align: 'center', col: F.hueso });
    piloto(c, true);
    return {};
  }
}
