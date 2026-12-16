/*
 SurtidoGo: aquí se administra el contenido de la tienda.
 Sustituye imagen por una foto tuya, por ejemplo: "images/refrigerador.jpg".
 Los precios se escriben como números, sin símbolos. Usa null mientras no tengas el precio.
 Cada producto puede tener precio en USD, EUR y CUP.
*/
window.STORE_CONFIG = {
  storeName: "SurtidoGo",
  whatsapp: "5358890666"
};

window.PROMO_SLIDES = [
  {
    kicker: "BIENVENIDO A SURTIDOGO",
    titulo: "Todo para tu hogar,<br>en un solo lugar.",
    texto: "Electrodomésticos, combos, aceites para motor y promociones especiales.",
    boton: "Explorar productos",
    enlace: "#electrodomesticos",
    imagen: "https://images.unsplash.com/photo-1584568694244-14fbdf83bd30?auto=format&fit=crop&w=1100&q=85",
    alt: "Refrigerador moderno"
  },
  {
    kicker: "COMBOS ESPECIALES",
    titulo: "Soluciones prácticas<br>para tu hogar.",
    texto: "Descubre nuestros combos y consulta las opciones disponibles.",
    boton: "Ver combos",
    enlace: "#combos",
    imagen: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1100&q=85",
    alt: "Cocina moderna"
  },
  {
    kicker: "PROMOCIONES Y NOVEDADES",
    titulo: "Siempre hay algo<br>nuevo por descubrir.",
    texto: "Aquí encontrarás anuncios, novedades y ofertas especiales de SurtidoGo.",
    boton: "Ver promociones",
    enlace: "#ofertas",
    imagen: "https://images.unsplash.com/photo-1607082349566-187342175e2f?auto=format&fit=crop&w=1100&q=85",
    alt: "Compras y promociones"
  }
];

window.PRODUCTS = [
  {id:"electro-001",nombre:"Refrigerador",categoria:"Refrigeración",descripcion:"Consulta modelos, capacidad y disponibilidad.",imagen:"https://images.unsplash.com/photo-1584568694244-14fbdf83bd30?auto=format&fit=crop&w=700&q=80",precios:{USD:null,EUR:null,CUP:null},etiqueta:"Destacado"},
  {id:"electro-002",nombre:"Lavadora automática",categoria:"Lavado",descripcion:"Consulta capacidades y funciones disponibles.",imagen:"https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?auto=format&fit=crop&w=700&q=80",precios:{USD:null,EUR:null,CUP:null},etiqueta:"Catálogo"},
  {id:"electro-003",nombre:"Televisor Smart",categoria:"Electrónica",descripcion:"Consulta pulgadas, resolución y sistema.",imagen:"https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?auto=format&fit=crop&w=700&q=80",precios:{USD:null,EUR:null,CUP:null},etiqueta:"Catálogo"},
  {id:"electro-004",nombre:"Horno microondas",categoria:"Cocina",descripcion:"Consulta capacidad, potencia y funciones.",imagen:"https://images.unsplash.com/photo-1585659722983-3a675dabf23d?auto=format&fit=crop&w=700&q=80",precios:{USD:null,EUR:null,CUP:null},etiqueta:"Catálogo"}
];

window.COMBOS = [
  {id:"combo-001",nombre:"Combo para el hogar",categoria:"Combo",descripcion:"Personaliza esta combinación con los equipos que incluya.",imagen:"https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=700&q=80",precios:{USD:null,EUR:null,CUP:null},etiqueta:"Combo"},
  {id:"combo-002",nombre:"Combo cocina",categoria:"Combo",descripcion:"Añade aquí los productos y detalles del combo.",imagen:"https://images.unsplash.com/photo-1556912172-45b7abe8b7e1?auto=format&fit=crop&w=700&q=80",precios:{USD:null,EUR:null,CUP:null},etiqueta:"Combo"}
];

window.MOTOR_OILS = [
  {id:"aceite-001",nombre:"Aceite para motor",categoria:"Lubricantes",descripcion:"Indica marca, viscosidad y presentación.",imagen:"https://images.unsplash.com/photo-1635784063385-0c0c2e7f8e4c?auto=format&fit=crop&w=700&q=80",precios:{USD:null,EUR:null,CUP:null},etiqueta:"Aceites"},
  {id:"aceite-002",nombre:"Lubricante automotriz",categoria:"Lubricantes",descripcion:"Consulta las especificaciones y disponibilidad.",imagen:"https://images.unsplash.com/photo-1606577924006-27d39b132ae2?auto=format&fit=crop&w=700&q=80",precios:{USD:null,EUR:null,CUP:null},etiqueta:"Aceites"}
];
