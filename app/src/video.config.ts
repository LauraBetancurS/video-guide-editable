// ─────────────────────────────────────────────────────────────────────────────
// CONFIGURACIÓN DEL VIDEO — lo único que cambias para un video nuevo (además de
// guion/voz.txt, el audio y las escenas en src/scenes/).
// ─────────────────────────────────────────────────────────────────────────────

// 👉 AQUÍ SE REEMPLAZA ESTE CONTENIDO → la marca del video.
/**
 * MARCA: 'icesi' = videos de Foresight (carátula "Aprendizaje X · Insight Z", identidad Icesi);
 * 'factoruno' = video del emprendimiento FactorUno (carátulas y estilo de su landing, ver _fu.ts).
 * 'lumbre' = video de Lumbre: el mismo diseño de FactorUno con su paleta (lima, cian y naranja sobre negro y blanco).
 */
export const MARCA: 'icesi' | 'factoruno' | 'lumbre' = 'lumbre';

// 👉 AQUÍ SE REEMPLAZA ESTE CONTENIDO → los números del aprendizaje y del insight, y el título.
/**
 * CARÁTULA de inicio y de cierre (salen solas en todos los videos).
 * Con MARCA 'icesi' quedan como "Aprendizaje 3" e "Insight 2".
 * Con MARCA 'factoruno' se usan `titulo` y `cliente` (aprendizaje e insight no se muestran).
 */
export const CARATULA = {
  aprendizaje: '',
  insight: '',
  /** Título del video. */
  titulo: 'Así funciona Lumbre',
  /** Línea pequeña de arriba: cliente y trimestre, o el proyecto. */
  cliente: 'Tanque de Pensamiento en Energía',
};

// 👉 AQUÍ SE REEMPLAZA ESTE CONTENIDO → datos de la marca que salen en pantalla (FactorUno o Lumbre).
export const FACTORUNO = {
  /** Nombre de la marca (logo de reemplazo mientras no esté el archivo del logo). */
  nombre: 'Lumbre',
  /** Dirección de la web que sale en el cierre ('' = no se muestra). */
  web: '',
  /** Crédito pequeño del cierre. */
  credito: 'Tanque de Pensamiento en Energía · Universidad Icesi, 2026',
};

// 👉 AQUÍ SE REEMPLAZA ESTE CONTENIDO → cliente, trimestre, tendencia/aprendizaje e insight.
/** Footer de identificación (pastilla abajo a la izquierda en todas las escenas). [] para ocultarlo. */
export const FOOTER: string[] = [];

/** Estilo: 'scrapbook' (papel, cinta, marcador) o 'limpio' (flat, colores exactos de la marca). */
export const STYLE: 'scrapbook' | 'limpio' = 'limpio';

/** Segundos de fundido entre una escena y la siguiente (0 = corte seco). */
export const TRANSICION = 0.45;

// 👉 AQUÍ SE REEMPLAZA ESTE CONTENIDO → agrega el logo del cliente (en app/public/logos/).
/** Logos del cierre (archivos en app/public/logos/, blancos para fondo oscuro). */
export const LOGOS: { file: string; height: number }[] = [
  { file: 'logos/icesi_logo.svg', height: 84 },
];

// 👉 AQUÍ SE REEMPLAZA ESTE CONTENIDO → tus escenas y la primera frase de cada una (las d1…d7 son del demo y quedan como ejemplo).
/**
 * Escenas en orden. `file` = archivo en src/scenes/ (sin .ts).
 * `from` = un pedazo de la primera frase de la escena tal como está en guion/voz.txt:
 * el corte se hace justo antes de que la voz la diga (la primera escena no lo necesita).
 * `nth` = si ese pedazo aparece en varias frases, cuál usar (0 = la primera, 1 = la segunda…).
 */
export const SCENES: { file: string; from?: string; nth?: number }[] = [
  { file: 'l1_problema' },
  { file: 'l2_lumbre', from: 'Por eso nace Lumbre' },
  { file: 'l3_solar', from: 'Nuestras estaciones comunitarias' },
  { file: 'l4_recoger', from: 'Cada mañana' },
  { file: 'l5_hogar', from: 'Durante el día' },
  { file: 'l6_devolucion', from: 'En la noche, cuando regresa' },
  { file: 'l7_ciclo', from: 'el ciclo vuelve a comenzar' },
  { file: 'l8_valor', from: 'Sin comprar paneles' },
  { file: 'l9_cierre', from: 'Lumbre.', nth: 1 },
];
