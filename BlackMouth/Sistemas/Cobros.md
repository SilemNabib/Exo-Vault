# Cobros

Parte de [[BlackMouth]]. Sistema interno. **Es el centro de los demás sistemas.**

- **Propósito:** centralizar clientes, catálogo, socios y suscripciones; generar las mensualidades y registrar los pagos.
- **Objetivo del MVP:** que el cliente pague su suscripción sin tener que enviarnos el pago. El sistema revisa qué cobros están pendientes y los intenta cobrar automáticamente con Wompi. Si Wompi no lo permite, se evalúa otra pasarela.
- **Para quién:** solo el administrador de BlackMouth. Ni los clientes ni los socios tienen acceso.
- **Responsable:** Silem.
- **Estado:** MVP en desarrollo, con 11 de 15 historias hechas (diciembre de 2026).
- **Proveedor de pagos:** Wompi (todavía sin integrar).
- **Repositorio:** `subscription-system`. El detalle vive en `docs/specs.md`, `docs/stories.md` y `docs/qa.md`. Hay una versión anterior en [specs.md](../../Ingenieria-Agentica/prueba-subscription-system/docs/specs.md).

## Qué no es

No es un ERP ni un sistema contable, y no transfiere dinero entre la agencia y los socios: solo registra a quién le corresponde cada parte.

## Modelo en una línea por concepto

- **Suscripción:** la unidad comercial. Un cliente puede tener varias y sus cobros nunca se mezclan. Guarda su propio precio contratado, el día del ciclo, el socio, la comisión, la duración de la comisión y quién recibe el pago completo.
- **Mensualidad:** se genera cada día con pg_cron. Puede estar pendiente o pagada. Pasa a vencida cuando superan los días de gracia (3 por defecto), y esa condición se calcula, no se guarda.
- **Pago:** siempre de una mensualidad completa, empezando por la más antigua. Al confirmarlo se congelan el receptor y el reparto.
- **Estados de la suscripción:** pendiente, activa, suspendida y cancelada. **Se cambian a mano.** Si está suspendida o cancelada, no se generan mensualidades.

## Alcance para dar el módulo por terminado

**Criterio de cierre:** un cliente con tarjeta o Nequi registrada paga su mensualidad el día que vence sin que nadie de BlackMouth intervenga. Si el cobro falla, el administrador lo ve y el sistema lo reintenta. El pago manual sigue funcionando y nunca se cobra dos veces la misma mensualidad.

### Lo que falta, en dos entregas

**Entrega A: cobro automático (la que cierra el módulo)**

| # | Pieza | Por qué es necesaria |
|---|---|---|
| A1 | Spike de Wompi (historia 14) | Sin él no se sabe qué se puede construir |
| A2 | Acceso del cliente | El cliente necesita entrar para registrar su medio de pago |
| A3 | Vista del cliente: sus suscripciones y lo que debe | Para que sepa qué se le va a cobrar antes de autorizarlo |
| A4 | Registrar, cambiar y quitar la tarjeta o el Nequi | Es el corazón del cobro automático |
| A5 | Evidencia de la autorización | Wompi pide aceptar la política y el tratamiento de datos, y la Ley 1581 exige guardar cuándo y qué aceptó el cliente |
| A6 | Job de cobro con reintentos y estado «fallido» | Intenta cobrar las mensualidades vencidas de quien tiene medio de pago |
| A7 | Webhook y conciliación | Registra el resultado con el RPC que ya existe y recupera los avisos que Wompi no entregó |
| A8 | Choque entre pago manual y automático | Si el admin registra un pago manual, el job no debe cobrar esa mensualidad |
| A9 | Pago por enlace | Para quien paga con PSE o Bancolombia, que no se pueden guardar, y como respaldo cuando falla el cobro automático |
| A10 | Avisos por correo | Cobro exitoso, cobro fallido y enlace de pago |
| A11 | Cobro con socio receptor | Cuando el socio recibe el pago completo, el cobro sale de **su** cuenta de comercio en Wompi |

