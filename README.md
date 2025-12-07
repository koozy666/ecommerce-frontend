# Ropa Alterna - Frontend e-commerce (MVP)

Este proyecto es un **MVP de frontend** para una tienda ficticia de ropa alternativa.
Está hecho como práctica de HTML5 semántico, Bootstrap y JavaScript básico.

## Tecnologías usadas

- HTML5 (estructura semántica: `header`, `nav`, `main`, `section`, `article`, `footer`)
- Bootstrap 5 por CDN (grid, utilidades y componentes como navbar, cards, botones y badge)
- JavaScript vanilla (DOM, eventos, arreglos y objetos simples)
- localStorage para simular el carrito
- Git y GitHub para el control de versiones

## Páginas

- `index.html`: página de inicio con grilla de productos (cards).
- `producto.html`: detalle de un producto, accesible desde el botón **"Ver más"**.
- `carrito.html`: carrito simulado con lista de productos, cantidades y total.

## Funcionalidades

- Botones **"Agregar al carrito"** que aumentan el contador en el navbar.
- El contador de carrito se mantiene entre páginas usando `localStorage`.
- En la página del carrito se puede:
  - Ver los productos agregados.
  - Ver el subtotal por producto y el total general.
  - Quitar productos del carrito.
  - Vaciar todo el carrito.

## Cómo ejecutar

1. Clonar o descargar este repositorio.
2. Abrir `index.html` en el navegador.
3. Navegar entre **Inicio**, **Detalle** y **Carrito** usando la barra de navegación.

## Git/GitHub

Este proyecto se versiona en el repositorio público:

> Reemplazar esta línea con el enlace real al repositorio, por ejemplo:  
> `https://github.com/tu-usuario/ecommerce-frontend-m2`

Se recomienda usar al menos 3 commits con mensajes claros, por ejemplo:

- `feat: crear estructura base de páginas`
- `feat: agregar productos y lógica de carrito`
- `style: ajustar colores y estilos propios`
