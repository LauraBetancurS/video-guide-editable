// ─────────────────────────────────────────────────────────────────────────────
// CONFIGURACIÓN DEL VIDEO — lo único que cambias para un video nuevo (además de
// guion/voz.txt, el audio y las escenas en src/scenes/).
// ─────────────────────────────────────────────────────────────────────────────

// 👉 AQUÍ SE REEMPLAZA ESTE CONTENIDO → la marca del video.
/**
 * MARCA: 'icesi' = videos de Foresight (carátula "Aprendizaje X · Insight Z", identidad Icesi);
 * 'factoruno' = video del emprendimiento FactorUno (carátulas y estilo de su landing, ver _fu.ts).
 */
export const MARCA: 'icesi' | 'factoruno' = 'factoruno';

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
  titulo: 'El cobro que nadie le explicó',
  /** Línea pequeña de arriba: cliente y trimestre, o el proyecto. */
  cliente: 'Equipo 3 · Tanque de Pensamiento en Energía',
};

// 👉 AQUÍ SE REEMPLAZA ESTE CONTENIDO → datos de FactorUno que salen en pantalla.
export const FACTORUNO = {
  /** Dirección de la web que sale en el cierre. ⚠️ Cámbiala por la real. */
  web: 'factoruno.co',
  /** Crédito pequeño del cierre. */
  credito: 'Equipo 3 · Tanque de Pensamiento en Energía · Universidad Icesi, 2026',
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
  { file: 'f1_factura' },
  { file: 'f2_reactiva', from: 'Se llama energía reactiva' },
  { file: 'f3_norma', from: 'Desde la resolución' },
  { file: 'f4_cifra', from: 'Una planta mediana' },
  { file: 'f5_diagnostico', from: 'Somos FactorUno' },
  { file: 'f6_instalacion', from: 'Si le conviene' },
  { file: 'f7_ahorro', from: 'Mientras lo paga' },
  { file: 'f8_monitoreo', from: 'Después vigilamos' },
  { file: 'f9_cierre', from: 'FactorUno.', nth: 1 },
];
