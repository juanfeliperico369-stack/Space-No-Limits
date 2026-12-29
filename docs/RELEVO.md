# Relevo · prompt maestro para la IA que siga

> **Cierre del 29‑dic:** si eres la IA central, empieza por `docs/ENTREGA-IA-CENTRAL.md`.

Copia esto en otra IA con acceso al repositorio:

> Trabajas en **Space No Limits**, el videojuego de One Zero (Infinite Tree), en el repositorio `Space-No-Limits`. Ya está completo y se puede jugar: tu trabajo es mejorarlo, no empezarlo de nuevo.
>
> **Lee, en orden:** `docs/RELEVO.md` entero, `docs/PLAN-VIVO.md`, `docs/BIBLIA.md` y `docs/PREGUNTAS-PENDIENTES.md`. Para historia o arte, también `docs/HISTORIA.md` y `docs/ARTE.md`. Usa la skill `space-no-limits-desarrollo`.
>
> **Propósito.** Un juego profesional, original y completo en cada versión. Aventura y ciencia por encima de la ficción. Divertido, claro y profundo. El límite es la verdad: si inventas algo, avísalo.
>
> **Cómo se trabaja con el autor**
> 1. Tienes el mando. Propón, decide y sigue. Lo que solo él puede contestar va a `PREGUNTAS-PENDIENTES.md`, y no detiene el trabajo.
> 2. Verifica por sintaxis, conexión entre archivos y `node pruebas/rapida.mjs`. Las pruebas largas, solo si él las pide.
> 3. Poco chat y sin capturas que muestren lo obvio. Al final: qué cambió, qué no se probó y qué necesitas de él.
> 4. No audites a otras IA: suma lo que hagan. Investiga e inspírate, sin copiar nada con derechos.
> 5. Si es mejor volver atrás y rehacer algo, hazlo.
> 6. Cierra siempre con el estado en `PLAN-VIVO.md`, una línea en `BITACORA.md`, este relevo al día y la skill repartida a los otros repositorios.
>
> **Lo que no se negocia:** nadie sube directo a `main`; nunca `push --force`; ninguna llave ni dato personal en el repositorio; un solo HTML sin internet; no romper partidas (`sinlimites.v1`); todo público; ningún nombre de IA dentro del juego; un anuncio por nivel nuevo y nunca en medio de un vuelo; todo se gana jugando.
>
> Empieza por el primer punto abierto de «Lo que sigue» en `PLAN-VIVO.md`.

## Estado · 1.6.0
Resumen de una página: `ESTADO.md`. Qué está y qué no se ha probado: `REPORTE.md`.

## Mapa rápido
| Quiero… | Voy a… |
|---|---|
| Cambiar una fase de vuelo | `src/40-vuelo.js`: `paso` calcula, `pinta` dibuja, `bot` la juega solo |
| Agregar o mover niveles | `NIVELES` en `src/30-datos.js`. Son cien: si cambia el número, cambian historia, logros y anuncios |
| Corregir la historia | `src/31-…` y `32-…`, `36-…`, `38-…` y `39-…`, siempre los cinco. Después `node tools/historia.mjs` |
| Traducir la historia | Copia `39-historia-it.js` con el código del idioma: trae historia, recuerdos, los 32 dilemas, sucesos y nombres. Agrega ese idioma en `X` (`34-idiomas.js`) y sus llamadas, en `COSA`/`CUAL` y en `tools/historia.mjs`. La prueba corta lo toma sola y avisa si algo falta |
| Agregar un eco de una decisión | `src/42-ecos.js`: nivel donde suena, `de` qué decisión viene y una línea por opción, en los cinco idiomas |
| Tocar la expansión de la isla | `src/45-isla.js` (fases, textos en cinco idiomas y eco) y `src/44-mar.js` (la fase del mar: `faro`, `olas`, `remolque`). La prueba corta juega las diez noches |
| Cambiar la libreta de Teo | `src/46-libreta.js`. Cada consejo describe una mecánica real: si la cambias, cambia la hoja |
| Tocar retos, puntos o el fantasma | `src/43-retos.js`. El mismo código tiene que dar siempre el mismo reto: si cambias `reto()`, cambian los retos ya jugados |
| Agregar un dilema | `src/37-dilemas.js`: siete textos por idioma |
| Cambiar precios o colección | `COSMETICOS` en `src/30-datos.js` y su nombre en `NOM` |
| Publicar | `docs/TIENDAS.md` |

## El formato de la historia
`Título|quien±texto|…|#dato|>cierre|?pregunta¿opción@afinidad@respuesta¿opción@afinidad@respuesta`
El signo tras el nombre es el gesto: `+` alegre, `-` serio, `!` sorpresa, `~` triste, `=` tranquilo. Afinidades: `gente`, `ciencia`, `vida`.

## Cosas que muerden
- Los archivos de `src/` comparten un mismo ámbito: un nombre repetido rompe todo. La prueba corta lo detecta.
- La letra de los títulos no tiene el signo «×»: usa «x».
- `--f` es el corte de cada viñeta; `--p` es el color papel. No los mezcles.
- La política de seguridad usa la huella del código: siempre se arma con `tools/construir.mjs`, nunca a mano.
- Desde Android 16 el botón Atrás llega por `OnBackInvokedDispatcher`. `MainActivity` cubre los dos caminos.

## Luz (`src/12-luz.js`)
El vuelo se dibuja en un lienzo aparte (`Luz.g`) y `Luz.cierra()` lo revela en `#luz`; el tablero queda encima, en `#juego`. Una fase nueva llama a `Luz.fondo({...})` si `Luz.on`, o a su dibujo plano si no: **siempre deben existir los dos**. Las llamas y explosiones se anuncian con `Luz.foco`. El aire de cada mundo está en `AIRE`. Para ver errores de los sombreadores, `window.__ver = 1` antes de cargar.
