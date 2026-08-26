# ToqueFinal

Tu mercado favorito. Aplicación web móvil-first para comprar productos frescos de mercado.

## Descripción

ToqueFinal es una aplicación que simula una tienda de productos frescos con 5 categorías: Frutas, Verduras, Lácteos, Panadería y Abarrotes. El usuario puede registrarse, explorar productos, agregar al carrito, elegir envío y pago, y completar un pedido. Incluye panel de administración protegido, Términos de Servicio y Política de Privacidad en archivos HTML separados.

## Requisitos

- Un celular que sirva para descargar una APK

## Instalación

1. Abrir desde el celular el descargable compartido y ejecutarlo

## Estructura del Proyecto

```
TOQUE-FINAL-main/
├── index.html                 — SPA principal con 18 pantallas + 5 modales
├── styles.css                 — Todos los estilos de la aplicación
├── app.js                     — Toda la lógica del frontend
├── PANELADMIN.html            — !! Panel admin independiente (llenar tu contenido)
├── TERMINOSYSERVICIOS.html    — Términos de servicio
├── POLITICADEPRIVACIDAD.html  — Política de privacidad

```

## Archivos HTML separados

| Archivo | Contenido | Acceso |
|---|---|---|
| `TERMINOSYSERVICIOS.html` | Términos de servicio 
| `POLITICADEPRIVACIDAD.html` | Política de privacidad 
| `PANELADMIN.html` | Panel de administración protegido 

### Panel Admin (`PANELADMIN.html`)

- **Acceso:** Solo por URL directa `PANELADMIN.html` (no hay enlaces desde la app)
- **Usuario:** `CREADOR`
- **Clave:** `12345ADMIN`
- Funciones: agregar productos (con categoría, nombre, precio, emoji), eliminar productos
- Lee/escribe los mismos datos de `sessionStorage` que la app principal



## Pantallas en `index.html`

| ID de pantalla | Nombre | Descripción |
|---|---|---|
| `screen-login` | Login | Teléfono + correo + contraseña |
| `screen-register` | Registro | Correo, nombre, dirección, teléfono (10 dígitos), contraseña |
| `screen-home` | Inicio | Saludo, barra de búsqueda, filtros, categorías, productos destacados |
| `screen-section` | Productos por categoría | Grid de productos de una categoría |
| `screen-product` | Detalle de producto | Imagen sticky, precio, descripción, seguir/guardar/favorito, envío, pago, cantidad |
| `screen-cart` | Carrito | Dirección, envío, pago, código promo, items, totales, pagar |
| `screen-success` | Pago exitoso | Número de orden y resumen del pedido |
| `screen-all-sections` | Todas las categorías | Grid de las 5 categorías |
| `screen-notifications` | Notificaciones | Lista de notificaciones (se generan al comprar, seguir, guardar, favorito) |
| `screen-orders` | Mis Pedidos | Lista de pedidos realizados |
| `screen-seguidos` | Seguidos | Productos que el usuario sigue |
| `screen-guardados` | Guardados | Productos guardados (bookmark) |
| `screen-historial` | Historial | Historial de navegación |
| `screen-settings` | Configuración | Editar nombre, teléfono + info de contacto y WhatsApp |
| `screen-profile` | Perfil | Avatar, menú con acceso a pedidos, direcciones, pago, config, panel admin |
| `screen-favorites` | Favoritos | Grid de productos marcados como favoritos |
| `screen-addresses` | Mis Direcciones | Lista de direcciones, agregar/eliminar |
| `screen-payment-methods` | Métodos de Pago | Lista de métodos de pago, agregar/eliminar |

## Modales

| ID | Contenido |
|---|---|
| `modal-address` | Seleccionar dirección de envío o agregar nueva |
| `modal-delivery` | Estándar (Gratis), Express ($10.000), Mismo día ($20.000) |
| `modal-payment` | Visa, Mastercard, Nequi, Daviplata, Efectivo contra entrega |
| `modal-shipping-info` | Información detallada de métodos de envío |
| `modal-payment-info` | Información detallada de métodos de pago |

## Navegación inferior (bottom-nav)

| Botón | Pantalla | Icono |
|---|---|---|
| Inicio | `screen-home` | home |
| Explorar | `screen-all-sections` | grid_view |
| Carrito | `screen-cart` | shopping_cart (con badge) |
| Alertas | `screen-notifications` | notifications_none |
| Perfil | `screen-profile` | person_outline |

## Datos de productos

5 categorías con 5 productos cada una (25 productos con precios fijos):

| Categoría | Productos | Emoji | Degradado |
|---|---|---|---|
| Frutas | Manzanas Rojas ($4.500), Naranjas ($3.800), Bananos ($3.200), Uvas Verdes ($8.500), Fresas ($7.200) | 🍎🍊🍌🍇🍓 | Rojo |
| Verduras | Zanahoria ($3.500), Tomate ($4.200), Lechuga ($5.100), Papa Pastusa ($3.900), Cebolla ($3.100) | 🥕🍅🥬🥔🧅 | Verde |
| Lácteos | Leche Entera ($4.800), Queso Campesino ($9.200), Yogurt Natural ($6.500), Mantequilla ($7.800), Huevos Criollos ($5.400) | 🥛🧀🥛🧈🥚 | Azul |
| Panadería | Pan Integral ($5.600), Croissant ($7.300), Torta de Chocolate ($12.500), Muffins ($8.900), Galletas ($4.100) | 🍞🥐🎂🧁🍪 | Naranja |
| Abarrotes | Arroz Premium ($6.200), Pasta Italiana ($5.800), Frijoles Rojos ($4.700), Aceite de Oliva ($11.200), Azúcar Blanca ($3.600) | 🍚🍝🫘🫒🧂 | Morado |

## Contacto

WhatsApp: [+57 321 987 9580](https://wa.me/573219879580)
