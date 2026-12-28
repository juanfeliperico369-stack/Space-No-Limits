# Skills
La propia es `space-no-limits-desarrollo`: está en `.claude/skills/` y su copia en `.agents/skills/`.

| IA | Cómo la usa |
|---|---|
| Claude Code | La carga sola desde `.claude/skills/`. También `/space-no-limits-desarrollo` |
| Codex, Gemini CLI, Antigravity, Cursor | La leen en `.agents/skills/`. Si no la toman solas: «lee `.agents/skills/space-no-limits-desarrollo/SKILL.md` y síguela» |
| Un chat sin repositorio | Pega el contenido de `SKILL.md` y sube `Space-No-Limits-TODO.html` |

Las del ecosistema se explican en `SKILLS-ECOSISTEMA.md`. Las que más sirven aquí: `protocolo-autor`, `motor-city-diseno-ui`, `motor-city-web-moderna` y `motor-city-qa-playwright`.
**Repartir un cambio:** edita la de `.claude/skills/` y corre `node herramientas/kit-ecosistema.mjs` en `motorcity`.
