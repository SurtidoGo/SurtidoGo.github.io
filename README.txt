# Tienda de electrodomésticos — versión inicial

## Archivos
- `index.html`: estructura de la tienda.
- `styles.css`: diseño adaptable a móviles y ordenadores.
- `products.js`: catálogo editable; aquí se cambian productos, imágenes y precios.
- `script.js`: filtros, carrito y pedidos por WhatsApp.

## Antes de publicar
1. Abre `products.js`.
2. Sustituye los productos de ejemplo por los productos reales.
3. Cambia las imágenes por tus fotografías, idealmente dentro de una carpeta `images/`.
4. Introduce los precios reales en `CUP`, `USD` y `EUR`. Si no conoces un precio, deja `null`.
5. Confirma que el teléfono de WhatsApp en `STORE_CONFIG.whatsapp` es correcto: `5358890666`.

## Publicar con GitHub Pages
1. Crea un repositorio público nuevo, por ejemplo `tienda-electrodomesticos`.
2. Sube los cuatro archivos a la raíz del repositorio.
3. Ve a Settings → Pages.
4. En Build and deployment, selecciona Deploy from a branch, rama `main`, carpeta `/ (root)`.
5. Guarda y espera a que termine el despliegue.

La tienda no procesa pagos ni confirma inventario automáticamente. El cliente envía una solicitud por WhatsApp y allí se confirman precio final, disponibilidad, pago y entrega.

Las imágenes actuales son ilustrativas para la maqueta. Reemplázalas por fotografías de los productos reales antes de anunciar la tienda.