La entrega A es **el mínimo para empezar a cobrarles a los clientes ya**: alcance cerrado el 1 de diciembre de 2026.

**Entrega B: futuro (fuera del módulo actual)**

- Reportes: total del mes, ingresos por producto o por socio y cosas similares.
- Reportes más completos para el cliente: historial y próximos cobros, más allá de lo que debe hoy.
- Opciones de pago para el cliente: adelantar mensualidades y cosas de ese estilo.

### Lo que implica lo que subió a la entrega A

- **Pago por enlace:** el spike debe confirmar que un enlace de un solo uso se puede atar a una mensualidad y desactivar si antes llega un pago manual (pregunta 1 de la historia 14).
- **Correo:** elegir un proveedor y configurar SPF y DKIM en el dominio de BlackMouth. Decidir quién aparece como remitente cuando el receptor es un socio.
- **Socio receptor:**
  - Cada socio receptor necesita su propia cuenta de comercio en Wompi.
  - El sistema guarda sus llaves privadas y su secreto de eventos cifrados (por ejemplo, en Supabase Vault), nunca en texto plano.
  - La página donde el cliente registra su tarjeta usa la llave pública **del receptor** de esa suscripción.
  - Si cambia el receptor, la tarjeta guardada deja de servir: el cliente la tiene que registrar de nuevo, y mientras tanto la suscripción queda como «requiere nueva autorización».
  - El webhook recibe eventos de varias cuentas y debe verificar cada uno con el secreto de la cuenta que corresponda.
  - Un socio sin cuenta de comercio solo puede ser receptor con pago manual.
- **Orden sugerido:** con estas tres piezas, el módulo difícilmente cabe en una o dos semanas. Todo es parte del mínimo, pero conviene construirlo en este orden: primero A1–A8 con la agencia como receptora (con eso ya se cobra), y después A9–A11.

### Decisiones que hay que tomar antes de cobrar dinero real
- **IVA:** ¿el precio contratado ya lo incluye? Define el monto que se le cobra a la tarjeta.
- **Política de reintentos:** cuántas veces y cada cuánto, y si se sigue intentando durante los días de gracia.
- **Acceso del cliente:** el usuario se vincula al **cliente**, no a la suscripción, porque un cliente puede tener varias. Para entrar se recomienda un enlace o código por correo, sin contraseña.
- **Sandbox y producción:** dos ambientes separados, con las llaves fuera del repositorio.

### Fuera del módulo

Lo de la entrega B, además de dashboards, facturación electrónica, portal para socios y descuentos. **Quién factura** cuando el socio recibe el pago completo sigue siendo una pregunta contable (`qa.md` §7): no bloquea el código, pero sí cobrar en nombre de un socio. Tampoco entra ocultar productos por falta de pago: eso se diseña con [[Conoce-Mas]].

## Avance del MVP

| Bloque | Historias | Estado |
|---|---|---|
| Base: admin, catálogo, clientes, socios | 1–4 | Hecho |
| Suscripciones: directa, con socio, estados, historial de cambios | 5–8 | Hecho |
| Mensualidades: generación diaria y consulta | 9–10 | Hecho |
| Pago manual | 11 | Hecho |
| Listado de cobros con totales | 12 | En curso (`feat/historia-12-listado-cobros`) |
| Migrar clientes actuales | 13 | Pospuesta |
| Spike de Wompi en sandbox | 14 | Espera las llaves de sandbox |
| Aviso de cobro por WhatsApp (`wa.me`) | 15 | Pendiente |

## Cobro automático con Wompi

### Lo que confirma la documentación de Wompi

