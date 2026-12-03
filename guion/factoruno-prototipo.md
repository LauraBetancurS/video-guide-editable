> 👉 AQUÍ SE REEMPLAZA ESTE CONTENIDO — guion del video **FactorUno: así funciona el prototipo (web B2B)**.

# FactorUno: así funciona el prototipo

**Emprendimiento:** FactorUno · **Equipo:** 3 · **Contexto:** Tanque de Pensamiento en Energía, Universidad Icesi, 2026
**Prototipo:** https://tanque-hackathon-energia-grupo-3.vercel.app/
**Duración estimada:** ~2:20 de voz (unas 360 palabras) + carátulas · **Formato:** 16:9, 1920×1080, 30 fps

**Mensaje clave (1 frase):** en una sola web, una empresa descubre cuánto le cobran por energía reactiva, ve cómo eliminarlo sin inversión inicial y, ya instalado el banco, vigila su planta en vivo.

## Recorrido del prototipo (lo que hay en la web)
| Página | Qué muestra |
|---|---|
| Inicio `/` | Portada, Qué hacemos, Diagnóstico (cómo funciona), El problema (carrusel de 3 tarjetas), Solución (Instalación, Monitoreo, Garantía), El plan (80 % / 25 % / 10 %), 4 beneficios, 7 preguntas frecuentes, cierre "¿Cuánto está perdiendo?". |
| Diagnóstico `/diagnostico` | Razón social, ciudad y una tabla de 5 facturas (periodo, kWh, kVArh, cobro por reactiva; opcionales: kVArh penalizada, factor M, cargo D). Botones: Calcular diagnóstico, Borrar la tabla, Cargar datos de prueba. |
| Resultado `/resultado` | Veredicto "Sí necesita corrección", ahorro posible al mes, lo pagado en 5 facturas, tabla mes a mes y "Su plan" con lo que le queda a la empresa en cada etapa. Botón "Quiero la visita del ingeniero". |
| Registro `/registro` | "Cree su cuenta": nombre, cargo, correo, teléfono, empresa, NIT, ciudad, nivel de tensión, horario de la visita y contraseña. Botón "Pedir la visita". |
| Iniciar sesión `/ingresar` | "Vea el factor de potencia de su planta en vivo": correo, contraseña, "Ingresar a mi tablero". |

## Texto para ElevenLabs (copiar tal cual)

```
Este es el prototipo de FactorUno: una página web para empresas que pagan un cobro que nadie les explicó, la energía reactiva. Le mostramos cómo funciona, de principio a fin.
<break time="0.7s" />
La portada lo dice claro: la energía reactiva le está costando millones, y es hora de recuperarlos. Encontramos el cobro escondido en su factura, instalamos el banco de condensadores que lo elimina y vigilamos su planta hora a hora para que no vuelva.
<break time="0.7s" />
Más abajo, tres tarjetas explican el problema. Una planta típica en Cali paga más de ocho millones de pesos al mes. La regla de la CREG cobra la reactiva que pasa del cincuenta por ciento, hora a hora, y la puede multiplicar hasta por doce. Y en el Valle hay más de mil empresas expuestas.
<break time="0.7s" />
El corazón del prototipo es el diagnóstico gratis. La empresa escribe los datos de sus últimas cinco facturas: el periodo, los kilovatios hora, la reactiva y lo que le cobraron. Si no las tiene a mano, puede probar con datos de ejemplo.
<break time="0.7s" />
Con la misma regla de la CREG, la página da el veredicto. En el ejemplo: sí necesita corrección. Esta planta pagó treinta y nueve millones en cinco facturas y ahorraría unos seis millones y medio al mes. Debajo aparece su plan, con lo que le queda a la empresa en cada etapa.
<break time="0.7s" />
La solución tiene tres partes. Instalación: un ingeniero mide la planta y pone el banco exacto, certificado, con un medidor inteligente. Monitoreo: un tablero en vivo muestra el factor de potencia y avisa antes de que vuelva el cobro. Y garantía: si el cobro vuelve, ese mes no nos paga y le devolvemos lo cobrado.
<break time="0.7s" />
El plan es uno solo y se paga con el ahorro, sin inversión inicial. Primero, el ochenta por ciento del ahorro paga la instalación. Luego, el veinticinco por ciento hasta el mes treinta y seis. Después, una renovación del diez por ciento. Y el banco es de la empresa desde el primer día.
<break time="0.7s" />
Si el resultado le conviene, la empresa crea su cuenta y pide la visita del ingeniero. Cuando el banco ya está instalado, entra con su correo y ve su planta en vivo.
<break time="0.8s" />
Diagnóstico, instalación, monitoreo y garantía, en una sola web. Esto es FactorUno: lo que medimos es lo que usted deja de pagar.
```

## Escenas

