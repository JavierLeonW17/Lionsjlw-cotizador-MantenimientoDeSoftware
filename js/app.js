// Lógica principal del cotizador LionsJLW Studio.

const formato = new Intl.NumberFormat("es-CO", {
  style: "currency", currency: "COP", maximumFractionDigits: 0
});

// Llena la lista de productos a partir del catálogo.
function cargarProductos() {
  const select = document.getElementById("producto");
  CATALOGO.forEach(p => {
    const opcion = document.createElement("option");
    opcion.value = p.id;
    opcion.textContent = `${p.nombre} – ${formato.format(p.precioBase)}`;
    select.appendChild(opcion);
  });
}

// HU-02: costo adicional por zonas de estampado (por unidad).
function calcularCostoZonas() {
  return 0;
}

// HU-03: descuento por volumen. Devuelve un porcentaje entre 0 y 1.
function calcularDescuento(cantidad) {
  return 0;
}

// HU-04: valida los datos del formulario. Devuelve un mensaje de error o "".
function validar(datos) {
  return "";
}

// HU-05: guarda y muestra el historial de cotizaciones.
function guardarEnHistorial(cotizacion) {
  // pendiente
}

function calcular(evento) {
  evento.preventDefault();

  const datos = {
    cliente: document.getElementById("cliente").value.trim(),
    productoId: document.getElementById("producto").value,
    cantidad: parseInt(document.getElementById("cantidad").value, 10)
  };

  const error = validar(datos);
  document.getElementById("mensajeError").textContent = error;
  if (error) return;

  const producto = CATALOGO.find(p => p.id === datos.productoId);
  const precioUnitario = producto.precioBase + calcularCostoZonas();
  const subtotal = precioUnitario * datos.cantidad;
  const descuento = subtotal * calcularDescuento(datos.cantidad);
  const total = subtotal - descuento;

  document.getElementById("resultado").innerHTML = `
    <p>${datos.cantidad} × ${producto.nombre} (${formato.format(precioUnitario)} c/u)</p>
    <p>Subtotal: ${formato.format(subtotal)}</p>
    <p>Descuento: ${formato.format(descuento)}</p>
    <p class="total">Total: ${formato.format(total)}</p>`;

  guardarEnHistorial({
    cliente: datos.cliente || "Sin nombre",
    producto: producto.nombre,
    cantidad: datos.cantidad,
    total,
    fecha: new Date().toLocaleString("es-CO")
  });
}

cargarProductos();
document.getElementById("formCotizacion").addEventListener("submit", calcular);
