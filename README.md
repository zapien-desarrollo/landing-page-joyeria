# Demo · Tienda de joyería (Nácar)

Demo de portfolio de Zapien: una tienda online de joyería para mostrar cómo queda una tienda
hecha por nosotros. Nácar es una marca ficticia; productos, precios, stock, envíos y reseñas
son de ejemplo. El carrito funciona, pero "Finalizar compra" y el asistente no envían nada:
muestran un aviso de demo.

## Stack

Sitio estático sin build: `index.html`, `producto.html`, `styles.css`, `main.js`, `data.js`.

```bash
npx serve .
```

## Marca

- **Colores** (suaves, de bajo contraste): perla `#eeebe7` de fondo, rosa polvo `#e3d3cd`,
  marrón grisáceo `#3b3532` para texto y botones, y dorado viejo `#b7a07a` solo en detalles.
- **Tipografías:** Bodoni Moda en los títulos, Jost en el texto.
- **Elemento propio:** las fotos van en arco, como la vitrina de una joyería (hero, categorías
  y ficha de producto).

## Qué muestra

- **Inicio:** hero, categorías (aros, collares, anillos, pulseras), las más regaladas, guía de
  talle de anillo, tienda con filtros (categoría, "Hasta $40.000", ofertas y orden),
  beneficios y reseñas.
- **Guía de talle de anillo:** círculos del talle 12 al 20 para apoyar un anillo sobre la
  pantalla; al elegir uno muestra el diámetro. Está en el inicio y en la "Guía de talles" de
  la ficha de cada anillo (en collares y pulseras explica los largos).
- **Ficha** (`producto.html?id=anillo-trenza`): talles o largos con stock, cuotas, precio por
  transferencia, cálculo de envío por código postal y productos relacionados.
- **Carrito:** se guarda en el navegador, respeta el stock por talle y muestra cuánto falta
  para el envío gratis.
- **Asistente 24 hs:** responde con los datos del catálogo (stock por talle, talles de anillo,
  largos de collar, caja de regalo, cuidado de la plata, envíos, pagos, cambios y ofertas).
  Las respuestas están armadas a mano; en una tienda real es IA.

Los productos se cargan en `data.js`.

Los links del menú y de las categorías (`index.html?cat=…#tienda`) filtran la tienda sin recargar
la página y bajan directo a ella; desde la ficha, al llegar al inicio aparece directo en la tienda.

## Imágenes

Fotos generadas con Higgsfield (Marketing Studio), con prompts en `../generar-fotos/demos.json`.
Si falta una, la tienda muestra el arco en rosa con el nombre de
la pieza. Van en:

- `images/productos/<id>.webp`, con el `id` de cada producto de `data.js` (cuadradas, ~900 px).
- `images/banners/hero.webp`, la foto del hero (vertical, ~900×1200).
