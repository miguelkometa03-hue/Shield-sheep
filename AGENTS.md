# 🐑 SHIELD SHEEP | AGENT CORE

> **Wear Your Faith** - Sistema de gestión y despliegue para la marca Shield Sheep.

---

## 🏗️ Estructura del proyecto

Sitio estático sin paso de compilación, publicado con GitHub Pages, con datos en Supabase. Ver README.md.

- `public/`: único contenido que se publica (`index.html`, `admin.html`).
- `public/css/`, `public/js/`: estilos y lógica separados por función; `js/admin/` es el panel.
- `public/data/productos.json`: única fuente del catálogo.
- `supabase/`: tablas y la función que abre el pull request.
- `docs/guia-ui-ux.md`: guía de diseño de referencia.

---

## 🎨 Guía de Estilo (UI/UX Pro Max)

### Paleta de Colores
- **Oro (#d4af37)**: Representa la divinidad y la excelencia.
- **Rojo (#C1121F)**: Simboliza la pasión y el sacrificio.
- **Negro Puro (#000000)**: Fondo elegante y sobrio.

### Tipografía
- **Cinzel**: Para títulos y elementos de marca (Estilo antiguo/hebreo).
- **Montserrat**: Para cuerpo de texto y lectura clara.

---

## 🤖 Directrices para Agentes (Instructions)

Para mantener la integridad "Pro Max" del sistema, sigue estas reglas:

1.  **Refactorización**: Nunca dupliques lógica. Si una función se usa en `index` y `admin`, muévela a `public/js/util.js`.
2.  **Estilos**: Usa variables CSS (`--oro`, `--rojo`) para mantener la coherencia.
3.  **Seguridad**: La contraseña la gestiona Supabase Auth y el token es un secreto de Supabase. Nunca se escriben en el repositorio.
4.  **Imágenes**: Siempre verifica que los enlaces de `public/data/productos.json` sean `https` y carguen.

---

## 🛠️ Funcionalidades Implementadas

- [x] Catálogo editable desde el panel y publicado por pull request.
- [x] Ficha de producto con historia del símbolo.
- [x] Diseño personalizado y carrito con pedido por WhatsApp.
- [x] Secciones con transiciones animadas.

---

## 📈 Roadmap

- [ ] Integración con Pasarela de Pagos (e.g., PayU, MercadoPago).
- [ ] Registro de pedidos.
- [ ] SEO Avanzado para mercado internacional.

---
*© 2026 Shield Sheep. Desarrollado con ❤️ y Fe.*

No publicar testimonios, reseñas ni cifras que no sean reales.
