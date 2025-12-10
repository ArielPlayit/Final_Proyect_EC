# UCI Store - Proyecto E-commerce

## 📋 Descripción

UCI Store es un sitio web de comercio electrónico front-end inspirado en Amazon, desarrollado como proyecto académico. Incluye catálogo dinámico de productos, sistema de carrito de compras, filtros avanzados, y canales de atención al cliente.

## 🚀 Características Principales

### Funcionalidades Implementadas:

✅ **Catálogo de Productos**
- 24 productos con datos completos (nombre, precio, imágenes, especificaciones)
- Múltiples categorías: Electrónicos, Hogar, Libros, Ropa, Deportes
- Sistema de valoraciones con estrellas
- Badges de Prime y descuentos

✅ **Sistema de Carrito de Compras**
- Añadir/eliminar productos
- Actualizar cantidades
- Cálculo automático de subtotales y totales
- Códigos promocionales funcionales
- Datos almacenados en memoria (NO localStorage)

✅ **Búsqueda y Filtros**
- Barra de búsqueda con sugerencias en tiempo real
- Filtros por precio, marca, valoración, disponibilidad
- Ordenamiento (precio, popularidad, rating)
- Paginación de resultados

✅ **Páginas Completas**
- Página de inicio con hero banner y ofertas
- Página de categoría con filtros sidebar
- Página de detalle de producto con galería
- Carrito de compras
- Checkout con formularios
- Mi Cuenta
- Soporte al cliente

✅ **Diseño Responsive**
- Mobile-first approach
- Breakpoints: 320px (mobile), 768px (tablet), 1024px+ (desktop)
- Menú hamburguesa en móvil
- Grid adaptativo

✅ **Interactividad JavaScript**
- Validación de formularios en tiempo real
- Modales y acordeones
- Tabs para contenido
- Chat widget simulado
- Temporizador de cuenta regresiva
- Notificaciones de carrito

## 🛠️ Tecnologías Utilizadas

- **HTML5** - Estructura semántica
- **CSS3** - Estilos con variables CSS, Grid, Flexbox
- **JavaScript Vanilla** - Sin frameworks, código puro
- **Diseño Amazon-inspired** - Paleta de colores y UX similar

## 📁 Estructura del Proyecto

```
pagina web/
├── index.html                 # Página principal
├── css/
│   ├── main.css              # Estilos globales y variables
│   ├── header.css            # Estilos del header
│   ├── footer.css            # Estilos del footer
│   ├── product.css           # Estilos de productos
│   └── responsive.css        # Componentes especiales
├── js/
│   ├── products.js           # Datos mock de productos
│   ├── cart.js               # Lógica del carrito
│   ├── filters.js            # Sistema de filtros
│   ├── validation.js         # Validación de formularios
│   └── main.js               # JavaScript principal
├── pages/
│   ├── category.html         # Lista de productos
│   ├── product.html          # Detalle de producto
│   ├── cart.html             # Carrito de compras
│   ├── checkout.html         # Proceso de checkout
│   ├── account.html          # Mi cuenta
│   ├── login.html            # Inicio de sesión
│   ├── register.html         # Registro
│   ├── support.html          # Atención al cliente
│   ├── privacy.html          # Política de privacidad
│   └── terms.html            # Términos y condiciones
├── images/                    # Imágenes (usar placeholders)
│   ├── products/
│   ├── banners/
│   └── icons/
└── README.md                  # Este archivo
```

## 🎨 Paleta de Colores

- **Primario:** #FF9900 (Naranja Amazon)
- **Secundario:** #232F3E (Azul oscuro)
- **Éxito:** #067D62
- **Error:** #C40000
- **Texto:** #0F1111
- **Fondo:** #FFFFFF / #F3F3F3

## 💻 Instalación y Uso

### Requisitos Previos
- Navegador web moderno (Chrome, Firefox, Safari, Edge)
- No requiere servidor - funciona con archivos locales

### Pasos para Ejecutar

1. **Clonar o descargar el proyecto**
   ```bash
   # Si tienes el proyecto en una carpeta
   cd "pagina web"
   ```

2. **Abrir en el navegador**
   - Opción 1: Doble clic en `index.html`
   - Opción 2: Usar extensión Live Server en VS Code
   - Opción 3: Usar servidor local simple:
     ```bash
     # Con Python 3
     python -m http.server 8000
     
     # Luego abrir: http://localhost:8000
     ```

3. **Navegación**
   - La página principal se carga automáticamente
   - Usa la barra de búsqueda para encontrar productos
   - Haz clic en categorías para filtrar
   - Añade productos al carrito
   - Explora todas las funcionalidades

