SURTIDOGO — PRUEBA 1 CON FOTOGRAFÍAS ORIGINALES

CONTENIDO
- index.html: portada y secciones principales.
- catalogo.html: catálogo completo y búsqueda.
- styles.css: diseño adaptable a móvil y ordenador.
- products.js: 56 productos, 7 combos, precios y fotografías locales.
- script.js: buscador de portada, moneda, carrito y envío de pedidos por WhatsApp.
- catalogo.js: búsqueda del catálogo completo y botón Agregar al carrito.
- images/: 64 fotografías originales recibidas, más imagen de reserva para fotos pendientes.
- fotos-inventario.html: galería para revisar las 64 fotografías originales y sus identificaciones visuales.

FOTOGRAFÍAS
Se incluyeron las 64 fotografías originales extraídas del archivo de imágenes y se asignaron fotografías locales a 49 de los 56 productos y a 6 de los 7 combos. Los productos/combos sin una coincidencia suficientemente clara muestran “Foto por confirmar” para evitar enseñar una imagen equivocada. Todas las fotografías originales quedan dentro de images/ y se pueden revisar en fotos-inventario.html.
Las identificaciones visuales que el inventario marcaba como provisionales deben confirmarse antes de publicar afirmaciones técnicas o de modelo. No se han separado los componentes de los combos.

CATÁLOGO Y PRECIOS
Se conserva la lista de 56 productos y 7 combos del catálogo anterior, incluidos los precios USD cargados y los márgenes acordados. EUR y CUP siguen sin precio configurado; no se inventan tasas de conversión. La sección de aceites queda preparada, pendiente de nombres, marcas y precios.

CARRITO Y WHATSAPP
- Agregar al carrito desde la portada o desde catalogo.html.
- El carrito conserva los productos al navegar entre páginas en el mismo navegador.
- Se puede cambiar la moneda mostrada entre USD, EUR y CUP.
- El botón de pedido abre WhatsApp con los productos, cantidades, precios disponibles y total estimado.
- WhatsApp configurado: +53 58890666.
- No se procesa ningún pago. Disponibilidad, precio final y entrega se confirman por WhatsApp.

PUBLICAR EN GITHUB PAGES
Descomprime el ZIP y sube TODO el contenido de la carpeta SurtidoGo a la raíz del repositorio. No subas solo los archivos HTML: conserva también products.js, scripts, estilos y la carpeta images completa. En GitHub Pages selecciona la rama main y la carpeta /(root).

NOTAS
Las opciones de iniciar sesión, crear cuenta e historial son solo estructura visual; necesitan un backend seguro para funcionar realmente. No se ha activado cobro automático.


ACTUALIZACION TECNICA 16-12-2026:
- Este ZIP contiene los archivos directamente en la raiz (sin carpeta contenedora). Sube el CONTENIDO completo a la raiz del repositorio GitHub Pages, reemplazando los archivos anteriores.
- Se eliminaron las imagenes remotas de respaldo que podian mostrar fotografias antiguas si fallaba una ruta local.
- Se agrego versionado a CSS y JavaScript para evitar cache del navegador y se establecio fondo blanco en las areas de presentacion.
- Importante: el fondo blanco del area de la tarjeta no elimina automaticamente el fondo fotografiado dentro de cada foto original. Para cumplir ese acabado de catalogo, las fotos necesitan recorte/edicion individual; no se debe confundir con poner un rectangulo blanco detras.
