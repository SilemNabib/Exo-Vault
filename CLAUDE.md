# Exo-Vault

Vault de Obsidian (español). Notas libres en carpetas temáticas (`BlackMouth/`, `Ingenieria-Agentica/`, …).

## Skill `teach`

Todo el output de `/teach` vive en `Aprendizaje/<tema>/`, nunca en la raíz del vault.
Cuando ejecutes `/teach`, trata `Aprendizaje/<tema>/` como el directorio de trabajo de la skill
(`MISSION.md`, `NOTES.md`, `RESOURCES.md`, `lessons/`, `reference/`, `learning-records/`, `assets/`).

- Tema actual: `Aprendizaje/TypeScript/`.
- Tema nuevo → crea `Aprendizaje/<Tema>/` y pregunta antes.

### Índice privado (artifact)

`Aprendizaje/index.html` es el índice para verlas desde el celular, publicado como artifact privado:
https://claude.ai/artifact/GwcKnD3RuzWoddFoSqX5vt

Después de crear o cambiar lecciones, referencias o el progreso con `/teach`:
1. Actualiza el array `TOPICS` de `Aprendizaje/index.html` (lección nueva, `done: true` al completarla, tema nuevo).
2. Republica con la herramienta Artifact: `file_path` = `Aprendizaje/index.html`, `url` = el enlace de arriba,
   `root` = `Aprendizaje`, y en `files` cada archivo de `<Tema>/lessons/`, `<Tema>/reference/` y `<Tema>/assets/`
   con su misma ruta relativa (p. ej. `"TypeScript/lessons/0005-x.html": "TypeScript/lessons/0005-x.html"`).
   Nunca publiques sin `url`: crearía otro enlace.
