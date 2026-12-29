# Biblia de Space No Limits · 1.6

**En una frase:** desde una isla del Caribe, una agencia pequeña y terca lleva gente a diez mundos, y descubre que alguien hizo ese viaje antes.
**El tema:** sin límites hasta entender que los mejores límites son los que uno escoge.
**Cómo se siente:** el vuelo exige pulso; lo demás se toma con calma.

## 1. La vuelta del juego
Un nivel son unas líneas de diálogo, una a dos fases de juego, una recompensa, un dato real y a veces una decisión. Lo ganado va al taller, a las colonias y a la Ceiba. Eso ayuda en el siguiente vuelo.

| Fase | Qué se hace | Dónde está la destreza |
|---|---|---|
| Ascenso | Subir y soltar tramos | Soltar en la franja justa; las perfectas se encadenan |
| Órbita | Empujar poco, con gravedad real | Leer la línea de puntos y usar los planetas como honda |
| Aterrizaje | Frenar y posarse | Pistas más angostas valen más |
| Superficie | Recoger muestras con el aire contado | Ruta, eco y salto |
| Acople | Entrar despacio al puerto | La inercia: lo que se empuja, sigue |
| Campo | Esquivar, disparar, cargar el pulso | Dos encuentros grandes |
| Mar | Recoger lo que flota y remolcarlo a la isla | La inercia del bote; las olas, de frente |
| Contacto | Descifrar nudos | Lógica: cuentas, giros, sumas y palabras |
| Colonia | Construir en 36 lotes | Lo que queda al lado importa |

**Dificultad:** sube del nivel 1 al 100. Tres golpes o más de margen según el casco. Perder no quita nada: se repite solo la fase fallida y queda la mitad del material.

## 2. Economía
- **Créditos:** niveles, talleres y puertos. **Ciencia:** laboratorios y antenas. **Material:** cristales y minas.
- **Colonia:** la energía y el aire deben cubrir a la gente. El ánimo cambia la producción. Los paneles rinden según la luz real de cada mundo: en Titán casi nada.
- **Vecinos que suman:** parque y domo, agua y huerto, antena y laboratorio, mina y taller, puerto y mina. Mina y reactor junto a un domo quitan ánimo.
- **Rutas:** dan energía, aire, ánimo y producción a las dos puntas.
- **Mejoras:** seis, de ocho niveles. **La Ceiba:** siete piezas llegan con la historia y cinco se construyen.

## 3. El mundo y su gente
| Quién | Quiere | Necesita |
|---|---|---|
| **Inés Valdelamar**, comandante | Ir más lejos | Aprender a volver |
| **Teo Arrieta**, ingeniero | Que nada falle | Aceptar que algo va a fallar |
| **Noor Haddad**, exobióloga | Hallar vida | Dejarla en paz |
| **Kenji Sorano**, matemático sordo | Entender los nudos | Que lo entiendan a él |
| **Lía**, once años en 2041 | Contestar la señal | Decidir por sí misma; comanda desde la temporada 7 |
| **Tilde**, inteligencia de a bordo | Ser útil | Decir qué sabe y qué no |
| **Aurelio Brandt**, Consorcio Meridiano | Ganar la carrera | Perdonarse |
| **Cira Valdelamar**, mamá de Inés, pescadora | Que vuelvan todos | Dejar que la cuiden |
| **Nilo**, de niño a farero (16 años en 2047) | Merecer el faro | Saber que quedarse también es un viaje |
| **Cirita**, su hija | Ver llegar la nave | — |
| **Los Lentos**, en el mar de Europa | Que no los apuren | — |
| **Las Hilanderas** | Que alguien responda distinto | Se callaron cuando todas estuvieron de acuerdo |

**La única licencia:** el Hilo, que une mundos sin esperar años. Todo lo demás respeta la física conocida o avisa en el dato de cada nivel.
**La línea del tiempo:** 2041 a 2084, diez temporadas. La historia completa, para leer: `HISTORIA.md`.

## 4. Voz
Frases cortas, humor seco, cariño sin sermón. Nadie explica lo que siente si lo puede hacer. Español de Colombia para todo público. Ninguna marca ajena.

## 5. Arte
Tinta gruesa, medias tintas y tres colores por temporada. Las reglas están en `ARTE.md`.

