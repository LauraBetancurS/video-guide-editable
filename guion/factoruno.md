> 👉 AQUÍ SE REEMPLAZA ESTE CONTENIDO — guion del video **FactorUno: el cobro que nadie le explicó**.

# FactorUno: el cobro que nadie le explicó

**Emprendimiento:** FactorUno · **Equipo:** 3 · **Contexto:** Tanque de Pensamiento en Energía, Universidad Icesi, 2026
**Duración:** ~78 s de voz (+ 3,2 s de carátula de inicio y 7,1 s de cierre) · **Formato:** 16:9, 1920×1080, 30 fps

**Mensaje clave (1 frase):** la energía reactiva le cuesta millones a su empresa cada mes; FactorUno la elimina y la solución se paga con el mismo ahorro.

## Guía de estilo
Identidad FactorUno, no la de Icesi (guía completa: "Estilo gráfico FactorUno"; código en `app/src/scenes/_fu.ts`):
- Colores: lima `#DFFF5B` para resaltar, hueso `#FAFBF7` de fondo y carbón `#222222` / negro `#141414` para texto y fondos oscuros.
- Tipografía: solo Satoshi, títulos en peso medio y apretados; la palabra clave en lima (sobre oscuro) o en gris `#9D9F98` (sobre claro).
- Logo blanco sobre oscuro y carbón sobre claro.
- Estilo limpio como la landing: fotos de planta con velo oscuro, cifras grandes, etiquetas `[COBRO / MES]`, líneas finas, transiciones con desenfoque (BlurText).
- Icesi: solo como crédito en la escena final y en la carátula de cierre.
- Carátulas: inicio = pantalla de carga de la web con el título; cierre = título, crédito y web.

## Texto para ElevenLabs (copiar tal cual)

```
¿Sabía que su factura de energía puede traer un cobro que nadie le ha explicado?
<break time="0.7s" />
Se llama energía reactiva. La generan los motores, los compresores y los hornos de su planta. No hace trabajo útil, pero se paga.
<break time="0.7s" />
Desde la resolución CREG cero quince de dos mil dieciocho, cada hora en que la reactiva pasa del cincuenta por ciento de la energía activa, ese exceso se cobra. Y si se repite, el cobro se puede multiplicar hasta por doce.
<break time="0.7s" />
Una planta mediana en Cali puede estar pagando más de ocho millones de pesos al mes. Todos los meses. Casi sin saberlo.
<break time="0.7s" />
Somos FactorUno. Encontramos ese cobro y lo eliminamos. Usted sube sus últimas cinco facturas y en minutos sabe cuánto paga y cuánto ahorraría.
<break time="0.7s" />
Si le conviene, un ingeniero visita su planta e instalamos el banco de condensadores exacto. Sin inversión inicial: el equipo se paga con el mismo ahorro.
<break time="0.7s" />
Mientras lo paga, su empresa ya se queda con una parte de ese ahorro. Y el banco es suyo desde el primer día.
<break time="0.7s" />
Después vigilamos su factor de potencia hora a hora y le avisamos antes de que el cobro vuelva. Si vuelve por una falla nuestra, lo pagamos nosotros.
<break time="0.7s" />
FactorUno. Lo que medimos es lo que usted deja de pagar. ¿Cuánto está perdiendo su empresa? Haga hoy su diagnóstico gratis.
```

## Escenas

| # | Archivo | Tiempo (voz) | Voz en off | Texto en pantalla | Visual |
|---|---|---|---|---|---|
| 1 | `f1_factura` | 0:00–0:05 | ¿Sabía que su factura de energía puede traer un cobro que nadie le ha explicado? | Un cobro que nadie le explicó | Factura sobre el escritorio; en "cobro" la línea de la reactiva se resalta en lima y el resto se desenfoca. |
| 2 | `f2_reactiva` | 0:05–0:13 | Se llama energía reactiva… No hace trabajo útil, pero se paga. | Energía reactiva · Motores · Compresores · Hornos | Planta en penumbra con velo; las etiquetas aparecen sobre cada máquina cuando la voz las nombra. |
| 3 | `f3_norma` | 0:13–0:27 | Desde la resolución CREG 015 de 2018… hasta por doce. | CREG 015 de 2018 · 50 % de la activa · ×12 | Fondo carbón; 24 barras horarias, línea del 50 %, el exceso en lima; luego "×12" cuenta en grande. |
| 4 | `f4_cifra` | 0:27–0:35 | Una planta mediana en Cali… Casi sin saberlo. | $8,25 M · [COBRO / MES] · nota del ejemplo | La cifra cuenta de $0 a $8,25 M en lima; 12 cuadritos (meses) se llenan uno a uno. |
| 5 | `f5_diagnostico` | 0:35–0:45 | Somos FactorUno… cuánto paga y cuánto ahorraría. | Encontramos ese cobro y lo eliminamos · Suba sus 5 facturas · Ejecutando diagnóstico… · Sí necesita corrección | Logo; luego la web recreada: suben 5 facturas, anillo de carga y resultado. |
| 6 | `f6_instalacion` | 0:45–0:54 | Si le conviene, un ingeniero visita su planta… con el mismo ahorro. | Sin inversión inicial · Se paga con su ahorro | Foto del banner (o banco ilustrado) con zoom lento al tablero, que pasa de 0,80 a 0,99 FP. |
| 7 | `f7_ahorro` | 0:54–1:01 | Mientras lo paga… desde el primer día. | El banco es suyo desde el día 1 | La barra del ahorro se divide: una parte paga el equipo, la otra (lima) va a su empresa. |
| 8 | `f8_monitoreo` | 1:01–1:10 | Después vigilamos su factor de potencia hora a hora… lo pagamos nosotros. | Vigilamos su factor de potencia hora a hora · Si vuelve por una falla nuestra, lo pagamos nosotros | Tablero en vivo con barras lima; alerta "Capacitancia baja · revisión agendada". |
| 9 | `f9_cierre` | 1:10–1:18 | FactorUno. Lo que medimos… diagnóstico gratis. | Lo que medimos es lo que usted deja de pagar → ¿Cuánto está perdiendo su empresa? · Diagnóstico gratis · web | Fondo negro con los anillos del medidor; logo; botón; crédito "Equipo 3 · Universidad Icesi". |

## Notas
- La voz dura ~78 s (más corta que el objetivo de 1:30–1:40). Si quieren llegar a 1:30, alarguen el texto en ElevenLabs y vuelvan a correr `preparar_voz.py`.
- El ejemplo de $8,25 M es un cálculo propio (200.000 kWh/mes, FP 0,80, Cali, tarifas EMCALI 2026) y se muestra como "Ejemplo".
- El ahorro de la escena 5 se muestra igual al cobro ($8,25 M), porque la voz dice que el cobro se elimina.
