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

// HU-02: zonas de estampado. El frente está incluido en el precio base.
const ZONAS = [
  { id: "frente",  nombre: "Frente (incluida)", precio: 0 },
  { id: "espalda", nombre: "Espalda",           precio: 12000 },
  { id: "manga",   nombre: "Manga",             precio: 8000 }
];

// Dibuja las casillas de zonas; solo se muestran si el producto es una prenda.
function cargarZonas() {
  const contenedor = document.getElementById("zonas");
  const producto = CATALOGO.find(p => p.id === document.getElementById("producto").value);
  contenedor.innerHTML = "";
  if (!producto || !producto.prenda) return;

  const titulo = document.createElement("p");
  titulo.className = "subtitulo";
  titulo.textContent = "Zonas de estampado";
  contenedor.appendChild(titulo);

  ZONAS.forEach(z => {
    const etiqueta = document.createElement("label");
    etiqueta.className = "opcion";
    const casilla = document.createElement("input");
    casilla.type = "checkbox";
    casilla.value = z.precio;
    if (z.precio === 0) { casilla.checked = true; casilla.disabled = true; }
    const extra = z.precio ? ` (+${formato.format(z.precio)})` : "";
    etiqueta.append(casilla, ` ${z.nombre}${extra}`);
    contenedor.appendChild(etiqueta);
  });
}

// Suma el costo de las zonas adicionales marcadas (por unidad).
function calcularCostoZonas() {
  let costo = 0;
  document.querySelectorAll("#zonas input:checked").forEach(c => costo += Number(c.value));
  return costo;
}

// HU-03: descuento por volumen. Devuelve un porcentaje entre 0 y 1.
// 12 a 49 unidades: 10 %; 50 o más: 20 %; menos de 12: sin descuento.
function calcularDescuento(cantidad) {
  if (cantidad >= 50) return 0.20;
  if (cantidad >= 12) return 0.10;
  return 0;
}

// HU-04: valida los datos del formulario. Devuelve un mensaje de error o "".
function validar(datos) {
  if (datos.cliente === "") return "Ingresa el nombre del cliente.";
  if (!Number.isInteger(datos.cantidad) || datos.cantidad <= 0) {
    return "La cantidad debe ser un número entero mayor que cero.";
  }
  if (datos.cantidad > 500) {
    return "Para más de 500 unidades solicita una cotización especial.";
  }
  return "";
}

// HU-05: historial de las últimas 5 cotizaciones, guardado en el navegador.
const CLAVE_HISTORIAL = "historialLJW";

function leerHistorial() {
  try {
    return JSON.parse(localStorage.getItem(CLAVE_HISTORIAL)) || [];
  } catch (e) {
    return [];
  }
}

function guardarEnHistorial(cotizacion) {
  const historial = leerHistorial();
  historial.unshift(cotizacion);
  try {
    localStorage.setItem(CLAVE_HISTORIAL, JSON.stringify(historial.slice(0, 5)));
  } catch (e) {
    // Si el navegador no permite guardar, el cotizador sigue funcionando.
  }
  mostrarHistorial();
}

function mostrarHistorial() {
  const lista = document.getElementById("historial");
  const historial = leerHistorial();
  lista.innerHTML = "";
  if (historial.length === 0) {
    lista.innerHTML = "<li>Aún no hay cotizaciones.</li>";
    return;
  }
  historial.forEach(c => {
    const li = document.createElement("li");
    li.textContent = `${c.fecha} – ${c.cliente}: ${c.cantidad} × ${c.producto} = ${formato.format(c.total)}`;
    lista.appendChild(li);
  });
}

function calcular(evento) {
  evento.preventDefault();

  const datos = {
    cliente: document.getElementById("cliente").value.trim(),
    productoId: document.getElementById("producto").value,
    cantidad: Number(document.getElementById("cantidad").value || NaN)
  };

  const error = validar(datos);
  document.getElementById("mensajeError").textContent = error;
  if (error) {
    document.getElementById("resultado").textContent = "Corrige los datos para ver el precio.";
    return;
  }

  const producto = CATALOGO.find(p => p.id === datos.productoId);
  const precioUnitario = producto.precioBase + calcularCostoZonas();
  const subtotal = precioUnitario * datos.cantidad;
  const descuento = subtotal * calcularDescuento(datos.cantidad);
  const total = subtotal - descuento;

  document.getElementById("resultado").innerHTML = `
    <p>${datos.cantidad} × ${producto.nombre} (${formato.format(precioUnitario)} c/u)</p>
    <p>Subtotal: ${formato.format(subtotal)}</p>
    <p>Descuento (${calcularDescuento(datos.cantidad) * 100} %): ${formato.format(descuento)}</p>
    <p class="total">Total: ${formato.format(total)}</p>`;

  guardarEnHistorial({
    cliente: datos.cliente,
    producto: producto.nombre,
    cantidad: datos.cantidad,
    total,
    fecha: new Date().toLocaleString("es-CO")
  });
}

cargarProductos();
cargarZonas();
mostrarHistorial();
document.getElementById("producto").addEventListener("change", cargarZonas);
document.getElementById("formCotizacion").addEventListener("submit", calcular);
