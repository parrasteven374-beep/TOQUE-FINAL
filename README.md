# ToqueFinal

Tu mercado favorito. Aplicación web móvil-first para comprar productos frescos de mercado.

## Descripción

ToqueFinal es una aplicación de una sola página (SPA) que simula una tienda de productos frescos con 5 categorías: Frutas, Verduras, Lácteos, Panadería y Abarrotes. El usuario puede registrarse, explorar productos, agregar al carrito, elegir envío y pago, y completar un pedido. Incluye panel de administración protegido, Términos de Servicio y Política de Privacidad en archivos HTML separados.

## Tecnologías

| Tecnología | Uso |
|---|---|
| HTML5 | Estructura de la aplicación |
| CSS3 | Estilos con custom properties, Grid, Flexbox, animaciones |
| JavaScript ES6+ | Lógica completa del frontend (vanilla, sin frameworks) |
| Google Fonts | Tipografía Inter (pesos 400-900) |
| Material Icons Outlined | Iconografía |

## Requisitos

- Un navegador web moderno (Chrome, Firefox, Edge, Safari)
- No requiere servidor: se abre directamente el archivo `index.html`

## Instalación

1. Clonar el repositorio:
```bash
git clone https://github.com/TU-USUARIO/TOQUE-FINAL-main.git
```

2. Abrir `index.html` en el navegador.

No hay dependencias que instalar. No hay paso de build.

## Estructura del Proyecto

```
TOQUE-FINAL-main/
├── index.html              (742 líneas) — SPA principal con 18 pantallas + 5 modales
├── styles.css              (757 líneas) — Todos los estilos de la aplicación
├── app.js                  (854 líneas) — Toda la lógica del frontend
├── PANELADMIN.html         (327 líneas) — !! Panel admin independiente (llenar tu contenido)
├── TERMINOSYSERVICIOS.html (102 líneas) — Términos de servicio
├── POLITICADEPRIVACIDAD.html (102 líneas) — Política de privacidad
└── .gitignore              — !! Crear archivo .gitignore
```

> **!! Pendiente:** Crear el archivo `.gitignore` con las exclusiones necesarias (carpetas del sistema, editores, etc.)

## Archivos HTML separados

| Archivo | Contenido | Acceso |
|---|---|---|
| `TERMINOSYSERVICIOS.html` | Términos de servicio (7 secciones) | Desde el login → enlace inferior |
| `POLITICADEPRIVACIDAD.html` | Política de privacidad (7 secciones) | Desde el login → enlace inferior |
| `PANELADMIN.html` | Panel de administración protegido | Desde el perfil → "Panel Admin" |

### Panel Admin (`PANELADMIN.html`)

- **Acceso:** Solo por URL directa `PANELADMIN.html` (no hay enlaces desde la app)
- **Usuario:** `CREADOR`
- **Clave:** `12345ADMIN`
- Funciones: agregar productos (con categoría, nombre, precio, emoji), eliminar productos
- Lee/escribe los mismos datos de `sessionStorage` que la app principal

> **!! Pendiente:** Revisar y personalizar el contenido de `PANELADMIN.html` según las necesidades del proyecto.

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

## Variables CSS

| Variable | Valor | Uso |
|---|---|---|
| `--primary` | `#2ECC71` | Verde principal (botones, precios, acentos) |
| `--primary-dark` | `#27AE60` | Verde oscuro (degradados) |
| `--primary-light` | `#E8F5E9` | Verde claro (fondos) |
| `--accent` | `#FF6B35` | Naranja (botón de pago) |
| `--accent-dark` | `#E5521D` | Naranja oscuro |
| `--bg` | `#F0F4F8` | Fondo general |
| `--surface` | `#FFFFFF` | Superficies blancas |
| `--text` | `#1A202C` | Texto principal |
| `--text-sec` | `#4A5568` | Texto secundario |
| `--muted` | `#A0AEC0` | Texto apagado |
| `--border` | `#E2E8F0` | Bordes |
| `--green-dark` | `#1a3c2e` | Verde muy oscuro (headers) |
| `--r` | `14px` | Border radius estándar |
| `--r-lg` | `24px` | Border radius grande |

## Datos de productos

5 categorías con 5 productos cada una (25 productos con precios fijos):

