# Instrucciones para agentes (Claude, Codex, Gemini, Antigravity, Cursor…) · Space No Limits

> **Protocolo del autor (vale para toda IA y manda sobre lo viejo): `PROTOCOLO-AUTOR.md`.** Las skills del ecosistema están en `.claude/skills/` y `.agents/skills/`; cómo instalarlas en cada IA: `docs/SKILLS-ECOSISTEMA.md`.

Lee en este orden:
1. `docs/RELEVO.md`: el prompt de relevo, las reglas del autor y el mapa del código;
2. `docs/PLAN-VIVO.md`: las fases y cada pedido con su estado;
3. la skill `space-no-limits-desarrollo` (`.claude/skills/`, copia en `.agents/skills/`).

- **Comprobar (unos 7 segundos):** `node tools/construir.mjs && node pruebas/rapida.mjs`. Las pruebas largas, solo cuando el autor las pida.
- **Ramas:** nadie sube directo a `main`. Rama y PR. Nunca `push --force`. Nunca llaves de firma en el repositorio.
- **Al terminar:** estados en el plan, una línea en `docs/BITACORA.md` y el relevo al día.
