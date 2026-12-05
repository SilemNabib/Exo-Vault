---
name: uh-generator
description: Genera, amplía o parte el índice de historias (docs/stories.md) a partir de docs/specs.md y docs/qa.md.
disable-model-invocation: true
argument-hint: "[incremento a añadir | partir HU-xx | vacío = MVP o desbloqueo]"
---

# /uh-generator

Petición: $ARGUMENTS

El entregable es `docs/stories.md`: **una fila por historia**. El detalle (criterios, tablas, endpoints, pruebas) nace en `/uh-definer`, con el código y el revisor delante; escrito antes, infla las historias.

## Entradas

- `docs/specs.md`, completo: requisitos con ID (`MVP-XXX-NN`), flujos, fuera de alcance y condiciones de aceptación. Si falta, para y dilo.
- `docs/qa.md`, completo: preguntas agrupadas por sección (§n). Toda la que no lleva `[x]` está abierta, tenga casilla o no.
- Si existen: `docs/stories.md`, `AGENTS.md`, el documento de arquitectura o stack y el código, para saber qué patrones hay y qué infraestructura hace falta.

## Modo

| `docs/stories.md` | Petición | Modo |
|---|---|---|
| no existe | vacía | **MVP** |
| no existe | con texto | Pregunta si se genera primero el MVP |
| existe sin la tabla del formato | cualquiera | Para y pregunta si se convierte, guardando antes el original como `docs/stories-anterior.md` |
| existe | `partir HU-xx`, con corte propuesto o sin él | **Partir** |
| existe | otro texto | **Incremento** |
| existe | vacía | **Desbloqueo**; si no hay nada que desbloquear, pregunta qué incremento se quiere |

## Reglas de una fila

1. **Cada historia es un corte vertical:** entrega un resultado observable y su título lo dice en lenguaje del negocio ("El usuario archiva un proyecto", en vez de "Tabla projects y endpoint"). Si el título necesita "y", probablemente son dos. Solo son técnicas el walking skeleton, los spikes y la infraestructura sin la que nada funciona.
2. **Trazabilidad.** La columna Spec cita los IDs completos que cubre la historia, o la sección si el requisito no tiene ID (`§3 trazabilidad`). Si cubre solo una parte, la nombra: `MVP-XXX-01 (editar)`. Un spike cita la pregunta que responde (`qa §1 <pregunta>`); las demás historias técnicas, `técnica`.
3. **Tipo.** Según la leyenda del formato, comparando con el código y con las filas anteriores.
4. **Tamaño.** Una fila da para 3–5 criterios, los que exige `/uh-definer` (los spikes no tienen mínimo). Si calculas más, proponla ya partida en cortes más finos: camino feliz → errores y validaciones → casos especiales; regla o cálculo comprobable por sí solo → interfaz; o un spike antes. Si calculas menos, fúndela con la fila que la necesita.
5. **Preguntas abiertas.** La columna QA cita cada pregunta abierta de la que depende la historia, con sección y nombre (`⚠ §4 Zona horaria`), porque una misma sección mezcla preguntas resueltas y abiertas.
6. **Estado inicial.** `bloqueada` si cumple la definición de la leyenda; si no, `pendiente`. Un spike nace siempre `pendiente`, y la historia que espera su respuesta depende de él.

## Orden

El orden de las filas es el orden de construcción, y toda dependencia apunta a una fila anterior. Los IDs son permanentes, incluidos los de filas pospuestas o descartadas: una fila nueva toma el siguiente ID libre y se inserta donde le toca.

1. Walking skeleton y, en fila aparte, CI y despliegue (lo que no exista ya).
2. Base de la que todo depende: autenticación, roles, permisos.
3. **Riesgo temprano.** Integraciones externas o supuestos no verificados (p. ej. un proveedor de pagos) van pronto, con un **spike** si `qa.md` tiene dudas técnicas abiertas sobre ellos. Un spike al final deja todo lo anterior construido sobre supuestos.
4. **Patrón nuevo antes que sus repeticiones, y en su versión más simple.** La primera historia de cada patrón es la que se copiará; elige la instancia más sencilla (el CRUD con menos campos, el cálculo con menos casos).
5. Lo antes posible, un recorrido de punta a punta demostrable al cliente.
6. Después, por valor para el negocio.

## Pasos

### 1. Prepara las filas según el modo

**MVP.** Agrupa los requisitos por resultado observable y propón una historia por resultado. Iteración `MVP`.

