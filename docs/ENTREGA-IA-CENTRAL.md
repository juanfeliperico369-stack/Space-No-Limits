# Entrega para la IA central · Space No Limits 1.6.0 · 29 de diciembre de 2026

El autor pidió parar, estabilizar y cerrar las IA de apoyo. Esta es la entrega de la IA que hizo el juego desde cero. No queda ningún trabajo a medias en la rama. Lo que falta está en «Lo que falta».

**Tu tarea:** verificar lo que sigue, añadir lo que falte y decidir con el autor cuándo unir.

## Dónde está todo
| Qué | Dónde |
|---|---|
| Rama | `claude/bold-keller-jmonhv` (trece commits de trabajo hasta `f710230`, más esta entrega) |
| PR | #1, abierto, sin conflictos y con las pruebas en verde en `f710230`. **No está unido.** `main` solo tiene el commit inicial |
| Archivos listos | `entregas/`: APK, AAB, juego en un HTML, documento con todo y `SUMAS.txt` |
| Relevo y reglas del autor | `docs/RELEVO.md` |
| Plan y pedidos con estado | `docs/PLAN-VIVO.md` |
| El juego explicado | `docs/BIBLIA.md` |
| Qué se probó y qué no | `docs/REPORTE.md`, `docs/ESTADO.md` |
| Preguntas sin respuesta del autor | `docs/PREGUNTAS-PENDIENTES.md` (diez) |
| Lista de auditoría | `docs/AUDITORIA.md` |

## Lo que se hizo
| Versión | Contenido |
|---|---|
| 1.0.0 | Motor propio, cien niveles, colonias, la Ceiba, tres finales, «Para siempre», nueve idiomas de menú, página, Android, PC, documentos |
| 1.1.0 y 1.2.0 | Historia en portugués, francés e italiano; veinte dilemas más |
| 1.3.0 a 1.3.2 | Luz con volumen, también en las colonias; botones que no parten palabras; fotos nuevas |
| 1.4.0 | Reto del día y con palabra, puntos, vuelo fantasma, decisiones que vuelven |
| 1.5.0 | Expansión «Los que se quedaron»: diez noches y la fase del mar |
| 1.6.0 | La libreta de Teo, jugar de a dos, domingos de mar |

## Cómo verificarlo
```
node tools/construir.mjs && node pruebas/rapida.mjs    # unos 10 segundos; debe decir VERDE
cd entregas && sha256sum -c SUMAS.txt
```
La APK está firmada con el certificado SHA‑256 `aee4642d0d3a600ca56da6ce6b25d40c532cf8e8a97418d92b889455d5dd75fd`. El HTML de adentro es idéntico a la edición `libre`.

## Dónde mirar con más cuidado
1. **Nadie lo ha jugado.** Todo lo de «se puede ganar» sale del piloto automático. No dice nada de si es justo o divertido.
2. **La prueba corta no juega** los nudos (`con`) ni las colonias (`col`): en los nudos comprueba que las rondas tengan respuesta válida; en las colonias, solo textos y datos. No recorre una partida entera.
3. **Nivel 71, acople:** el piloto pierde en una de tres variantes, siempre la misma. Pasa en las otras dos.
4. **Fluidez:** solo se midió la luz en Chromium sin tarjeta gráfica. Falta un celular modesto: cuadros, calor y batería.
5. **De a dos:** probado con mandos simulados, no con mandos reales ni con dos personas.
6. **Traducciones:** ningún hablante nativo las ha revisado.
7. **Los puntos compartidos se pueden falsear,** porque no hay servidor. Es una decisión, no un descuido.
8. **Windows y Mac** están armados y los zips abren sin daños, pero no se ha ejecutado el juego ahí.

## Lo que falta
- **De quien siga:** la historia en ruso, japonés, chino e hindi (hoy sale en inglés); la auditoría total; y corregir lo que encuentren los primeros jugadores.
- **Del autor:** probar la APK, dar el sí para unir, abrir las cuentas de tiendas y anuncios, dar el enlace de donaciones y decidir cuándo el repositorio pasa a privado.
- **Bloqueado:** la app de iPhone necesita un Mac y cuenta de Apple. Las compras y los anuncios reales necesitan las cuentas.

## Cuidados antes de unir
- Unir a `main` puede publicar la página: lo hace `.github/workflows/pagina.yml` si Pages está activo.
- **La llave de firma no está en el repositorio, y no debe estarlo.** El autor la recibió en `Space-No-Limits-PRIVADO.zip` con la 1.0.0. Sin ella no se puede actualizar la app instalada. Conviene confirmar que la tiene guardada antes de cerrar esta IA.
- Los instaladores de PC pesan demasiado para el repositorio. Van en el zip que recibió el autor y se rehacen con `node tools/pc/armar.mjs <plataforma>`.
- No cambies el significado de los campos guardados (`sinlimites.v1`) ni la función `reto()`: rompen partidas y retos ya jugados.

## Fuera de este repositorio
- La skill `space-no-limits-desarrollo` se repartió a los otros 27 repositorios del autor, en su rama `claude/bold-keller-jmonhv`, en `.claude/skills/` y `.agents/skills/`. Es de la época 1.3.0: sus reglas sirven, pero no nombra lo de la 1.4.0 en adelante. No se unió a ningún `main`.
- Hay una página privada del juego en la cuenta del autor, con la 1.6.0. Solo la ve él.
- No quedan tareas programadas.

`Space-No-Limits-TODO.html` se armó antes de este archivo y no lo incluye.