| Categoría | Productos | Emoji | Degradado |
|---|---|---|---|
| Frutas | Manzanas Rojas ($4.500), Naranjas ($3.800), Bananos ($3.200), Uvas Verdes ($8.500), Fresas ($7.200) | 🍎🍊🍌🍇🍓 | Rojo |
| Verduras | Zanahoria ($3.500), Tomate ($4.200), Lechuga ($5.100), Papa Pastusa ($3.900), Cebolla ($3.100) | 🥕🍅🥬🥔🧅 | Verde |
| Lácteos | Leche Entera ($4.800), Queso Campesino ($9.200), Yogurt Natural ($6.500), Mantequilla ($7.800), Huevos Criollos ($5.400) | 🥛🧀🥛🧈🥚 | Azul |
| Panadería | Pan Integral ($5.600), Croissant ($7.300), Torta de Chocolate ($12.500), Muffins ($8.900), Galletas ($4.100) | 🍞🥐🎂🧁🍪 | Naranja |
| Abarrotes | Arroz Premium ($6.200), Pasta Italiana ($5.800), Frijoles Rojos ($4.700), Aceite de Oliva ($11.200), Azúcar Blanca ($3.600) | 🍚🍝🫘🫒🧂 | Morado |

## Persistencia de datos

- **sessionStorage**: los datos del usuario, carrito, pedidos, favoritos, seguidos, guardados, historial, notificaciones, direcciones y métodos de pago se guardan en `sessionStorage` y persisten durante la sesión del navegador.
- **toquefinal_users**: las credenciales de registro (email + password + datos) se guardan por separado para permitir login.
- Los datos se borran al cerrar la pestaña/navegador.

## Funciones principales

| Función | Descripción |
|---|---|
| `doLogin()` | Login con email+password o teléfono+password contra `sessionStorage` |
| `completeRegistration()` | Registro con validación, guarda credenciales para login |
| `showScreen(id)` | Alterna pantallas, muestra/oculta bottom-nav |
| `renderHome()` | Renderiza carrusel de categorías y grid de productos |
| `viewProductDetail(id)` | Detalle sticky con imagen, precio, opciones |
| `addToCart()` | Agrega producto al carrito con cantidad |
| `renderCart()` | Renderiza items del carrito con subtotales |
| `processPayment()` | Genera número de orden y muestra pantalla de éxito |
| `toggleFollow(id)` | Seguir/dejar de seguir un producto |
| `toggleSave(id)` | Guardar/quitar producto (bookmark) |
| `toggleFavorite(id)` | Marcar/desmarcar como favorito |
| `showOrders()` | Lista de pedidos realizados |
| `showAddresses()` / `showAddAddressForm()` / `removeAddress()` | CRUD de direcciones |
| `showPaymentMethods()` / `showAddPaymentForm()` / `removePaymentMethod()` | CRUD de métodos de pago |
| `filterProducts()` | Búsqueda de productos por nombre |
| `saveState()` / `loadState()` | Persistencia en sessionStorage |
| `addNotification()` | Crea notificaciones (al comprar, seguir, guardar, favorito) |

## Estado de la aplicación

```javascript
const state = {
  user: null,              // {name, address, phone, email}
  sections: [],            // [{id, name, products: [...]}]
  cart: [],                // [{productId, qty}]
  delivery: {method, price, description},
  paymentMethod: 'Visa *1234',
  orderNumber: null,
  orders: [],              // [{number, date, items, total, delivery, address}]
  followed: [],            // [productId, ...]
  saved: [],               // [productId, ...]
  favorites: [],           // [productId, ...]
  history: [],             // [{type, name, sectionId|productId, date}]
  notifications: [],       // [{type, text, date}]
  addresses: [],           // [{label, address}]
  paymentMethods: [],      // [string, ...]
};
```

## Diseño responsive

- Contenedor máximo: 480px (mobile-first centrado)
- Breakpoint en 600px: grids cambian de 2 a 3 columnas
- Bottom nav fija en la parte inferior
- Producto detail: imagen sticky + top bar transparente

## !! Pendientes

1. **Crear `.gitignore`** con exclusiones del sistema (Thumbs.db, .DS_Store, editores, etc.)
2. **Personalizar `PANELADMIN.html`** con el contenido funcional que necesites (solo accesible por URL directa)
3. **Backend**: Node.js + Express con MySQL
4. **Autenticación real** con JWT
5. **Imágenes reales** de productos (actualmente usa emojis + degradados)
6. **Pasarela de pagos** real
7. **Notificaciones push**

## Contacto

WhatsApp: [+57 321 987 9580](https://wa.me/573219879580)
