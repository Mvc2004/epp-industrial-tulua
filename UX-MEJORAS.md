# Reporte de Mejoras UX — EPP Industrial Tuluá

Comparativa entre el sitio original (`https://eppindustrialtulua.com/`) y la versión final construida a partir del diseño de Figma (**ENTREGA 2 EPPIT**) y la portada original mejorada.

## 1. Resumen comparativo (Original vs. Final)

| Área UX | Sitio Original | Versión Final | Beneficio para el Usuario (UX) |
|---|---|---|---|
| **Arquitectura y navegación** | El enlace *Productos* llevaba a `/category/uncategorized/` con el post *"Hello world!"* de WordPress; los 17 círculos no eran interactivos y WhatsApp no tenía número. | Flujo multi-página funcional: `index.html` → `categorias.html` → `categoria.html` → `producto.html` → `contacto.html`, con breadcrumbs y canales reales (`+57 317 585 2934`). | Elimina enlaces rotos y callejones sin salida; el usuario llega a cualquier producto en máximo 3 clics y siempre sabe en qué parte del sitio está. |
| **Contenido y credibilidad** | Contenía 2 párrafos de *Lorem ipsum*, el texto *"Prueba1"* en el footer, errores ortográficos (*lineas*, *TULUA*, *Subscribirme*) y correo cortado. | Se respetó el diseño visual de la portada original (hero redondeado, 17 círculos 4-4-4-3-2, 16 proveedores 8×2 y *¿Por qué elegirnos?*) sustituyendo todo texto de relleno por información real y clara. | Aumenta la confianza profesional de la marca y mejora la legibilidad sin romper la identidad reconocida por los clientes. |
| **Descubrimiento y transparencia de precios** | No existía catálogo de productos individuales, buscador, filtros ni precios de referencia. | Tarjetas fieles al Figma con marca (`SOSEGA`, `ARMADURA`, `3M`, etc.), precios de mercado en COP, buscador en vivo tolerante a tildes, selector de categoría y orden por precio. | Reduce la fricción e incertidumbre de compra, permitiendo comparar opciones rápidamente antes de contactar a un asesor. |
| **Detalle y ficha técnica** | Sin páginas de producto ni acceso a especificaciones o certificaciones. | Página `producto.html` con descripción técnica, píldora de certificación (`● Certificación ANSI Z87.1`, etc.), precio COP, productos relacionados y botón funcional **`Descarga la ficha técnica`**. | Atiende una necesidad clave del comprador industrial y de auditorías SG-SST en un solo clic. |
| **Microcopys, validación y feedback** | Formularios básicos sin textos de ayuda ni estados claros de error/éxito. | Formulario **`¿En qué podemos ayudarte?`** y boletín fieles al Figma con microcopys de ayuda, validación inline en rojo con ícono `(!)` y popups cerrables de éxito (*1 a 3 días hábiles*) y error. | Previene errores al completar formularios, explica exactamente qué corregir y confirma con claridad qué pasará después del envío. |
| **Accesibilidad y responsive** | Imágenes con lazy-loading roto, textos superpuestos en pantallas medianas y falta de navegación asistida. | `skip-link`, HTML semántico, atributos ARIA, respaldo SVG en imágenes, foco visible, botón de copiar correo, mapa integrado, menú móvil y cero desbordamiento horizontal. | Experiencia inclusiva y fluida en celular y escritorio (clave para usuarios que llegan desde redes sociales como Instagram). |

## 2. Principios y Heurísticas UX aplicadas

1. **Visibilidad del estado del sistema**: migas de pan (`breadcrumbs`), contadores de resultados, página activa resaltada en el menú y popups inmediatos de confirmación/error.
2. **Prevención y recuperación de errores**: microcopys debajo de los campos, asteriscos rojos en campos obligatorios, validación en vivo y mensajes específicos por campo.
3. **Consistencia y estándares**: lenguaje visual uniforme (amarillo `#FFB100`, fondo crema `#F8F7F3`, tarjetas blancas redondeadas, botones píldora y alertas crema `#FFF7E6`) en todas las pantallas.
4. **Reconocimiento antes que recuerdo**: categorías visuales con fotografía y marca visible, además de productos relacionados al final de cada ficha.
