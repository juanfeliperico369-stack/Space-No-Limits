# Tiendas, llaves y secretos
**Regla:** ninguna llave entra al repositorio. `.gitignore` bloquea `.p12`, `.jks`, `.keystore` y `PRIVADO/`.

| Secreto | Para qué | Quién lo tiene | Si se pierde |
|---|---|---|---|
| `space-no-limits.p12` y su clave | Firmar Android | El autor, en el archivo privado | Fuera de Play, no se puede actualizar la app instalada |
| Cuenta de Google Play | Publicar | Del autor | Recuperación de Google; usa dos pasos |
| Identificadores de AdMob | Anuncios | Del autor, por crear | Se crean otros |
| Cuenta de Steamworks | PC | Del autor, por crear | Soporte de Steam |
| Cuenta de Apple | iPhone y firma en Mac | Del autor, por crear | Soporte de Apple |
| Enlace de donación | Web | Del autor, por definir | — |

## Armar todo
~~~bash
node tools/construir.mjs        # HTML único, ediciones y sitio en dist/
node pruebas/rapida.mjs         # unos 6 segundos
ANDROID_BT=… ANDROID_JAR=… SNL_KS=…/space-no-limits.p12 SNL_KS_PASS=… BUNDLETOOL=… tools/android.sh
node tools/pc/armar.mjs win32-x64 linux-x64 darwin-arm64
node tools/todo.mjs             # todo el proyecto en un HTML
~~~
Herramientas: build‑tools 35.0.1 y plataforma 36 de Android, y bundletool 1.18.1.

## Poner los enlaces
- **Donación en el juego:** `ENLACES.donar`, al comienzo de `src/60-pantallas.js`.
- **Página:** `TIENDAS` y `DONAR`, al final de `web/index.html`.

## Conectar anuncios y compras en Android
La versión actual **no** trae redes de anuncios ni cobros: muestra avisos de otros juegos de la casa y la tienda dice que se activa al publicar. El juego ya sabe hablar con un objeto `AndroidApp`:

| El juego llama | Qué debe hacer Android |
|---|---|
| `AndroidApp.anuncio()` | Si hay anuncio cargado, mostrarlo y devolver `true`. Al cerrarse, ejecutar `SNL_anuncioListo()`. Si no hay, devolver `false` |
| `AndroidApp.comprar(sku)` | Abrir el cobro de Google. Con la compra **verificada**, ejecutar `SNL_compraLista(sku)` |

Productos: `todo`, y `nave_ID`, `traje_ID`, `estela_ID`, `filtro_ID` con los identificadores de `COSMETICOS`. Al abrir la app hay que consultar las compras anteriores y repetir `SNL_compraLista`.
Se necesita pasar a Gradle por las bibliotecas de AdMob y Play Billing, agregar el permiso de internet, pedir consentimiento donde la ley lo exija y actualizar `web/privacidad.html` y el formulario de seguridad de datos.

## Datos para la ficha
**Nombre:** Space No Limits. **Paquete:** `com.onezero.spacenolimits`. **Clase:** Aventura. **Público:** todo público; confirma con el cuestionario de cada tienda.
**Corta:** «Cien vuelos, diez mundos y una pregunta. Un cómic que se vuela.»
**Larga:** «Una isla del Caribe, tres cohetes de segunda y una niña que oye algo entre las estrellas. Despega, usa la gravedad de verdad, aterriza en hielo y levanta ciudades donde no hay aire. Descifra una lengua hecha de nudos y arma la Ceiba, la nave que se lleva a todos. Cien niveles con historia, diez mundos y expediciones sin fin. Sin cuenta y sin internet. Un anuncio por nivel nuevo; todo se gana jugando.»
**Seguridad de datos (versión actual):** no recoge ni comparte datos.
**Uso de IA:** declararlo en Steam: código, arte y textos hechos con ayuda de IA y dirección humana.
