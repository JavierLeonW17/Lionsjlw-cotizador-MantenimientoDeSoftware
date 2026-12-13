// HU-05: historial de las últimas cotizaciones guardado en el navegador.
// Si el navegador no permite guardar datos, el cotizador sigue funcionando.
const Historial = (() => {
  const { clave, maximo } = CONFIG.historial;

  function leer() {
    try {
      return JSON.parse(localStorage.getItem(clave)) || [];
    } catch (e) {
      return [];
    }
  }

  function guardar(cotizacion) {
    const lista = [cotizacion, ...leer()].slice(0, maximo);
    try {
      localStorage.setItem(clave, JSON.stringify(lista));
    } catch (e) {
      // Sin almacenamiento disponible: no se guarda, pero no se detiene la app.
    }
    return lista;
  }

  return { leer, guardar };
})();