## 🔧 Funcionalidades por Archivo

### JavaScript

**products.js** - Datos y funciones de productos
- `PRODUCTS_DATA`: Array con 24 productos
- `getAllProducts()`: Obtener todos los productos
- `getProductById(id)`: Obtener producto específico
- `searchProducts(query)`: Búsqueda por texto
- `filterProducts(filters)`: Aplicar filtros
- `getDailyDeals()`: Obtener ofertas
- `getFeaturedProducts()`: Productos destacados

**cart.js** - Sistema de carrito
- `addToCart(product, quantity)`: Añadir al carrito
- `removeFromCart(productId)`: Eliminar producto
- `updateCartItemQuantity(id, qty)`: Actualizar cantidad
- `getCartTotal()`: Calcular total
- `applyPromoCode(code)`: Aplicar descuento
- Códigos válidos: `CYBERUCI25` (25%), `WELCOME10` (10%), `FREESHIP` (envío gratis)

**filters.js** - Filtros y ordenamiento
- Filtrado dinámico por múltiples criterios
- Ordenamiento de resultados
- Paginación automática
- Gestión de filtros activos

**validation.js** - Validación de formularios
- Validación en tiempo real
- Expresiones regulares para email, teléfono, tarjeta
- Mensajes de error personalizados
- Formateo automático (tarjeta, teléfono)

**main.js** - Funcionalidades generales
- Navegación sticky header
- Búsqueda con sugerencias
- Menú móvil
- Modales, tabs, acordeones
- Chat widget simulado
- Temporizador de ofertas

### CSS

**Variables CSS disponibles:**
```css
--primary-color: #FF9900
--secondary-color: #232F3E
--spacing-sm: 8px
--spacing-md: 16px
--spacing-lg: 24px
--font-size-sm: 13px
--font-size-base: 14px
--font-size-lg: 18px
--radius-sm: 4px
--radius-md: 8px
--transition-fast: 0.15s ease
```

## 📱 Responsive Design

### Breakpoints:
- **Mobile:** 320px - 767px
- **Tablet:** 768px - 1023px
- **Desktop:** 1024px+

### Adaptaciones Móviles:
- Grid de productos: 2 columnas
- Menú hamburguesa
- Búsqueda simplificada
- Filtros colapsables
- Touch-friendly buttons

## 🎯 Códigos Promocionales

Para probar el sistema de descuentos:

| Código | Descuento | Descripción |
|--------|-----------|-------------|
| `CYBERUCI25` | 25% | Cyber Week especial |
| `WELCOME10` | 10% | Bienvenida nuevos usuarios |
| `FREESHIP` | Envío gratis | Sin costo de envío |

## 🧪 Pruebas Sugeridas

1. **Carrito de Compras:**
   - Añadir varios productos
   - Cambiar cantidades
   - Aplicar código promocional
   - Verificar cálculos

2. **Búsqueda y Filtros:**
   - Buscar "iPhone"
   - Filtrar por precio $0-$500
   - Ordenar por rating
   - Verificar paginación

3. **Responsive:**
   - Abrir en modo móvil (F12 > Toggle Device)
   - Probar menú hamburguesa
   - Verificar grid de productos
   - Testear formularios

4. **Validación:**
   - Intentar enviar formularios vacíos
   - Ingresar emails inválidos
   - Probar contraseñas débiles
   - Verificar formato de tarjeta

## 📝 Notas Importantes

⚠️ **Limitaciones del Proyecto:**
- No hay backend real - todo es simulación front-end
- No se procesan pagos reales
- Datos NO persisten (se pierden al recargar)
- Imágenes son placeholders
- No hay base de datos

✅ **Mejores Prácticas Aplicadas:**
- Código semántico HTML5
- CSS modular y reutilizable
- JavaScript sin dependencias externas
- Comentarios explicativos
- Nombres descriptivos de variables
- Estructura organizada

## 🎓 Propósito Académico

Este proyecto fue desarrollado para demostrar:
- Dominio de HTML5, CSS3 y JavaScript
- Comprensión de UX/UI en e-commerce
- Capacidad de crear interfaces responsive
- Implementación de interactividad compleja
- Organización de código profesional

## 👥 Créditos

Proyecto académico desarrollado para el curso de Comercio Electrónico
Universidad UCI - 2025

---

## 📞 Soporte

Para preguntas sobre el proyecto:
- Revisar el código fuente comentado
- Consultar la documentación inline
- Usar las herramientas de desarrollo del navegador (F12)

**¡Disfruta explorando UCI Store!** 🛒✨
