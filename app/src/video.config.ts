// ─────────────────────────────────────────────────────────────────────────────
// CONFIGURACIÓN DEL VIDEO — lo único que cambias para un video nuevo (además de
// guion/voz.txt, el audio y las escenas en src/scenes/).
// ─────────────────────────────────────────────────────────────────────────────

// 👉 AQUÍ SE REEMPLAZA ESTE CONTENIDO → los números del aprendizaje y del insight, y el título.
/**
 * CARÁTULA de inicio y de cierre (salen solas en todos los videos).
 * Para un insight: cambia solo los números ("Aprendizaje 3" e "Insight 2").
 * Para otro tipo de video (p. ej. la presentación de un proyecto): llena `tiras` con los dos textos
 * de las tiras de papel y `encabezado` con la línea pequeña de arriba.
 */
export const CARATULA: { aprendizaje: string; insight: string; titulo: string; cliente: string; tiras?: [string, string]; encabezado?: string } = {
  aprendizaje: '',
  insight: '',
  tiras: ['INNLAB', 'Foresight'],
  encabezado: 'PROYECTO DE GRADO  ·  PDG 2026-2',
  /** Título del video (debajo de las tiras). */
  titulo: 'Del exceso de información a la inteligencia estratégica',
  /** Línea pequeña de arriba: cliente y trimestre, o el proyecto. */
  cliente: 'INNLAB Centro de Innovación · Universidad Icesi',
};

// 👉 AQUÍ SE REEMPLAZA ESTE CONTENIDO → cliente, trimestre, tendencia/aprendizaje e insight.
/** Footer de identificación (pastilla abajo a la izquierda en todas las escenas). [] para ocultarlo. */
export const FOOTER: string[] = ['INNLAB Foresight', 'PDG 2026-2', 'Universidad Icesi'];

/** Estilo: 'scrapbook' (papel, cinta, marcador) o 'limpio' (flat, colores exactos de la marca). */
export const STYLE: 'scrapbook' | 'limpio' = 'limpio';

// 👉 AQUÍ SE REEMPLAZA ESTE CONTENIDO → agrega el logo del cliente (en app/public/logos/).
/** Logos del cierre (archivos en app/public/logos/, blancos para fondo azul). Agrega aquí el del cliente. */
export const LOGOS: { file: string; height: number }[] = [
  { file: 'logos/innlab_logo.svg', height: 62 },
  { file: 'logos/icesi_logo.svg', height: 115 },
];

// 👉 AQUÍ SE REEMPLAZA ESTE CONTENIDO → tus escenas y la primera frase de cada una.
/**
 * Escenas en orden. `file` = archivo en src/scenes/ (sin .ts).
 * `from` = un pedazo de la primera frase de la escena tal como está en guion/voz.txt:
 * el corte se hace justo antes de que la voz la diga (la primera escena no lo necesita).
 * (Las escenas a1…a8 del video Aprendizaje 5 · Insight 2 y d1…d7 del demo siguen en src/scenes/ como ejemplo.)
 */
export const SCENES: { file: string; from?: string }[] = [
  { file: 'f01_gancho' },
  { file: 'f02_problema', from: 'Cada día surgen' },
  { file: 'f03_anticipar', from: '¿Qué pasaría si' },
  { file: 'f04_solucion', from: 'Así nace INNLAB' },
  { file: 'f05_proceso', from: 'Nuestro proceso comienza' },
  { file: 'f06_patrones', from: 'A partir de ellas' },
  { file: 'f07_tiempo', from: 'Esta metodología nos permite' },
  { file: 'f08_ecosistema', from: 'Pero nuestra solución' },
  { file: 'f09_modalidades', from: 'Ofrecemos dos modalidades' },
  { file: 'f10_plataforma', from: 'Desde la plataforma' },
  { file: 'f11_resultados', from: 'Durante el proyecto' },
  { file: 'f12_mejoras', from: 'También optimizamos' },
  { file: 'f13_impacto', from: 'una metodología académica evoluciona' },
  { file: 'f14_cierre', from: 'Porque el futuro' },
];
