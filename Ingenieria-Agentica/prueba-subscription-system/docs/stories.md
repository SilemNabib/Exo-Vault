# Historias

Fuente: `specs.md` · `qa.md`. El detalle de cada historia está en `docs/stories/hu-xx.md` (lo crea /uh-definer).

## Supuestos globales
<!-- Decisiones que aplican a todas las historias y no están en el spec. Si se vuelven convención técnica, pasan a AGENTS.md. -->

## Índice

| ID | Historia | Spec | QA | Tipo | Depende de | Iteración | Estado |
|---|---|---|---|---|---|---|---|
| HU-01 | Un comando levanta la aplicación y muestra en pantalla un dato guardado | técnica |  | PN | — | MVP | definida |
| HU-02 | Solo un administrador entra al área de administración | §4 Administrador | ⚠ §10 Usuarios y acceso | PN | HU-01 | MVP | pendiente |
| HU-03 | ¿Qué informa Wompi de un pago por enlace: confirmación, costo, avisos perdidos? | qa §2 ¿De dónde sale el costo transaccional?, qa §6 Webhooks perdidos |  | SP | — | MVP | pendiente |
| HU-04 | ¿Puede un pago de Wompi llegar a la cuenta de un socio? | qa §1 ¿Cómo llega el dinero a la cuenta de un socio?, §10 Wompi y receptores distintos |  | SP | HU-03 | MVP | pendiente |
| HU-05 | ¿Qué medios admiten cargo recurrente y qué pasa si falla o cambia el receptor? | qa §1 ¿Cómo funciona la recurrencia?, qa §1 ¿Qué pasa con la autorización de débito si cambia el receptor?, §10 Recurrencia |  | SP | HU-03 | MVP | pendiente |
| HU-06 | El admin mantiene el catálogo de productos con su precio mensual | MVP-CAT-01 | ⚠ §2 Redondeo y unidades | PN | HU-02 | MVP | pendiente |
| HU-07 | El admin mantiene el registro de clientes | MVP-CLI-01, MVP-CLI-02, MVP-CON-01 (listado de clientes) | ⚠ §7 Identificación del cliente | RP | HU-06 | MVP | pendiente |
| HU-08 | El admin da de alta una suscripción directa con su precio contratado | MVP-SUS-01, MVP-SUS-02 (precio y fecha), MVP-SUS-05 (fecha por defecto), MVP-CAT-03, MVP-CAT-04, §3 La suscripción es la unidad comercial básica, §3 Precio de catálogo ≠ precio contratado, §9.1, Flujo A (1-2), Flujo B (1-3) | ⚠ Observaciones: "fecha del ciclo" y "fecha del próximo cobro" | RN | HU-06, HU-07 | MVP | pendiente |
| HU-09 | Cada periodo nace una sola mensualidad por suscripción | MVP-SUS-03, MVP-SUS-04, Flujo B (6), Flujo C (1, 5) | ⚠ §2 Impuestos, ⚠ §10 Procesos programados | PN | HU-08 | MVP | pendiente |
| HU-10 | El admin ve el estado de cada mensualidad de una suscripción | MVP-PAG-03 (pendiente, pagado, vencido), MVP-PAG-07 (gracia de 3 días), Flujo D (2) |  | RN | HU-09 | MVP | pendiente |
| HU-11 | El admin registra un pago manual que salda la mensualidad más antigua | MVP-PAG-04 (pago manual), MVP-PAG-10, §9.4, Flujo C (2-3) | ⚠ §6 Sin abonos parciales | PN | HU-10 | MVP | pendiente |
| HU-12 | Un pago manual salda varias mensualidades completas, de la más antigua a la más nueva | MVP-PAG-11 (meses completos, primero los más antiguos) | ⚠ §6 Sin abonos parciales | RN | HU-11 | MVP | pendiente |
| HU-13 | El admin cambia el estado de una suscripción | MVP-SUS-07 (estados y control), MVP-CON-01 (suscripciones y su estado), §9.9 | ⚠ §5 Suspensión del servicio real | RN | HU-08 | MVP | pendiente |
| HU-14 | El primer pago activa la suscripción | MVP-SUS-07 (salir de pendiente) |  | RN | HU-11, HU-13 | MVP | pendiente |
| HU-15 | Una suscripción suspendida o cancelada deja de generar mensualidades | MVP-PAG-08, Flujo D (4) |  | RN | HU-09, HU-13 | MVP | pendiente |
| HU-16 | Un cobro en un día inexistente pasa al último del mes | MVP-SUS-06 |  | RN | HU-09 | MVP | pendiente |
| HU-17 | El admin mantiene el registro de socios | MVP-SOC-01, MVP-SOC-08 (cuenta del socio) | ⚠ §1 ¿Qué es exactamente la "cuenta receptora"?, ⚠ §7 Datos de socios | RP | HU-07 | MVP | pendiente |
| HU-41 | El admin mantiene la cuenta receptora de la agencia | MVP-SOC-08 (cuenta de la agencia) | ⚠ §1 ¿Qué es exactamente la "cuenta receptora"? | RP | HU-17 | MVP | bloqueada |
| HU-18 | El admin registra el acuerdo con un socio en una suscripción | MVP-SOC-02, MVP-SOC-03, MVP-SOC-04 (registrar), MVP-SOC-05 (registrar), MVP-SUS-02 (socio, comisión y receptor), §9.2, Flujo A (3-4), Flujo B (4) | ⚠ §3 ¿Puede haber más de un socio por suscripción? | RN | HU-08, HU-17 | MVP | pendiente |
| HU-19 | Cada pago conserva cuánto corresponde a la agencia y al socio | MVP-SOC-06 (comisión e ingreso), MVP-PAG-05 (valor, receptor, comisión e importe), §7 reglas de cálculo, §3 Recaudo ≠ participación económica, §9.3, Flujo C (4) | ⚠ §2 Impuestos, ⚠ §3 Socio inactivo, ⚠ §3 Comisión con pago tardío | RN | HU-11, HU-18 | MVP | pendiente |
| HU-20 | La comisión temporal o única deja de aplicarse cuando se agota | MVP-SOC-04 (aplicar) | ⚠ §3 ¿Cuándo se cuenta una mensualidad | RN | HU-19 | MVP | pendiente |
| HU-21 | El admin cambia la comisión o el receptor sin alterar pagos confirmados | MVP-SOC-07 |  | RN | HU-19 | MVP | pendiente |
| HU-22 | El admin ve quién recibió cada pago y su reparto | MVP-CON-03, §5.3 Regla clave, §3 Sin dispersión de comisiones, §9.5, §9.6 |  | RP | HU-19 | MVP | pendiente |
| HU-23 | El admin consulta quién cambió los términos de una suscripción | MVP-CON-05 (cambios comerciales), §3 Trazabilidad mínima | ⚠ §10 Usuarios y acceso | PN | HU-13, HU-21 | MVP | pendiente |
| HU-24 | El admin ve por separado las suscripciones y los cobros de un cliente | MVP-CLI-03, MVP-CLI-04, §9.8 |  | RP | HU-10 | MVP | pendiente |
| HU-25 | El admin encuentra cobros por cliente, producto, periodo y vencimiento | MVP-CON-02, MVP-PAG-07 (aviso al vencer la gracia), Flujo D (3) | ⚠ §8 Aviso a la agencia al terminar la gracia | RN | HU-11 | MVP | pendiente |
| HU-26 | El admin ve el recaudo confirmado y las comisiones acumuladas | MVP-CON-04, §3 Una única vista administrativa |  | RN | HU-19 | MVP | pendiente |
| HU-27 | El admin incorpora un cliente actual con la deuda que arrastra | MVP-SUS-08 (condiciones y deuda), Flujo A (5-6), §9.7, §10 Cuentas y migración | ⚠ §9 Saldos iniciales, ⚠ §9 Volumen, ⚠ §9 Fecha de corte, ⚠ §3 Clientes migrados, ⚠ Observaciones: "fecha del ciclo" y "fecha del próximo cobro" | RN | HU-12, HU-20 | MVP | bloqueada |
| HU-42 | El admin incorpora un cliente actual con los meses que ya pagó | MVP-SUS-08 (anticipos), Flujo A (5) | ⚠ §6 Anticipos, ⚠ §9 Saldos iniciales | RN | HU-27 | MVP | bloqueada |
| HU-28 | El cliente paga una mensualidad por enlace de Wompi | MVP-PAG-01, MVP-PAG-02 (enlace), §9.10, Flujo B (5), Flujo C (2) | ⚠ §6 Enlace de pago | PN | HU-03, HU-11 | MVP | bloqueada |
| HU-29 | Un pago rechazado por Wompi deja la mensualidad abierta como fallida | MVP-PAG-03 (fallido), Flujo D (1) |  | RN | HU-28 | MVP | pendiente |
| HU-30 | Un aviso de Wompi repetido o perdido no duplica ni pierde un pago | MVP-PAG-04 (pago por Wompi), MVP-CON-05 (pagos de Wompi) | ⚠ §6 Webhooks perdidos, ⚠ §6 Pago manual registrado y pago por Wompi, ⚠ §5 Pago que llega a una suscripción cancelada o suspendida | RN | HU-03, HU-28 | MVP | pendiente |
| HU-31 | El pago por Wompi guarda su costo, a cargo de la agencia | MVP-PAG-05 (costo), MVP-PAG-06 (costo), MVP-SOC-06 (costo) | ⚠ §2 ¿De dónde sale el costo transaccional?, ⚠ §2 Costo de pasarela cuando recibe el socio | RN | HU-03, HU-19, HU-28 | MVP | bloqueada |
| HU-32 | El pago por Wompi llega a la cuenta del socio receptor | MVP-SOC-05 (recibir por Wompi), MVP-SOC-08 (aplicar cambios a cobros) | ⚠ §1 ¿Cómo llega el dinero a la cuenta de un socio?, ⚠ §1 ¿Qué es exactamente la "cuenta receptora"? | RN | HU-04, HU-18, HU-28 | MVP | bloqueada |
| HU-33 | El cliente autoriza un cargo mensual automático | MVP-PAG-02 (cargo autorizado), MVP-SUS-02 (modalidad de pago), Flujo B (5) | ⚠ §1 ¿Cómo funciona la recurrencia?, ⚠ §1 ¿Qué pasa con la autorización de débito si cambia el receptor?, ⚠ §7 Habeas data | PN | HU-05, HU-28 | MVP | bloqueada |
| HU-34 | El cliente recibe por WhatsApp los avisos de cobro | MVP-PAG-12 (WhatsApp), Flujo D (1) | ⚠ §8 WhatsApp, ⚠ §8 ¿Quién aparece como remitente | PN | HU-11 | MVP | bloqueada |
| HU-35 | Al saldar toda la deuda se reactiva la suscripción suspendida | MVP-PAG-09, Flujo D (5) | ⚠ §5 Suspensión manual frente a bloqueo administrativo, ⚠ Observaciones: "reactivar automáticamente" y "puede reactivarse" | RN | HU-12, HU-15 | MVP | bloqueada |
| HU-36 | El admin retira un producto del catálogo | MVP-CAT-02 |  | RN | HU-06, HU-08 | MVP | pospuesta (no hace falta para cobrar) |
| HU-37 | El admin aplica un descuento a una suscripción | MVP-SUS-02 (descuento), MVP-PAG-05 (descuento), MVP-PAG-06 (descuento), MVP-SOC-06 (descuento), §7 advertencia de resultado desfavorable | ⚠ §2 Descuentos, ⚠ §2 Atribución negativa | RN | HU-19 | MVP | pospuesta (el precio contratado cubre los acuerdos actuales) |
| HU-38 | El admin cambia la fecha del ciclo sin cobro doble | MVP-SUS-05 (modificarla) |  | RN | HU-09 | MVP | pospuesta (la fecha ya se elige al dar de alta) |
| HU-39 | El cliente paga meses por adelantado | MVP-PAG-11 (anticipos) | ⚠ §6 Anticipos | RN | HU-12 | MVP | pospuesta (no hace falta para cobrar lo vencido) |
| HU-40 | El cliente recibe por correo los avisos de cobro | MVP-PAG-12 (correo) | ⚠ §8 Correo | PN | HU-34 | MVP | pospuesta (un canal basta para empezar) |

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