**Incremento.** Iteración `Inc-1`, `Inc-2`…
- *Alcance:* todo lo pedido corresponde a un requisito de `specs.md`; una línea de *Fuera del MVP* no cuenta. Si algo no corresponde, **para** y di qué requisito hay que añadir primero.
- Si cambia una historia `hecha`, crea una nueva ("Cambiar X para…"). Si está `en curso`, pregunta. Si está en otro estado, actualiza su fila y devuélvela a su estado inicial: su `hu-xx.md`, si existe, quedó desactualizado.

**Partir HU-xx.** Si está `hecha`, para: lo que falte es un incremento. Si está `en curso`, pregunta. En otro caso:
- Parte del corte propuesto, si la petición lo trae. La original conserva su ID con el camino feliz (ajusta título y Spec) y vuelve a su estado inicial. Las demás partes son filas nuevas justo debajo, con la misma iteración.
- En cada fila que dependía de ella, `Depende de` pasa a citar las partes que de verdad necesita.

**Desbloqueo** (también en incremento y partir; como modo propio, pasa directo al paso 4). En cada fila sin empezar, quita de QA las preguntas ya `[x]`. Propón devolver a su estado inicial las `bloqueada` a las que ya no bloquea ninguna pregunta y las `pospuesta` cuyo motivo ya no existe.

### 2. Simplifica

Sobre las filas propuestas, propón eliminar lo que el spec no exige y dejar `pospuesta` lo que no sea imprescindible para el criterio de cierre del spec.

### 3. Comprueba la cobertura (muéstrala; no va al archivo)

El alcance es todo el MVP, los requisitos del incremento o lo que cubría la historia partida. Comprueba con un script lo contable: IDs y sus partes, pasos de los flujos y dependencias. Está completa cuando:
- cada ID, flujo, condición de aceptación y obligación sin ID (p. ej. un principio de alcance) está, con todas sus partes, en alguna fila o en una lista *sin cubrir*;
- cada pregunta abierta de ese alcance está en alguna fila o en una lista *sin fila*, señalando las que puedan esconder un requisito;
- cada fila tiene llena la columna Spec;
- cada dependencia apunta a una fila anterior.

### 4. Presenta y espera aprobación

En un solo mensaje: las preguntas de `qa.md` que bloquean o afectan a las filas, las respuestas que contradicen al spec (con el cambio que necesita `specs.md`), la tabla, lo que partiste o fusionaste por tamaño y la cobertura. Aplica los ajustes del usuario y repite el paso 3; si aparece un hueco, vuelve a presentarlo.

### 5. Escribe `docs/stories.md`

Con la aprobación del usuario y el formato de abajo. Si el archivo ya existía, cambia solo las filas aprobadas.

## Formato de `docs/stories.md`

```markdown
# Historias

Fuente: `specs.md` · `qa.md`. El detalle de cada historia está en `docs/stories/hu-xx.md` (lo crea /uh-definer).

## Supuestos globales
<!-- Decisiones que aplican a todas las historias y no están en el spec. Si se vuelven convención técnica, pasan a AGENTS.md. -->
- <supuesto>

## Índice

| ID | Historia | Spec | QA | Tipo | Depende de | Iteración | Estado |
|---|---|---|---|---|---|---|---|
| HU-01 | <resultado observable> | MVP-XXX-01, §3 <tema> | | PN | — | MVP | pendiente |
| HU-02 | <duda que despeja el spike> | qa §1 <pregunta> | | SP | HU-01 | MVP | pendiente |
| HU-03 | <resultado observable> | MVP-XXX-02 | ⚠ §1 <pregunta> | RN | HU-02 | MVP | bloqueada |

## Leyenda

**Tipo**
- **PN · patrón nuevo**: primera vez que aparece algo (primer CRUD, primera tarea programada, primera integración).
- **RN · regla nueva**: reutiliza patrones, pero trae lógica de negocio, estados, permisos o cálculos nuevos.
- **RP · repite patrón**: casi igual a algo que ya existe (p. ej. el 4.º formulario).
- **SP · spike**: despeja una duda técnica de `qa.md` probándola (las de negocio las responde el cliente). Entrega la respuesta escrita en `qa.md`, marcada `[x]`.

**Estado:** pendiente · definida · lista · en curso · hecha · bloqueada · pospuesta (motivo) · descartada (motivo)
- **en curso** y **hecha**: los pone quien implementa, al empezar y al cerrar. Al cerrar, las *Convenciones que nacen aquí* de la historia pasan a `AGENTS.md`.
- **bloqueada**: la respuesta a una pregunta abierta de su columna QA cambiaría su título o la eliminaría. Si solo cambia un detalle, no bloquea: se decide al definirla.

**Fuentes:** si una respuesta `[x]` de `qa.md` contradice al spec, manda la respuesta.
```
