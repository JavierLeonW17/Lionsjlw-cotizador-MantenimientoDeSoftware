// Interfaz del cotizador LionsJLW Studio.
// Este archivo solo lee el formulario y muestra resultados; los cálculos están
// en cotizador.js, las reglas en config.js y el historial en historial.js.
(() => {
  const $ = id => document.getElementById(id);
  const formato = new Intl.NumberFormat("es-CO", {
    style: "currency", currency: "COP", maximumFractionDigits: 0
  });

  function parrafo(texto, clase) {
    const p = document.createElement("p");
    p.textContent = texto;
    if (clase) p.className = clase;
    return p;
  }

  function cargarProductos() {
    CATALOGO.forEach(p => {
      const opcion = document.createElement("option");
      opcion.value = p.id;
      opcion.textContent = `${p.nombre} – ${formato.format(p.precioBase)}`;
      $("producto").appendChild(opcion);
    });
  }

  // Muestra las casillas de zonas solo cuando el producto es una prenda.
  function cargarZonas() {
    const contenedor = $("zonas");
    const producto = Cotizador.buscarProducto($("producto").value);
    contenedor.replaceChildren();
    if (!producto || !producto.prenda) return;

    contenedor.appendChild(parrafo("Zonas de estampado", "subtitulo"));
    CONFIG.zonas.forEach(z => {
      const etiqueta = document.createElement("label");
      etiqueta.className = "opcion";
      const casilla = document.createElement("input");
      casilla.type = "checkbox";
      casilla.value = z.id;
      if (z.precio === 0) { casilla.checked = true; casilla.disabled = true; }
      const extra = z.precio ? ` (+${formato.format(z.precio)})` : "";
      etiqueta.append(casilla, ` ${z.nombre}${extra}`);
      contenedor.appendChild(etiqueta);
    });
  }

  function mostrarHistorial(lista) {
    const ul = $("historial");
    ul.replaceChildren();
    if (lista.length === 0) {
      ul.appendChild(Object.assign(document.createElement("li"), { textContent: "Aún no hay cotizaciones." }));
      return;
    }
    lista.forEach(c => {
      const li = document.createElement("li");
      li.textContent = `${c.fecha} – ${c.cliente}: ${c.cantidad} × ${c.producto} = ${formato.format(c.total)}`;
      ul.appendChild(li);
    });
  }

  function mostrarResultado(r) {
    $("resultado").replaceChildren(
      parrafo(`${r.cantidad} × ${r.producto} (${formato.format(r.precioUnitario)} c/u)`),
      parrafo(`Subtotal: ${formato.format(r.subtotal)}`),
      parrafo(`Descuento (${Math.round(r.porcentaje * 100)} %): ${formato.format(r.descuento)}`),
      parrafo(`Total: ${formato.format(r.total)}`, "total")
    );
  }

  function leerFormulario() {
    return {
      cliente: $("cliente").value.trim(),
      productoId: $("producto").value,
      cantidad: Number($("cantidad").value || NaN),
      zonas: [...document.querySelectorAll("#zonas input:checked")].map(c => c.value)
    };
  }

  function calcular(evento) {
    evento.preventDefault();
    const datos = leerFormulario();
    const error = Cotizador.validar(datos);
    $("mensajeError").textContent = error;
    if (error) {
      $("resultado").textContent = "Corrige los datos para ver el precio.";
      return;
    }
    const resultado = Cotizador.cotizar(datos);
    mostrarResultado(resultado);
    mostrarHistorial(Historial.guardar({
      cliente: resultado.cliente,
      producto: resultado.producto,
      cantidad: resultado.cantidad,
      total: resultado.total,
      fecha: new Date().toLocaleString("es-CO")
    }));
  }

  cargarProductos();
  cargarZonas();
  mostrarHistorial(Historial.leer());
  $("producto").addEventListener("change", cargarZonas);
  $("formCotizacion").addEventListener("submit", calcular);
})();
