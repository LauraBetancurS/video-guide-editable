// ─────────────────────────────────────────────────────────────────────────────
// CONFIGURACIÓN DEL VIDEO — lo único que cambias para un video nuevo (además de
// guion/voz.txt, el audio y las escenas en src/scenes/).
// ─────────────────────────────────────────────────────────────────────────────

// 👉 AQUÍ SE REEMPLAZA ESTE CONTENIDO → los números del aprendizaje y del insight, y el título.
/**
 * CARÁTULA de inicio y de cierre (salen solas en todos los videos).
 * Solo cambia los números: quedan como "Aprendizaje 3" e "Insight 2".
 * Para un video que no es de un insight (por ejemplo, el video del proyecto), usa `tiras`:
 * reemplaza las dos tiras de papel ("Aprendizaje X" e "Insight Z") por los textos que pongas.
 */
export const CARATULA: { aprendizaje: string; insight: string; titulo: string; cliente: string; tiras?: [string, string] } = {
  aprendizaje: '',
  insight: '',
  tiras: ['Futuros Vivos', 'Proyecto de Grado I'],
  /** Título del video (debajo de los números). */
  titulo: 'El futuro no se lee, se ensaya',
  /** Línea pequeña de arriba: cliente y trimestre, o el proyecto. */
  cliente: 'Caso ACH · Universidad Icesi · 2026-2',
};

// 👉 AQUÍ SE REEMPLAZA ESTE CONTENIDO → cliente, trimestre, tendencia/aprendizaje e insight.
/** Footer de identificación (pastilla abajo a la izquierda en todas las escenas). [] para ocultarlo. */
export const FOOTER: string[] = ['Futuros Vivos', 'InnLab · Icesi', 'Caso ACH · 2026-2'];

/** Estilo: 'scrapbook' (papel, cinta, marcador) o 'limpio' (flat, colores exactos de la marca). */
export const STYLE: 'scrapbook' | 'limpio' = 'scrapbook';

// 👉 AQUÍ SE REEMPLAZA ESTE CONTENIDO → agrega el logo del cliente (en app/public/logos/).
/** Logos del cierre (archivos en app/public/logos/, blancos para fondo azul). Agrega aquí el del cliente. */
export const LOGOS: { file: string; height: number }[] = [
  { file: 'logos/innlab_logo.svg', height: 62 },
  { file: 'logos/icesi_logo.svg', height: 115 },
];

// 👉 AQUÍ SE REEMPLAZA ESTE CONTENIDO → tus escenas y la primera frase de cada una (las d1…d7 son del demo y quedan como ejemplo).
/**
 * Escenas en orden. `file` = archivo en src/scenes/ (sin .ts).
 * `from` = un pedazo de la primera frase de la escena tal como está en guion/voz.txt:
 * el corte se hace justo antes de que la voz la diga (la primera escena no lo necesita).
 */
export const SCENES: { file: string; from?: string }[] = [
  { file: 'f01_gancho' },
  { file: 'f02_ach', from: 'Eso pasa en ACH' },
  { file: 'f03_brecha', from: 'Y un futuro que solo leen' },
  { file: 'f04_futuros', from: 'Para cerrarla nace' },
  { file: 'f05_stage', from: 'La primera: experiencias' },
  { file: 'f06_escenario', from: 'Lo aplicamos al Escenario' },
  { file: 'f07_media', from: 'La segunda: Future' },
  { file: 'f08_resultados', from: 'El resultado de este semestre' },
  { file: 'f09_validacion', from: 'Lo decimos claro' },
  { file: 'f10_cierre', from: 'Porque el futuro de una' },
];
