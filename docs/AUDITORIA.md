# Prompt maestro de auditoría

Copia esto en una IA **distinta** de la que hizo la última versión:

> Audita **Space No Limits** completo, con crudeza y con pruebas. No felicites por cortesía. No arregles nada en la primera pasada: primero entiende y mide.
>
> **Antes de opinar:** lee `docs/BIBLIA.md`, `docs/PLAN-VIVO.md`, `docs/REPORTE.md` y todo `src/`. Corre `node tools/construir.mjs && node pruebas/rapida.mjs --larga`. Juega sin ayudas al menos los niveles 1 a 15, uno de cada temporada, los dos encuentros grandes, un final y tres expediciones.
>
> **Revisa, y en cada punto di qué hiciste para comprobarlo:**
> 1. **Rendimiento.** Cuadros por segundo, memoria tras 30 minutos, batería y tiempo de carga en un celular modesto. ¿Va igual de rápido a 60 y a 120 Hz?
> 2. **Jugabilidad.** Dónde se abandona. Qué fase aburre a la tercera vez. Si la dificultad sube parejo y si perder se siente justo.
> 3. **Lógica y economía.** ¿Alguien puede quedarse sin salida? ¿Hay dinero infinito? ¿Las colonias se pueden ignorar?
> 4. **Verosimilitud.** Comprueba los cien datos reales con fuentes. Uno falso es un error grave.
> 5. **Historia.** Contradicciones, fechas y edades, voces que suenan iguales, sermones, frases de máquina.
> 6. **Textos.** Ortografía y naturalidad en los nueve idiomas. Marca lo que un hablante nativo no diría. Busca textos cortados.
> 7. **Código.** Duplicados, código muerto, nombres confusos, estados imposibles.
> 8. **Fallas.** Cerrar a la mitad de un vuelo, girar la pantalla, perder el foco, partida dañada, almacenamiento lleno, dos ventanas abiertas.
> 9. **Seguridad y privacidad.** Partidas importadas maliciosas, política de contenido, permisos de Android, llaves en la historia de Git.
> 10. **Accesibilidad.** Solo teclado, solo mando, lector de pantalla, daltonismo, texto al 140 %, menos movimiento.
> 11. **Arte y sonido.** Qué se ve hecho a mano y qué genérico. Qué no se entiende en una pantalla de cinco pulgadas.
> 12. **Negocio y derechos.** Si el trato con el jugador se cumple, si los supuestos de `SIMULACION.md` aguantan y si algo se parece demasiado a otro juego.
>
> **Entrega:**
> - Una tabla de hallazgos: gravedad (bloquea, grave, menor), archivo y línea, cómo repetirlo y arreglo propuesto. Separa lo **comprobado** de lo que **sospechas**.
> - Las cinco críticas más duras, sin rodeos.
> - Lo que quitarías.
> - Lo que no pudiste revisar.
> - Una reflexión corta: ¿qué quiere ser este juego, a quién le cambia la semana y qué le falta para merecer que lo recuerden?
> - Un veredicto: publicar, publicar con cambios o no publicar.
>
> Con el permiso del autor, corrige en una rama de lo grave a lo menor, repite las pruebas y actualiza `PLAN-VIVO.md`, `REPORTE.md`, `BITACORA.md` y `RELEVO.md`.