## 6. Las ediciones
| Edición | Dónde | Qué cambia |
|---|---|---|
| `web` | Página y HTML | Todo desbloqueado, un anuncio por nivel nuevo, donación |
| `libre` | Android y iPhone | Se gana jugando o se compra; un anuncio por nivel nuevo |
| `completa` | PC | Pagada, sin anuncios ni tienda |

## 7. El código
`src/` se une en orden de nombre dentro de un solo HTML.

| Archivo | Qué tiene |
|---|---|
| `00-base.js` | Azar con semilla, guardado, controles, sonido y música compuesta en vivo |
| `10-tinta.js` | Todo el dibujo: naves, trajes, planetas 3D, escenas y retratos |
| `30-datos.js` | Mundos, niveles, economía, colección y logros |
| `12` | Luz: iluminación, atmósfera y revelado final en la tarjeta gráfica, con respaldo plano |
| `31`, `32`, `36`, `38` y `39` | Historia en español, inglés, portugués, francés e italiano |
| `37-dilemas.js` | Veinte dilemas más; el francés y el italiano van en `38` y `39` |
| `33-recuerdos.js`, `34-idiomas.js` | Recuerdos y textos de menú |
| `35-siempre.js` | Sistemas procedurales, dilemas, sucesos y nombres |
| `44-mar.js`, `45-isla.js` | La fase del mar y las diez noches de «Los que se quedaron» |
| `40-vuelo.js` | Las seis fases de vuelo, su piloto automático y los nudos |
| `60-pantallas.js` | Pantallas |
| `70-principal.js` | Acciones, entradas y bucle |

**Guardado:** `localStorage`, clave `sinlimites.v1`. `une()` completa lo que falte de partidas viejas: nunca cambies el significado de un campo.
**Velocidad:** pasos fijos de 1/60 s. En un equipo lento baja la resolución; si no alcanza, el juego puede frenar un poco pero nunca se acelera.
**Seguridad:** la página prohíbe toda conexión externa y solo corre su propio código. Una partida importada se limpia antes de usarla.

## Retos, marcas y fantasma (1.4.0)
- **Reto del día:** tres vuelos de un mismo mundo, sacados de los de la campaña. La nave tiene las mismas mejoras para todos (nivel 4). La fecha o la palabra decide todo.
- **Puntos por vuelo:** 1000 por estrella, hasta 600 por rapidez (baja 4 por segundo), 10 por cristal, −120 por golpe. Cada reintento resta 250.
- **Premio:** una vez al día. No hay racha que se pierda: se cuentan días jugados, no días seguidos, y los anteriores se pueden jugar.
- **Fantasma:** el mejor vuelo propio, a lápiz. Se guarda aparte de la partida. Se apaga en Ajustes.
- **Ecos:** cada decisión de la historia vuelve una vez, en otro nivel, en boca de alguien.

## Los que se quedaron (1.5.0)
- **Qué es:** diez noches en Cayo Ceiba, de 2041 a 2086, con Cira, Nilo y las voces que llegan por la radio. Cada noche se abre al terminar su temporada; en la web, todas están abiertas.
- **Cómo se juega:** un bote con inercia. Lo que flota se amarra y va detrás; más carga, menos velocidad. En la isla se descarga y se llena el tanque.
- **Las cuatro maneras del mar:** recoger; faro (de noche, el haz muestra lo que hay); olas (de frente o de popa, nunca de lado; el ancla endereza el bote y lo frena); y remolque (una sola cosa, pesada y lejos).
- **La decisión:** qué hacer con La Terca, el bote de Cira. Vuelve en la última noche.
- **Guardado:** `S.isla = { est: {noche: estrellas}, dec: 0|1|2 }`. No cuenta para los cien niveles, ni para el rango de estrellas, ni para los anuncios.
- **El tema:** cuidar la luz de otro también es ir lejos.

## La libreta de Teo, de a dos y domingos de mar (1.6.0)
- **La libreta:** desde la temporada 7, cada clase de vuelo tiene una hoja escrita por Teo con un consejo que sí sirve en el juego. Sale al margen del nivel, vuelve cuando se pierde y se junta en el archivo. Son dieciséis y una última. Si cambias una mecánica, revisa su hoja en `src/46-libreta.js`.
- **De a dos:** una persona mueve y la otra acciona; en cada vuelo o reintento se cambian. Con dos mandos, cada uno hace solo lo suyo. El disparo deja de ser automático para que siempre haya trabajo. Se prende en Ajustes.
- **Domingos de mar:** desde 2027 el reto del domingo tiene dos salidas en bote y un ascenso. Los retos anteriores no cambian.
