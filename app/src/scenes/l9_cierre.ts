// 👉 AQUÍ SE REEMPLAZA ESTE CONTENIDO
// ESCENA 9 — Cierre
// Voz: "Lumbre. Energía que se comparte, oportunidades que se encienden."
// María en su casa, de noche, con la lámpara encendida por la batería; aparece el logo. En "Energía" el fondo
// corporativo lima sube y tapa la escena: el lema entra palabra por palabra. Cuando termina la voz, el
// crédito con el logo de Icesi.
import type { Frame, PostOverrides } from '../engine/scene';
import { Puppet, loadLogos, tinted, type PupKey } from './_kit';
import { F, FuPlate, blurText, drift, ein, fe, fw, ft, logoFU, rgba, rise, words, type BW } from './_fu';
import { aparato, bateria, piloto } from './_lumbre';

export default class L9 extends FuPlate {
  maria = new Puppet('valentina');
  icesi: HTMLCanvasElement | null = null;
  a: BW[] = []; b: BW[] = [];
  tLumbre = 0; tEnergia = 0; tEnd = 0;
  kM: PupKey[] = [];
  override async load() {
    await this.maria.load();
    const [im] = await loadLogos();
    if (im) this.icesi = tinted(im, F.carbon);
  }
  override setup() {
    const S = this.S, L = 'Energía que se comparte';
    this.tLumbre = S.line('Lumbre.', 1).start;
    this.tEnergia = S.line(L).start;
    this.tEnd = S.line(L).end;
    this.a = words(S, L, 'Energía', 'comparte,', F.carbon, 500);
    this.b = words(S, L, 'oportunidades', 'encienden.', F.carbon, 400);
    this.kM = [{ at: 0, pose: 'explica', head: 'feliz' }];
  }
  draw(c: CanvasRenderingContext2D, t: number, _f: Frame): PostOverrides {
    // ---- María en casa, de noche, con luz propia
    c.fillStyle = '#121212'; c.fillRect(0, 0, 1920, 1080);
    const g = c.createRadialGradient(1100, 520, 20, 1100, 520, 700);
    g.addColorStop(0, rgba(F.lima, 0.22)); g.addColorStop(1, rgba(F.lima, 0));
    c.fillStyle = g; c.fillRect(0, 0, 1920, 1080);
    c.fillStyle = '#1E1E1E'; c.fillRect(0, 900, 1920, 180);
    c.fillStyle = '#2A2A2A'; c.fillRect(900, 760, 600, 12);
    bateria(c, 1000, 690, 0.6, 0.8, { glow: 0.5 });
    c.save(); c.translate(1260, 640); aparato.lampara(c, 150, F.hueso, 1); c.restore();
    this.maria.draw(c, 700, 1000, 520, t, this.kM, { seed: 3 });

    // ---- el fondo corporativo lima sube
    const w = fe((t - this.tEnergia + 0.15) / 0.7);
    if (w > 0) { c.fillStyle = F.lima; c.fillRect(0, 1080 * (1 - w), 1920, 1080 * w); }
    const dark = w > 0.5;

    // logo: blanco sobre la escena nocturna, oscuro sobre el lima
    rise(c, t, this.tLumbre - 0.2, () => logoFU(c, 960, lerpY(w), 92, { align: 'center', dark }), { dy: 24 });

    // lema
    blurText(c, t, this.a, 960, 560 + drift(t, 0, 2), { size: 84, align: 'center' });
    blurText(c, t, this.b, 960, 660 + drift(t, 0, 2), { size: 84, align: 'center' });

    // crédito
    rise(c, t, this.tEnd + 0.3, () => {
      const txt = 'Tanque de Pensamiento en Energía · Universidad Icesi';
      const tw = fw(c, txt, 400, 24), lh = 52, lw = this.icesi ? (this.icesi.width / this.icesi.height) * lh : 0, gap = this.icesi ? 28 : 0;
      const x = 960 - (tw + gap + lw) / 2;
      ft(c, txt, x, 940, { w: 400, size: 24, col: F.carbon });
      if (this.icesi) c.drawImage(this.icesi, x + tw + gap, 940 - lh + 12, lw, lh);
    }, { dy: 12 });
    piloto(c, !dark);
    void ein;
    return {};
  }
}

/** El logo sube un poco cuando entra el fondo lima, para dejar sitio al lema. */
function lerpY(w: number) { return 330 - 60 * w; }
