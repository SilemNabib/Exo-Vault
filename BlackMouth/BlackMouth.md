# BlackMouth

> Agencia de publicidad en Cali que no busca solo que el cliente dé a conocer su negocio o sus productos: le ofrece soluciones que van más allá de presentar el producto y lo acompaña de inicio a fin.

**Estado:** en proceso de registro de la empresa (diciembre de 2026). Los nombres de los productos son provisionales: probablemente haya que cambiarlos porque son demasiado genéricos para registrarlos en la Cámara de Comercio.

## Cómo pensamos el negocio: sistemas, no productos

Un **producto** es algo que se vende una vez. Un **sistema** es algo que funciona de forma repetida: tiene entradas, un proceso, un responsable, una forma de cobro y conexiones con otros sistemas. BlackMouth se define como un conjunto de sistemas que se alimentan entre sí.

Cada sistema se documenta con la misma ficha: propósito, para quién es, qué recibe, qué entrega, cómo se cobra, responsable, estado y conexiones.

## Mapa de sistemas

### Sistemas de servicio (lo que compra el cliente)

| Sistema | Qué resuelve | Cobro | Estado |
|---|---|---|---|
| [[Contenido-y-Redes]] | Dar a conocer el negocio: videos, reels, carruseles y manejo de Instagram | Plan de publicidad | En operación (origen de la agencia) |
| [[Sitios-Web]] | Presencia y venta en línea: landing pages y tiendas | Desarrollo + suscripción manual | En operación |
| [[Conoce-Mas]] | Tarjeta de presentación digital con los llamados a la acción clave | Suscripción manual | En operación |
| [[Invitaciones]] | Invitaciones web para eventos, vendidas también a través de aliados | Pago único por invitación | En definición, ya con 3 ventas |

### Sistemas internos (cómo opera la agencia)

| Sistema | Qué resuelve | Estado |
|---|---|---|
| [[Cobros]] | Registrar clientes, productos, precios y pagos; cobrar de forma automática; avisar a los demás sistemas si un cliente está al día | En desarrollo |
| Propuestas (demos) | Mostrar al cliente su sitio antes de comprarlo, en `cotizaciones.blackmouth.agency` | En operación (ver [[Sitios-Web]]) |

### Cómo se conectan

```mermaid
flowchart LR
    C[Contenido y Redes] -->|el cliente ya confía| S[Sitios Web]
    C --> CM[Conoce Más]
    P[Propuestas / demos] --> S
    A[Aliados de eventos] --> I[Invitaciones]
    S --> CO[(Cobros)]
    CM --> CO
    I --> CO
    CO -.->|¿está al día?| S
    CO -.->|¿está al día?| CM
```

La idea central de [[Cobros]]: cada producto que dura en el tiempo le pregunta a Cobros si el cliente está al día y, si no lo está, deja de mostrarse.

## Recorrido del cliente

1. **Darse a conocer:** [[Contenido-y-Redes]].
2. **Tener presencia:** [[Conoce-Mas]] para empezar, [[Sitios-Web]] cuando necesita más.
3. **Vender:** sitios con catálogo, reservas o pagos (por ejemplo, la tienda de Stimura con Wompi).
4. **Mantenerse:** suscripción mensual gestionada por [[Cobros]].

[[Invitaciones]] tiene otro recorrido: llega al público final a través de negocios de eventos (los aliados).

## Equipo

Somos 5. Todos saben un poco de todo; esta es la fortaleza de cada uno.

| Persona | Fuerte | Sistemas donde más aporta |
|---|---|---|
| Silem Nabib | Soluciones funcionales: sistemas y desarrollo | [[Sitios-Web]], [[Conoce-Mas]], [[Invitaciones]], [[Cobros]] |
| David Ojeda | Todero: cámaras, grabación, edición y diseño | [[Contenido-y-Redes]] |
| Sebastián | Ventas; también cámaras y grabación | Venta de todos los sistemas, [[Contenido-y-Redes]] |
| Jorge | Cámaras y edición | [[Contenido-y-Redes]] |
| Karol | Edición y diseño | [[Contenido-y-Redes]] |

## Rumbo

**Primero, clientela propia y reputación.** La prioridad es construir una base de clientes propia, crecer y ganar reputación, para que los productos empiecen a venderse solos.

Esto implica que, por ahora, cada sistema se mide por dos cosas: si deja al cliente satisfecho y si genera recomendaciones o clientes nuevos.

## Preguntas abiertas

- Precios de los planes de publicidad, de las landing pages y de Conoce Más (pago inicial y mensualidad).
- ¿Cuántos clientes activos hay hoy y en qué sistemas está cada uno?
- ¿Hay socios comerciales externos además de los aliados de invitaciones?
