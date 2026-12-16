SURTIDOGO — primera versión de la tienda

ARCHIVOS
- index.html: estructura y secciones de la tienda.
- styles.css: diseño adaptable a móvil y ordenador.
- products.js: anuncios del carrusel y catálogo editable.
- script.js: buscador, moneda, carrito, menú y envío de pedidos por WhatsApp.

CÓMO PERSONALIZAR EL CATÁLOGO
1. Abre products.js.
2. Edita PRODUCTS para electrodomésticos.
3. Edita COMBOS para los combos.
4. Edita MOTOR_OILS para aceites de motor.
5. Sustituye cada URL de imagen por la ruta de tu fotografía, por ejemplo images/nevera.jpg.
6. Escribe los precios como números en USD, EUR y CUP. Si todavía no tienes un precio, deja null.
7. Para cambiar los anuncios, edita PROMO_SLIDES. El carrusel cambia automáticamente cada 4,5 segundos.
8. Verifica el número de WhatsApp en STORE_CONFIG.whatsapp. Actualmente está configurado como 5358890666.

PUBLICAR EN GITHUB PAGES
Sube index.html, styles.css, products.js y script.js a la raíz del repositorio (y crea images/ para tus fotos). En Settings > Pages selecciona Deploy from a branch, rama main y carpeta /(root).

IMPORTANTE SOBRE CUENTAS
El menú incluye la estructura visual de acceso, cuenta e historial, pero esas opciones no son cuentas reales todavía. GitHub Pages es alojamiento estático y no guarda de forma segura usuarios, contraseñas ni historial privado. Para activar registro, inicio de sesión y pedidos guardados habrá que conectar un backend/servicio de autenticación, por ejemplo Supabase, y configurarlo correctamente.

PEDIDOS Y PAGOS
El carrito genera un mensaje con los productos y cantidades y lo abre en WhatsApp. La web no procesa pagos ni confirma automáticamente inventario. Precio final, disponibilidad, método de pago y entrega se confirman directamente con el cliente.
Las fotografías actuales son ilustrativas: reemplázalas por las fotos reales antes de publicar el catálogo comercial.


CATALOGO SurtidoGo - actualización
- Se cargaron los productos y combos facilitados por el usuario.
- Los precios publicados están calculados en USD según el margen acordado.
- EUR y CUP quedan sin precio hasta que el usuario defina sus tasas.
- Las imágenes actuales son ilustraciones referenciales sobre fondo blanco, no fotografías verificadas de los modelos exactos.
- La sección de aceites queda preparada, pendiente de recibir nombres, marcas y precios.
- El artículo de 55 USD sin nombre se muestra como producto pendiente de identificar.


ACTUALIZACION DE CATALOGO:
- Inicio muestra solo 4 productos destacados.
- Ver catalogo lleva a Todos nuestros productos con el inventario completo.
- Las miniaturas son ilustraciones vectoriales locales de referencia, no fotografias exactas de los modelos.
- Los archivos de imagen estan dentro de /images y usan rutas relativas para GitHub Pages.


IMÁGENES DE REFERENCIA:
Las tarjetas usan fotografías de productos genéricos encontradas en búsquedas web. No representan necesariamente la marca/modelo exacto del inventario. Las imágenes se cargan desde sus sitios de origen mediante URL externas; se requiere conexión a Internet. Algunos sitios pueden impedir la carga externa o cambiar sus enlaces.


Corrección de búsqueda: el buscador filtra únicamente el catálogo completo de productos. La portada conserva sus cuatro destacados y las secciones de combos y aceites permanecen independientes. El aviso de “No encontramos coincidencias” aparece una sola vez, dentro del catálogo completo.


ACTUALIZACION: La búsqueda desde la portada abre catalogo.html con una página independiente de resultados. El enlace 'Ver catálogo' también abre el catálogo completo. Subir catalogo.html y catalogo.js junto con los archivos existentes.


ACTUALIZACIÓN DEL CARRITO
- En la página de resultados, cada producto se añade con el botón “Agregar al carrito”.
- El contador del carrito se actualiza en el catálogo y la selección se conserva al volver a la portada mediante almacenamiento local del navegador.
- Desde el catálogo, toca el icono del carrito para volver a la tienda y abrir el pedido.
- El mensaje de WhatsApp incluye productos, cantidades, precios y total estimado cuando todos los precios están disponibles en la moneda seleccionada.
