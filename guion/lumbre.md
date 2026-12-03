> 👉 AQUÍ SE REEMPLAZA ESTE CONTENIDO — guion del video **Así funciona Lumbre**.

# Video demo — Así funciona Lumbre

**Duración:** ~51 s de voz (+ 3,2 s de carátula de inicio y 7,1 s de cierre) · **Formato:** 16:9, 1920×1080, 30 fps
**Estilo:** el mismo diseño de FactorUno (kit `app/src/scenes/_fu.ts`) con la paleta de Lumbre: lima `#DFFF5B` (verde corporativo), cian `#91FDFF` y naranja `#F5702D` sobre negro y blanco cálido. Dibujos propios en `app/src/scenes/_lumbre.ts`.

**Mensaje clave:** Lumbre permite que las comunidades con acceso intermitente a la electricidad accedan a energía solar mediante estaciones comunitarias y baterías portátiles intercambiables, sin tener que comprar su propia infraestructura.

## Texto para ElevenLabs

```
En comunidades como Arusí, en el Chocó, la electricidad llega apenas unas horas durante la noche. Pero la vida no puede ponerse en pausa.
<break time="0.7s" />
Por eso nace Lumbre.
<break time="0.5s" />
Nuestras estaciones comunitarias capturan y almacenan energía solar para recargar baterías portátiles.
<break time="0.5s" />
Cada mañana, las familias recogen una batería cargada por solo dos mil pesos, a través de un custodio de su propia comunidad.
<break time="0.5s" />
Durante el día, pueden cargar sus celulares, encender luces, utilizar radios e incluso alimentar computadores portátiles compatibles.
<break time="0.5s" />
En la noche, cuando regresa la electricidad, devuelven la batería a la estación, donde se recarga con la energía solar almacenada durante el día.
<break time="0.5s" />
Y así, el ciclo vuelve a comenzar.
<break time="0.7s" />
Sin comprar paneles. Sin grandes inversiones.
<break time="0.5s" />
Lumbre. Energía que se comparte, oportunidades que se encienden.
```

## Escenas

| # | Archivo | Voz (s) | Texto en pantalla | Lo que se ve |
|---|---|---|---|---|
| 1 | `l1_problema` | 0–8 | Arusí, Chocó · 18 horas sin suministro eléctrico. · María | El pueblo de palafitos pasa del día a la noche; las ventanas se encienden solo de noche. Reloj de 24 h: 6 h con luz (cian), 18 sin suministro (naranja). Vuelve el día y aparece María. |
| 2 | `l2_lumbre` | 9–10 | Lumbre | Una luz cálida (naranja a lima) se abre desde el centro y aparece el logo. |
| 3 | `l3_solar` | 10–16 | Capturamos. Almacenamos. Compartimos. | La estación con 4 paneles. Flujos: sol → paneles → almacenamiento (módulos cian) → bahía de baterías portátiles (lima con naranja). |
| 4 | `l4_recoger` | 17–24 | $2.000 COP por intercambio · tarifa por validar · Custodio de la comunidad | María llega a la estación; el custodio abre la compuerta lima y le entrega una batería portátil. |
| 5 | `l5_hogar` | 24–32 | Energía para tu día a día. · Celular · Luz LED · Radio · Portátil compatible | En su casa, la batería alimenta cuatro aparatos de bajo consumo que se encienden cuando la voz los nombra. |
| 6 | `l6_devolucion` | 33–41 | Devuelve. Recarga. Repite. · Dentro de la estación | Atardecer: María devuelve la batería. Vista interna: el almacenamiento (cian) baja y las portátiles se llenan. |
| 7 | `l7_ciclo` | 41–43 | Un ciclo de energía compartida. | Diagrama circular sol → estación → batería → hogar; el sol vuelve a salir. |
| 8 | `l8_valor` | 44–47 | Sin comprar paneles. Sin grandes inversiones. · No compras la infraestructura. Accedes a la energía. | Siete casas conectadas a una misma estación. |
| 9 | `l9_cierre` | 47–52 | Lumbre · Energía que se comparte, oportunidades que se encienden. | María en su casa con la lámpara encendida; sube el fondo corporativo lima con el logo y el lema. Crédito con el logo de Icesi. |

## Consideraciones aplicadas
- **María** (puppet `valentina`) es la protagonista en las escenas 1, 4, 5, 6 y 9.
- La estación muestra separadas sus **baterías de almacenamiento** (módulos fijos con borde cian) y las **baterías portátiles** (lima con naranja) que se llevan los hogares.
- Solo aparatos de bajo consumo (celular, luz LED, radio, portátil); nada de neveras ni lavadoras.
- **«Modelo propuesto · Piloto Arusí»** va discreto arriba a la derecha en todas las escenas; la tarifa dice "tarifa por validar".
- La comunidad sale activa y con autonomía (María saluda, decide, usa la energía), no desde la lástima.

## Pendiente
- Logo de Lumbre: copiar `logo.svg` (claro) y `logo-oscuro.svg` en `app/public/logos/lumbre/`. Mientras tanto se dibuja un sol con el nombre.
- La dirección de arte pide fotografía documental; el video usa ilustraciones planas con motion graphics. Si consiguen fotos de Arusí, se pueden poner de fondo con velo, como en FactorUno.
- Música: la plantilla no agrega música; se puede sumar en la edición final.