Revisé [la documentación de fuentes de pago](https://docs.wompi.co/docs/colombia/fuentes-de-pago) el 1 de diciembre de 2026. Wompi permite cobrar sin que el cliente esté presente:

1. El cliente registra **una sola vez** su tarjeta o su cuenta Nequi. Con Nequi, además, acepta la suscripción en su celular.
2. Con la llave privada, nuestro backend crea una **fuente de pago** (`payment_source_id`). Para hacerlo, el cliente debe haber aceptado la política de privacidad y el tratamiento de datos.
3. Cada vez que hay un cobro, el backend crea una transacción con ese `payment_source_id`. No necesita al cliente.
4. Wompi **no programa** los cobros. El calendario y los reintentos son nuestros, como ya decía `docs/qa.md`.

Medios que se pueden guardar: **tarjeta y Nequi**. Los demás (PSE, Bancolombia) no se pueden guardar y requieren un enlace de pago en cada mensualidad.

### Cómo encaja en lo que ya existe

```mermaid
flowchart LR
    R[Cliente registra tarjeta o Nequi] --> F[(Fuente de pago)]
    G[pg_cron genera la mensualidad<br/>historia 9] --> X[pg_cron intenta el cobro<br/>nuevo]
    F --> X
    X -->|transacción| W[Wompi]
    W -->|webhook| P[Registrar el pago<br/>RPC idempotente de la historia 11]
    W -->|rechazado| RE[Reintento y aviso<br/>historia 15]
```

Casi todo ya está construido: la generación de mensualidades (historia 9) y el registro idempotente de pagos (historia 11). Lo nuevo son tres piezas:

- **Registro del medio de pago.** El MVP dice que el cliente no tiene portal, pero necesita **una página mínima** para registrar su tarjeta o su Nequi una sola vez. Hoy ninguna historia la cubre.
- **El intento de cobro.** Un job que toma las mensualidades pendientes de suscripciones con fuente de pago y crea la transacción en Wompi.
- **El webhook.** Recibe la respuesta de Wompi y llama al RPC de pago que ya existe, usando la referencia como `Idempotency-Key`.

El webhook y el débito recurrente ya están previstos en el repositorio: la historia 14 los propondrá como historias cuando termine el spike (ver «Pospuesto» en `docs/stories.md`). El registro del medio de pago no aparece en ninguna parte.

### Lo que todavía debe confirmar el spike (historia 14)

- Que la cuenta de comercio de BlackMouth tenga habilitadas las fuentes de pago.
- Cuánto tarda una transacción con Nequi y cómo llega el resultado.
- La política de reintentos: cuántas veces y cada cuánto se intenta un cobro rechazado.
- El costo por transacción.

## Fase 2: contrato con los demás sistemas

Viene después del MVP, junto con la reforma de [[Conoce-Mas]]. El objetivo es que [[Sitios-Web]] y [[Conoce-Mas]] dejen de mostrarse cuando el cliente no paga. Hay tres decisiones pendientes:

1. **Cuándo se oculta un producto.** Puede ser por el estado de la suscripción (suspendida o cancelada, que se cambia a mano) o automáticamente en cuanto hay una mensualidad vencida.
2. **Cómo sabe Cobros qué producto es.** Hoy una suscripción apunta a un producto del catálogo (por ejemplo, "Conoce Más"), pero no a la página concreta del cliente (por ejemplo, `conoce-mas.link/delidoogs`). Hace falta un identificador del entregable en la suscripción.
3. **Cómo pregunta cada producto.** Depende de dónde está publicado: una consulta desde el navegador, un Worker de Cloudflare delante del sitio o un estado que se publica cada vez que cambia.

## Riesgos abiertos (de `docs/qa.md`)

- Wompi probablemente no reparte un pago entre cuentas. Un socio que recibe el pago completo necesitaría su propia cuenta de comercio o solo podría recibir pagos manuales.
- Wompi guarda el medio de pago pero no programa los cobros: el calendario y los reintentos los tendríamos que hacer nosotros.
- Falta definir qué es la "cuenta receptora", quién factura y cuál es el tratamiento tributario.

## Pendientes

- ¿Las ventas de [[Invitaciones]] y las comisiones a aliados también pasan por aquí? Hoy son pagos únicos, y el modelo está pensado para mensualidades.
