# Conoce Más

Parte de [[BlackMouth]]. _Nombre provisional._

- **Propósito:** ir más allá de un linktree. No solo reúne los enlaces del negocio: presenta la empresa y destaca sus llamados a la acción más importantes.
- **Para quién:** negocios que necesitan una presencia rápida y barata, o que aún no están listos para un [[Sitios-Web|sitio web]].
- **Qué entrega:** una página en `conoce-mas.link/<negocio>`.
- **Cobro:** suscripción mensual que hoy se cobra a mano. _Pendiente: precio._
- **Responsable:** Silem.
- **Estado:** en operación.
- **Conexiones:** usará [[Cobros]] para saber si la página debe seguir visible.

## Plantilla actual

Un encabezado con el nombre y una frase del negocio, una descripción corta y de 2 a 3 botones (WhatsApp, Instagram, sitio web). Entre clientes cambian el texto, el diseño y el llamado a la acción principal.

## Clientes

| Cliente | Negocio | Llamado a la acción principal |
|---|---|---|
| [Delidoogs](https://conoce-mas.link/delidoogs) | Comida BARF para mascotas | Pedir por WhatsApp |
| [Gran Travel](https://conoce-mas.link/gran-travel) | Agencia de viajes | Cotizar por WhatsApp |
| [Che Pasta](https://conoce-mas.link/che-pasta/) | Restaurante | _Pendiente_ |

Las páginas se publican con la skill `subir-linktree` en el repositorio `blackmouth-agency/conoce-mas`.

## Cómo está hecho hoy

Es un repositorio en GitHub con una carpeta de HTML por cliente. No tiene backend, ni base de datos, ni conexión con otros sistemas.

## Reforma (después del MVP de [[Cobros]])

Hay que redefinirlo como sistema. Falta decidir:

- **Qué se usa:** si sigue siendo HTML estático o pasa a una plantilla que se llena con los datos de cada cliente.
- **Disparadores:** qué pasa cuando se vende uno nuevo, cuando el cliente pide un cambio y cuando deja de pagar.
- **Conexión con [[Cobros]]:** cómo sabe cada página si su suscripción sigue activa.
- **Dónde se publica:** _pendiente, hoy no sé dónde se sirve `conoce-mas.link`._

## Pendientes

- Hoy las páginas son muy cortas. ¿Qué secciones se quieren agregar para "mostrar la empresa" (galería, ubicación, horarios, productos)?
- Precio y qué pasa con la página si el cliente deja de pagar.
