// Lógica de negocio del cotizador (sin acceso al HTML).
// Cada función recibe datos y devuelve un resultado, por eso se puede probar
// con Node.js sin abrir el navegador.
const Cotizador = (() => {
  // Si se usa desde Node.js (pruebas), se cargan la configuración y el catálogo.
  const config = typeof CONFIG !== "undefined" ? CONFIG : require("./config.js");
  const catalogo = typeof CATALOGO !== "undefined" ? CATALOGO : require("./catalogo.js");

  function buscarProducto(id) {
    return catalogo.find(p => p.id === id) || null;
  }

  // HU-02: suma el valor de las zonas adicionales. Solo aplica a prendas.
  function costoZonas(producto, zonasIds) {
    if (!producto || !producto.prenda) return 0;
    return config.zonas
      .filter(z => zonasIds.includes(z.id))
      .reduce((total, z) => total + z.precio, 0);
  }

  // HU-03: porcentaje de descuento (entre 0 y 1) según la cantidad.
  function porcentajeDescuento(cantidad) {
    const regla = config.descuentos.find(r => cantidad >= r.desde);
    return regla ? regla.porcentaje : 0;
  }

  // HU-04: devuelve el mensaje de error o "" si los datos son válidos.
  function validar(datos) {
    if (!datos.cliente) return "Ingresa el nombre del cliente.";
    if (!Number.isInteger(datos.cantidad) || datos.cantidad <= 0) {
      return "La cantidad debe ser un número entero mayor que cero.";
    }
    if (datos.cantidad > config.cantidadMaxima) {
      return `Para más de ${config.cantidadMaxima} unidades solicita una cotización especial.`;
    }
    if (!buscarProducto(datos.productoId)) return "Selecciona un producto del catálogo.";
    return "";
  }

  // Calcula la cotización completa. Los valores se redondean a pesos enteros.
  function cotizar(datos) {
    const producto = buscarProducto(datos.productoId);
    const precioUnitario = producto.precioBase + costoZonas(producto, datos.zonas || []);
    const subtotal = precioUnitario * datos.cantidad;
    const porcentaje = porcentajeDescuento(datos.cantidad);
    const descuento = Math.round(subtotal * porcentaje);
    return {
      cliente: datos.cliente,
      producto: producto.nombre,
      cantidad: datos.cantidad,
      precioUnitario,
      subtotal,
      porcentaje,
      descuento,
      total: subtotal - descuento
    };
  }

  return { buscarProducto, costoZonas, porcentajeDescuento, validar, cotizar };
})();

if (typeof module !== "undefined") module.exports = Cotizador;
