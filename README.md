# PNX Gameshop — Demo / Propuesta de diseño

> **Aviso:** Propuesta de Gabriel Dev, no es la web oficial. Precios y productos de ejemplo.
> Esta página está marcada con `noindex` (`<meta name="robots" content="noindex">` y `X-Robots-Tag: noindex`) para no aparecer en buscadores ni confundirse con la tienda oficial.

Web estática responsive y compacta para **PNX Gameshop** (Santo Domingo), publicada con **GitHub Pages**. No requiere build, dependencias ni servidor: HTML + CSS + módulos ES nativos.

## Estructura

```text
.
├── index.html                 # Estructura y secciones
├── 404.html                   # Página de error con la identidad de marca
├── _headers                   # Cabeceras (X-Robots-Tag: noindex, seguridad, caché)
├── .nojekyll                  # Evita el procesamiento de Jekyll en GitHub Pages
├── README.md
└── assets/
    ├── css/
    │   ├── tokens.css         # Colores, tipografías, radios y sombras
    │   ├── base.css           # Reset y estilos base
    │   ├── components.css     # Botones, tarjetas, filtros, barra de pedido
    │   └── sections.css       # Cabecera, hero, secciones, responsive
    ├── img/
    │   ├── pnx-mark.svg       # Logotipo vectorial PNX
    │   ├── favicon.svg
    │   └── products/          # Ilustraciones propias SVG del catálogo de muestra
    └── js/
        ├── config.js          # ⬅️ ÚNICO archivo a editar para datos y catálogo
        ├── catalog.js         # Filtros, selección y persistencia local
        ├── whatsapp.js        # Construcción de mensajes y enlaces de WhatsApp
        ├── ui.js              # Hidrata textos/enlaces, menú, destacados y «La tienda»
        └── main.js            # Arranque de la aplicación
```

## Mantenimiento rápido

Todo el contenido editable está en `assets/js/config.js`:

- `BRAND`: aviso de demo, eslogan, dirección, teléfonos, enlaces de redes y de ambos WhatsApp.
- `PRODUCTS`: catálogo de muestra (artículos genéricos de videojuegos con precios aproximados en RD$). Cada producto tiene `id`, `name`, `category`, `price`, `image` (ruta a su ilustración SVG) y `tag`.
- `FEATURED`: ids de los productos mostrados en la tarjeta «Destacados de la tienda» de la portada.
- `CATEGORIES`: pestañas de filtro del catálogo.
- `PERKS`: tarjetas de la sección «La tienda».
- `COPY`: textos de la barra de pedido y avisos.

Para cambiar colores o tipografías, edita `assets/css/tokens.css` (la portada usa `--hero-bg`, azul oscuro, con rojo y verde solo en detalles). Las ilustraciones de `assets/img/products/` son propias y pueden sustituirse por fotos con permiso de uso.

## Cómo funciona el pedido por WhatsApp

Al tocar **Agregar** en las tarjetas, se guarda la selección en el navegador y aparece una barra compacta abajo con el resumen (`5 productos · ≈ RD$11,700`) y el botón **Enviar**. El detalle va cerrado al principio y se abre solo al pulsar **Ver detalle**, donde puedes añadir una nota. **Enviar** abre `https://api.whatsapp.com/send?phone=18093666606&text=...` con un mensaje formateado con los productos, precios aproximados y total. Cada tarjeta también tiene un acceso directo (`↗`) para consultar ese producto individualmente. El botón de soporte usa `https://api.whatsapp.com/send?phone=18496539622`.

> El catálogo incluido es de muestra, con productos y precios aproximados, y está señalado como tal en la web. Sustituye `PRODUCTS` por el catálogo real cuando lo tengas.

## Vista previa local

Los módulos ES requieren servidor HTTP (no abrir el archivo con `file://`):

```powershell
python -m http.server 8080
```

O, si tienes Node:

```powershell
npx serve .
```

Luego abre `http://localhost:8080`.

## Publicación

El sitio se sirve desde la raíz de la rama `main` mediante **GitHub Pages** (`Settings → Pages`). Todas las rutas son relativas (`./assets/...`), por lo que funciona en `https://gabrieldev-210.github.io/demo_pnxgameshop/` y también en cualquier subcarpeta o dominio propio (por ejemplo Cloudflare Pages, dejando el build command vacío y la raíz como directorio de salida).
