// Pruebas unitarias del cotizador. Ejecutar con: npm test  (o node --test)
const test = require("node:test");
const assert = require("node:assert/strict");
const Cotizador = require("../js/cotizador.js");

const datos = (extra) => ({ cliente: "Ana", productoId: "camiseta", cantidad: 1, zonas: [], ...extra });

test("HU-01: el catálogo incluye termo y bolso con su precio", () => {
  assert.equal(Cotizador.buscarProducto("termo").precioBase, 45000);
  assert.equal(Cotizador.buscarProducto("bolso").precioBase, 28000);
  assert.equal(Cotizador.buscarProducto("no-existe"), null);
});

test("HU-02: las zonas suman solo en prendas", () => {
  const camiseta = Cotizador.buscarProducto("camiseta");
  const mug = Cotizador.buscarProducto("mug");
  assert.equal(Cotizador.costoZonas(camiseta, []), 0);
  assert.equal(Cotizador.costoZonas(camiseta, ["frente", "espalda"]), 12000);
  assert.equal(Cotizador.costoZonas(camiseta, ["espalda", "manga"]), 20000);
  assert.equal(Cotizador.costoZonas(mug, ["espalda", "manga"]), 0);
});

test("HU-03: descuento por volumen en los límites", () => {
  assert.equal(Cotizador.porcentajeDescuento(11), 0);
  assert.equal(Cotizador.porcentajeDescuento(12), 0.10);
  assert.equal(Cotizador.porcentajeDescuento(49), 0.10);
  assert.equal(Cotizador.porcentajeDescuento(50), 0.20);
});

test("HU-04: validación de cliente, cantidad y producto", () => {
  assert.equal(Cotizador.validar(datos({ cliente: "" })), "Ingresa el nombre del cliente.");
  for (const cantidad of [0, -3, 2.5, NaN]) {
    assert.equal(Cotizador.validar(datos({ cantidad })), "La cantidad debe ser un número entero mayor que cero.");
  }
  assert.match(Cotizador.validar(datos({ cantidad: 501 })), /más de 500 unidades/);
  assert.equal(Cotizador.validar(datos({ cantidad: 500 })), "");
  assert.equal(Cotizador.validar(datos({ productoId: "x" })), "Selecciona un producto del catálogo.");
});

test("Cotización completa: 20 buzos con espalda", () => {
  const r = Cotizador.cotizar(datos({ productoId: "buzo", cantidad: 20, zonas: ["espalda"] }));
  assert.deepEqual(
    [r.precioUnitario, r.subtotal, r.porcentaje, r.descuento, r.total],
    [87000, 1740000, 0.10, 174000, 1566000]
  );
});

test("Los valores siempre quedan en pesos enteros", () => {
  for (let cantidad = 1; cantidad <= 500; cantidad++) {
    const r = Cotizador.cotizar(datos({ productoId: "bolso", cantidad }));
    assert.ok(Number.isInteger(r.descuento) && Number.isInteger(r.total), `cantidad ${cantidad}`);
  }
});
