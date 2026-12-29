# Qué es el archivo privado
`Space-No-Limits-PRIVADO.zip` se le entrega **solo al autor** y nunca entra a un repositorio.

| Dentro | Qué es |
|---|---|
| `space-no-limits.p12` | La llave que firma la app de Android. Quien la tenga puede hacer una versión que pase por la oficial |
| `clave.txt` | La contraseña de esa llave |
| `LEEME.txt` | Este mismo aviso, corto |

**Qué hacer hoy:** guárdalo en dos lugares que no dependan uno del otro, por ejemplo una memoria USB y un gestor de contraseñas. No lo mandes por chat ni lo subas a GitHub.
**En Google Play:** activa *Play App Signing* y sube esta llave o úsala como llave de carga. Si se pierde la de carga, Google permite cambiarla.

## Para pasar el repositorio a privado
1. GitHub → `Space-No-Limits` → Settings → General → *Change repository visibility*.
2. Con plan gratuito, la página de GitHub deja de verse al volverlo privado. Para mantenerla, crea un repositorio público solo con `dist/sitio`.
3. Lo público: página, HTML web y APK. Lo privado: código, documentos de negocio y relevo.
