---
name: uh-definer
description: Escribe el detalle de una historia (docs/stories/hu-xx.md) justo antes de implementarla y la pasa por agent-uh-reviewer hasta dejarla lista.
disable-model-invocation: true
argument-hint: "<HU-xx>"
---

# /uh-definer

Historia (una por ejecución): $ARGUMENTS

Objetivo: **el detalle justo.** Especifica solo lo nuevo; lo que ya resuelven el spec, la arquitectura, `AGENTS.md` o el código se referencia, no se repite.

## 1. Precondiciones (si alguna falla, para y explica)

- La historia existe en `docs/stories.md` y su estado es `pendiente`, `definida` si se retoma, o `bloqueada` si la pregunta que la bloqueaba ya está `[x]` en `qa.md` (quítala de su columna QA).
- **Justo a tiempo:** todas sus dependencias están `hecha`, salvo que la historia sea un spike (SP). Si el usuario insiste en definirla antes, avísale de que el detalle se escribirá sin el código y márcalo en la sección *Verificar al empezar*.
- Ninguna pregunta de su columna QA que la bloquee (según la leyenda de `stories.md`) sigue abierta. Si hay alguna, muéstrala y para.

## 2. Contexto (lee solo esto)

- Su fila y la leyenda en `docs/stories.md`.
- De `docs/specs.md`, solo los requisitos y secciones que cita la fila, más los principios de alcance.
- De `docs/qa.md`, solo las secciones que cita la fila.
- `AGENTS.md` y el documento de arquitectura o stack, si existen.
- **El código**, sobre todo el de sus dependencias y el del patrón que copiará. El código manda sobre los `hu-xx.md` anteriores, que pueden haber quedado desactualizados.

## 3. Confirma el tipo

Clasifica la historia con la leyenda de `docs/stories.md`, comparándola con lo que ya existe en el código. Si es RP, identifica qué copia: historia y módulo.

Si el tipo no coincide con el del índice, dilo en el paso 6.

## 4. Borrador → `docs/stories/hu-xx.md`

Si el archivo ya existe, parte de él y contrasta cada línea con la fila y el código actuales.

```markdown
# HU-xx · <título del índice>
Antes de implementar, lee su fila y la leyenda en `docs/stories.md` (requisitos, dependencias y estados).
Copia: <HU-yy · ruta, o —>

## Decisiones
- <decisión> — <por qué / qué alternativa se descarta>

## Criterios
1. <situación, con sus condiciones de partida> → <resultado observable>

## Convenciones que nacen aquí
- <regla> (ejemplo: <ruta o elemento de esta historia>)

## Fuera
- <exclusión> (<dónde se cubre: HU-zz, aunque esté pospuesta, o qa §n>)

## Verificar al empezar
- <supuesto técnico no comprobado>
```

Reglas del borrador:
- **Decisiones:** solo las que pasan la prueba de las dos decisiones, es decir, dos implementadores razonables elegirían distinto y la diferencia importa. Los archivos, funciones y componentes son del plan de la implementación, salvo que sean una decisión con alternativa.
- **Criterios:** 3–5, cada uno comprobable con una prueba automática o manual. Incluye al menos un caso de error o permiso. Los nombres de archivos de prueba no son criterios. En SP, los criterios son la pregunta y la evidencia que la da por respondida, sin mínimo.
- **Convenciones que nacen aquí:** reglas que aplican más allá de esta historia, normalmente solo en PN. Se quedan aquí hasta el cierre de la historia, cuando el código demostró que funcionan.
- **Fuera:** lo que alguien podría asumir que entra. Señala dónde se resuelve; si nada lo cubre, propón `/uh-generator <lo que falta>` en el paso 6.
- **Verificar al empezar:** opcional. Omite la sección si está vacía.
- Lo que no puedas deducir márcalo `[DECIDIR: pregunta — A: opción / B: opción y qué líneas cambia]`. El resto del borrador asume A.
- Extensión orientativa: RP y SP ~10 líneas, RN 15–25, PN 25–40. Si un PN se pasa mucho, probablemente hay que partirlo.

Guarda el borrador y, en el índice, marca la historia `definida` y actualiza su tipo y sus dependencias si cambiaron: el revisor los lee de ahí.

## 5. Revisión · ronda 1

Lanza el agente `agent-uh-reviewer` pasándole solo la ruta del archivo: su valor es el contexto limpio.

## 6. Un solo lote para el usuario

**Si el veredicto es PARTIR o SUBIR AL SPEC**, presenta solo el hallazgo que lo causa y su salida, y para. Si el usuario lo rechaza, anótalo como rechazado y sigue con el lote.
- **PARTIR**: la historia vuelve a `pendiente`. Da el comando con el corte del revisor: `/uh-generator partir HU-xx en: 1) … 2) …`.
- **SUBIR AL SPEC**: propón la pregunta para `qa.md`. Cuando el usuario la apruebe, añádela allí, cítala en la columna QA y deja la historia `bloqueada`.

**En otro caso**, preséntale en un único mensaje:
1. Veredicto y tipo según el revisor.
2. **Preguntas para decidir**: tus `[DECIDIR]` más las preguntas del revisor, sin duplicados, cada una con sus opciones y qué cambia con cada una.
3. **Ajustes propuestos** del revisor (R1, R2…), con el texto listo.

El usuario responde las preguntas y acepta o rechaza los ajustes. Aplica lo aprobado y además:
- Anota los hallazgos rechazados en la historia, con su categoría y de qué tratan, para que la retro los entienda: `<!-- revisor rechazados: R3 SOBRA <qué>; R5 FALTA <qué> -->`.
- Si una respuesta cierra una pregunta de `qa.md`, escríbela allí, márcala `[x]` y quítala de la columna QA.
- Pasa a *Verificar al empezar* lo *No comprobado* del revisor que siga aplicando.

## 7. Ronda 2 (solo si hace falta; es la última)

- Si las respuestas del usuario **cambiaron o añadieron decisiones**, lanza `agent-uh-reviewer` con `ronda 2` y los hallazgos anteriores, y trata su respuesta como en el paso 6.
- Si solo se aplicaron ajustes mecánicos (sobrantes, criterios, mover), pasa al cierre.

## 8. Cierre

- Cuando no queda ningún `[DECIDIR]` y cada hallazgo está aplicado o anotado como rechazado, marca la historia `lista` en `docs/stories.md`.
- Si la revisión cambió el tipo o las dependencias, actualízalos en el índice.
- Resume en 3 líneas qué quedó decidido y sugiere pasar a la implementación.
