/*
  EDITA AQUÍ TU CATÁLOGO.
  Para cada producto cambia nombre, categoría, descripción e imagen.
  Introduce los precios reales en CUP, USD y EUR (solo números, sin símbolos).
  Si todavía no tienes un precio, deja null y aparecerá "Consultar precio".
  Cambia "imagen" por la ruta de tu foto, por ejemplo: "images/refrigerador.jpg".
*/
window.STORE_CONFIG = {
  whatsapp: "5358890666",
  storeName: "Tienda de electrodomésticos"
};

window.PRODUCTS = [
  {
    id: "refri-001",
    nombre: "Refrigerador",
    categoria: "Refrigeración",
    descripcion: "Consulta modelos, capacidad y disponibilidad.",
    imagen: "https://images.unsplash.com/photo-1584568694244-14fbdf83bd30?auto=format&fit=crop&w=700&q=80",
    precios: { CUP: null, USD: null, EUR: null },
    etiqueta: "Destacado"
  },
  {
    id: "lavadora-001",
    nombre: "Lavadora automática",
    categoria: "Lavado",
    descripcion: "Consulta capacidades y programas disponibles.",
    imagen: "https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?auto=format&fit=crop&w=700&q=80",
    precios: { CUP: null, USD: null, EUR: null },
    etiqueta: "Catálogo"
  },
  {
    id: "televisor-001",
    nombre: "Televisor Smart",
    categoria: "Electrónica",
    descripcion: "Consulta pulgadas, resolución y sistema.",
    imagen: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?auto=format&fit=crop&w=700&q=80",
    precios: { CUP: null, USD: null, EUR: null },
    etiqueta: "Catálogo"
  },
  {
    id: "microondas-001",
    nombre: "Horno microondas",
    categoria: "Cocina",
    descripcion: "Consulta capacidad, potencia y funciones.",
    imagen: "https://images.unsplash.com/photo-1585659722983-3a675dabf23d?auto=format&fit=crop&w=700&q=80",
    precios: { CUP: null, USD: null, EUR: null },
    etiqueta: "Catálogo"
  }
];