| # | Escena | Tiempo aprox. | Voz en off | Texto en pantalla | Sugerencia visual |
|---|---|---|---|---|---|
| 1 | Presentación | 0:00–0:11 | Este es el prototipo de FactorUno: una página web para empresas que pagan un cobro que nadie les explicó, la energía reactiva. Le mostramos cómo funciona, de principio a fin. | Prototipo · FactorUno · tanque-hackathon-energia-grupo-3.vercel.app | Fondo negro con los anillos del medidor. El logo entra con BlurText; una ventana de navegador sube desde abajo con la portada cargando (anillo lima). |
| 2 | Portada y qué hacemos | 0:11–0:27 | La portada lo dice claro: la energía reactiva le está costando millones, y es hora de recuperarlos. Encontramos el cobro escondido en su factura, instalamos el banco… y vigilamos su planta hora a hora para que no vuelva. | La energía reactiva le está costando millones. **Es hora de recuperarlos.** · Encontramos · Instalamos · Vigilamos | Grabación de la portada (foto del ingeniero junto al banco, tablero en 0,99 FP). Zoom lento al titular. Luego tres etiquetas `01 Encontramos` `02 Instalamos` `03 Vigilamos` entran una por una cuando la voz las dice. |
| 3 | El problema | 0:27–0:45 | Más abajo, tres tarjetas explican el problema. Una planta típica en Cali paga más de ocho millones… hasta por doce. Y en el Valle hay más de mil empresas expuestas. | `[COBRO / MES]` $8,25 M · `[UMBRAL]` 50 % · `[FACTOR M]` ×12 · `[NO REGULADOS]` 1.010 | Grabación del carrusel "Un cobro que nadie le explicó" pasando 01/03 → 02/03 → 03/03, cada tarjeta cuando la voz la nombra. La cifra de cada tarjeta se resalta en lima. |
| 4 | El diagnóstico | 0:45–1:00 | El corazón del prototipo es el diagnóstico gratis. La empresa escribe los datos de sus últimas cinco facturas… puede probar con datos de ejemplo. | Diagnóstico gratis · 5 facturas · Periodo · kWh · kVArh · Cobro | Grabación de `/diagnostico`: el cursor hace clic en "Cargar datos de prueba" y la tabla de 5 filas se llena sola. Las columnas se resaltan cuando la voz las nombra. |
| 5 | El resultado | 1:00–1:17 | Con la misma regla de la CREG, la página da el veredicto… lo que le queda a la empresa en cada etapa. | Sí necesita corrección · `[PAGÓ EN 5 FACTURAS]` $39,1 M · `[AHORRO AL MES]` $6,5 M | Clic en "Calcular diagnóstico" y corte a `/resultado`. "Sí necesita corrección" con el punto lima. Las dos cifras se resaltan; luego la página baja hasta "Su plan". Nota pequeña: "Datos de prueba: Metalmecánica de ejemplo S.A.S." |
| 6 | La solución | 1:17–1:37 | La solución tiene tres partes. Instalación… Monitoreo… Y garantía: si el cobro vuelve, ese mes no nos paga y le devolvemos lo cobrado. | 01 Instalación · 02 Monitoreo · 03 Garantía · `[FACTOR DE POTENCIA]` 0,98 · `[HORAS SIN EXCESO]` 99,2 % | Grabación de "Nuestra solución": las tarjetas apiladas suben una tras otra (01, 02, 03). En Monitoreo, zoom al tablero en vivo y a la alerta "Capacitancia baja en el paso 3 · revisión agendada". |
| 7 | El plan | 1:37–1:56 | El plan es uno solo y se paga con el ahorro, sin inversión inicial… Y el banco es de la empresa desde el primer día. | 80 % · 25 % · 10 % · El banco es suyo desde el día 1 | Recreación limpia: una barra del ahorro que se divide según la etapa (80 / 20, 25 / 75, 10 / 90), la parte de la empresa en lima. Cada porcentaje entra cuando la voz lo dice. |
| 8 | Cuenta y tablero | 1:56–2:07 | Si el resultado le conviene, la empresa crea su cuenta y pide la visita del ingeniero. Cuando el banco ya está instalado, entra con su correo y ve su planta en vivo. | Pedir la visita · Ingresar a mi tablero | Grabación de `/registro` (formulario "Cree su cuenta") y luego de `/ingresar` ("Vea el factor de potencia de su planta en vivo"). |
| 9 | Cierre | 2:07–2:17 | Diagnóstico, instalación, monitoreo y garantía, en una sola web. Esto es FactorUno: lo que medimos es lo que usted deja de pagar. | Diagnóstico · Instalación · Monitoreo · Garantía → Lo que medimos es lo que usted deja de pagar | Fondo negro con anillos; las cuatro palabras entran una por una; logo y la frase final (lo último en lima). Crédito: "Equipo 3 · Universidad Icesi". |

## Notas
- Todas las cifras salen de la web: la planta típica de Cali ($8,25 M/mes), la regla CREG (50 %, hora a hora, ×12), 1.010 empresas no reguladas en el Valle y el ejemplo del diagnóstico ("Metalmecánica de ejemplo S.A.S.": $39.091.500 en 5 facturas, ahorro de $6.513.588 al mes).
- Ojo con el tono: la portada de la web dice "La eliminamos **sin que ponga un peso**" y el plan dice "Usted **no pone un peso**". La guía de estilo pide decir "sin inversión inicial" o "se paga con su ahorro". Por eso el guion usa "sin inversión inicial", y vale la pena cambiarlo también en la web.
- Datos que la web tiene y que se pueden sumar si el video necesita más detalle: banco certificado RETIE, medidor con 4G, beneficios de la Ley 1715 (hasta 50 % de deducción en renta), respuesta en 4 horas hábiles y visita en 24 a 48 horas, la visita del ingeniero cuesta $1,5 M (entra en el plan si firma), y la renovación del 10 % tiene un mínimo de $400.000 al mes.
- Para las escenas con grabación de pantalla, las capturas se pueden hacer automáticamente con Playwright desde la web publicada.
