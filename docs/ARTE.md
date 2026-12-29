# Documento de arte

**La idea:** un cómic impreso con pocas tintas. Cada temporada es una edición distinta de la misma serie.

## Reglas
1. **Contorno de tinta** en todo lo que se puede tocar. El fondo no lleva contorno.
2. **La luz tiene volumen, pero se imprime.** Los sombreadores calculan relieve, sombra y aire; el resultado sale en pocos tonos y con puntos de imprenta. **La tinta nunca recibe luz**: el contorno queda negro.
3. **Tres colores por temporada** (`a`, `b`, `c`), más noche, papel y tinta. Están en `PAL`.
4. **La luz viene de la derecha** en los planetas.
5. **Lo peligroso cambia de forma**, no solo de color: puntas, filo o parpadeo.
6. **Los retratos cambian con los años.** Lía crece en las temporadas 3 y 7.

| Temporada | Mundo | Carácter |
|---|---|---|
| 1 | Tierra | Afiche tropical |
| 2 | Luna | Blanco, negro y amarillo de cinta |
| 3 | Marte | Barro y vino |
| 4 | Ceres | Industrial, lima y violeta |
| 5 | Europa | Hielo y rosado de medusa |
| 6 | Titán | Neblina naranja, la más triste |
| 7 | Tritón | Caramelo helado |
| 8 | Próxima b | Rojo permanente |
| 9 | TRAPPIST‑1e | Verde y atardecer |
| 10 | Umbral | Papel blanco con tintas puras |

## Técnicas
Vector en Canvas 2D para el vuelo, iluminado por `src/12-luz.js` en la tarjeta gráfica; un sombreador propio para los planetas 3D, SVG para retratos e íconos y HTML para las viñetas. Seis estilos cambian todo el juego: tinta, blanco y negro, transmisión vieja en píxeles, plano de ingeniero, dos tintas y negativo.

## Luz y materiales (`src/12-luz.js` y el globo de `src/10-tinta.js`)
Todo nace de código y ruido: no hay texturas ni fotos. Como el juego es 2D con profundidad pintada, varios recursos son versiones propias para 2D y no las de un motor 3D.

| Recurso | Dónde se ve |
|---|---|
| Ruido procedural | Un mosaico con azar, fractal y celdas; de ahí salen nubes, suelos, nebulosas y agua |
| Geometría procedural | Tres cordilleras, cráteres, grietas del hielo |
| Mapas de normales | Planetas, suelos, terreno; en las naves, el relieve sale del propio dibujo |
| Rugosidad y texturas PBR | Brillo GGX: el mar y el hielo brillan, la roca no |
| Oclusión ambiental | Fondo de los cráteres, terreno profundo, debajo de los objetos |
| Sombras direccionales suaves | Naves y rocas sobre el suelo; siguen al sol |
| Dispersión subsuperficial | Hielo de Europa y Tritón; borde claro de telas y papel |
| Reflejos planares | Mar y lagos; pistas sobre terreno húmedo o helado |
| Cáusticas | Agua, lagos y hielo |
| Cielo HDRI panorámico | Panorama propio en alto rango calculado por código, no una foto; nebulosas en menús y mapa |
| Dispersión atmosférica | Horizonte denso, atardecer, borde de aire de los planetas |
| Nubes volumétricas | Mundos con aire: se recorren por pasos y se dan sombra |
| Luz volumétrica y niebla | Rayos cortados por la nave; niebla baja que recibe la luz del motor |
| Ciclo de día y noche | Cada nivel empieza a su hora y el sol avanza. En Próxima b y TRAPPIST‑1e no se mueve, como se cree que pasa allá |
| Partículas | Nieve, polvo, brasas y esporas según el mundo |
| Luz de borde (Fresnel) | Lado de la nave que mira al sol |
| Resplandor emisivo | Motores, disparos, cristales, estrellas |
| Desenfoque de movimiento | Solo hacia los bordes; el centro se lee |
| Tonos ACES y etalonaje | Revelado final con los colores de cada temporada |

**Colonias:** el mismo suelo iluminado, con su hora. **Cristales:** siempre con orla de papel, porque en algunos mundos el suelo tiene su mismo color.

**Calidad:** Cine, Ligera y Tinta plana, en Ajustes. En automático el juego baja un escalón si el equipo no alcanza y lo recuerda. «Menos movimiento» quita el desenfoque y las partículas; «Alto contraste» suaviza la luz.

## Letras
Londrina Solid para títulos y Atkinson Hyperlegible para leer. Ambas con licencia SIL OFL (`licencias/`). Otros alfabetos usan la letra del equipo.

## Originalidad
Todo se dibuja con código escrito para este proyecto. No hay imágenes, sonidos ni modelos de terceros. La lengua de nudos se inspira en que existen los quipus andinos, sin copiar ni explicar ninguno real; si el juego crece, conviene pedirle opinión a alguien que los estudie.
