// 👉 AQUÍ SE REEMPLAZA ESTE CONTENIDO
// ESCENA 3 — Generación solar (fondo blanco cálido)
// Voz: "Nuestras estaciones comunitarias capturan y almacenan energía solar para recargar baterías portátiles."
// La estación Lumbre con sus 4 paneles. Flujos de energía: sol → paneles (cian) → almacenamiento de la
// estación (módulos con borde cian) → bahía de baterías portátiles (lima con naranja), que se ve al abrir la
// compuerta. A la izquierda: "Capturamos. Almacenamos. Compartimos."
import type { Frame, PostOverrides } from '../engine/scene';
import { F, FuPlate, blurText, drift, ein, fe, rise, secLabel, tag } from './_fu';
import { estacion, flujo, piloto, sol } from './_lumbre';

export default class L3 extends FuPlate {
  tNuestras = 0; tCapt = 0; tAlm = 0; tSolar = 0; tRecar = 0; tBat = 0;
  override setup() {
    const S = this.S, L = 'Nuestras estaciones';
    this.tNuestras = S.line(L).start;
    this.tCapt = S.word(L, 'capturan').start;
    this.tAlm = S.word(L, 'almacenan').start;
    this.tSolar = S.word(L, 'solar').start;
    this.tRecar = S.word(L, 'recargar').start;
    this.tBat = S.word(L, 'baterías').start;
  }
  draw(c: CanvasRenderingContext2D, t: number, _f: Frame): PostOverrides {
    c.fillStyle = F.hueso; c.fillRect(0, 0, 1920, 1080);
    c.fillStyle = '#EFEAE0'; c.fillRect(0, 960, 1920, 120); // suelo
    const sx = 980, sy = 170;
    sol(c, sx, sy + drift(t, 0, 3), 46, t);

    const X = 1350, Y = 960, s = 1.0;
    const store = 0.25 + 0.65 * fe((t - this.tAlm) / 2.5);
    estacion(c, X, Y, s, t, { door: fe((t - this.tBat + 0.2) / 0.7), store, panelGlow: ein(t, this.tCapt, 0.6) });
    // flujos: sol → paneles, paneles → almacenamiento, almacenamiento → portátiles
    flujo(c, [[sx + 40, sy + 30], [1180, 320]], t, fe((t - this.tCapt + 0.1) / 0.6), F.cian);
    flujo(c, [[1130, 330], [1130, 500], [1222, 500], [1222, 560]], t, fe((t - this.tAlm) / 0.7), F.lima, { speed: 180 });
    flujo(c, [[1238, 700], [1300, 700]], t, fe((t - this.tRecar) / 0.5), F.lima, { speed: 160 });

    rise(c, t, this.tAlm + 0.2, () => tag(c, 'Almacenamiento', 1130, 1030, { col: F.grisTexto, size: 20, align: 'center' }), { dy: 12 });
    rise(c, t, this.tBat + 0.2, () => tag(c, 'Baterías portátiles', 1440, 1030, { col: F.carbon, size: 20, align: 'center' }), { dy: 12 });

    // ---- texto
    secLabel(c, 'Estación comunitaria', 96, 300, { alpha: ein(t, this.tNuestras - 0.1, 0.6) });
    blurText(c, t, [{ s: 'Capturamos.', at: this.tCapt }], 96, 470 + drift(t, 1, 2), { size: 104, ls: -0.045 });
    blurText(c, t, [{ s: 'Almacenamos.', at: this.tAlm }], 96, 590 + drift(t, 1, 2), { size: 104, ls: -0.045 });
    blurText(c, t, [{ s: 'Compartimos.', at: this.tRecar, col: F.naranja }], 96, 710 + drift(t, 1, 2), { size: 104, ls: -0.045 });
    piloto(c, false);
    void this.tSolar;
    return {};
  }
}
