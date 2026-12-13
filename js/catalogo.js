// Catálogo de productos de LionsJLW Studio.
// Precio base por unidad en pesos colombianos (incluye una zona de estampado).
// prenda: true indica que se pueden elegir zonas de estampado adicionales (HU-02).
const CATALOGO = [
  { id: "camiseta", nombre: "Camiseta", precioBase: 35000, prenda: true },
  { id: "buzo",     nombre: "Buzo",     precioBase: 75000, prenda: true },
  { id: "gorra",    nombre: "Gorra",    precioBase: 30000 },
  { id: "mug",      nombre: "Mug",      precioBase: 25000 },
  { id: "termo",    nombre: "Termo",    precioBase: 45000 },
  { id: "bolso",    nombre: "Bolso de tela", precioBase: 28000 }
];

if (typeof module !== "undefined") module.exports = CATALOGO;
