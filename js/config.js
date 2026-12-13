// Reglas de negocio del cotizador LionsJLW Studio.
// Si cambia un precio, un descuento o un límite, solo se modifica este archivo.
const CONFIG = Object.freeze({
  // HU-02: zonas de estampado para prendas. El frente está incluido en el precio base.
  zonas: [
    { id: "frente",  nombre: "Frente (incluida)", precio: 0 },
    { id: "espalda", nombre: "Espalda",           precio: 12000 },
    { id: "manga",   nombre: "Manga",             precio: 8000 }
  ],
  // HU-03: descuento por volumen, de la regla más alta a la más baja.
  descuentos: [
    { desde: 50, porcentaje: 0.20 },
    { desde: 12, porcentaje: 0.10 }
  ],
  // HU-04: cantidad máxima que se cotiza en línea.
  cantidadMaxima: 500,
  // HU-05: historial guardado en el navegador.
  historial: { clave: "historialLJW", maximo: 5 }
});

// Permite usar el mismo archivo en las pruebas con Node.js.
if (typeof module !== "undefined") module.exports = CONFIG;
