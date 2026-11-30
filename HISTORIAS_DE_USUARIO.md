# Historias de usuario – LionsJLW Studio (cotizador)

Formato: *Como* [rol], *quiero* [funcionalidad], *para* [beneficio] (Cohn, 2004).
Cada historia se registra como *issue*, se implementa en su propia rama y se integra a `main` por medio de un *pull request*.

| ID | Historia | Responsable | Rama | Prioridad | Estimación |
|----|----------|-------------|------|-----------|------------|
| HU-01 | Nuevos productos en el catálogo | Brayan León | `feature/hu01-nuevos-productos` | Alta | 1 punto |
| HU-02 | Zonas de estampado | Brayan León | `feature/hu02-zonas-estampado` | Alta | 3 puntos |
| HU-03 | Descuento por volumen | Brayan León | `feature/hu03-descuento-volumen` | Media | 2 puntos |
| HU-04 | Validación del formulario | Brayan León | `feature/hu04-validacion` | Alta | 2 puntos |
| HU-05 | Historial de cotizaciones | Brayan León | `feature/hu05-historial` | Media | 3 puntos |

---

## HU-01 – Nuevos productos en el catálogo
**Como** cliente de LionsJLW, **quiero** poder cotizar termos y bolsos personalizados, **para** encargar más tipos de artículos en un mismo lugar.

**Criterios de aceptación**
1. La lista *Producto* muestra **Termo** ($45.000) y **Bolso de tela** ($28.000), además de los cuatro productos existentes.
2. Al seleccionar un producto nuevo, el total se calcula con su precio base.

**Archivo a modificar:** `js/catalogo.js`

---

## HU-02 – Zonas de estampado
**Como** cliente, **quiero** elegir en qué zonas se estampa mi prenda (frente, espalda, manga), **para** conocer el precio real de un diseño con varias zonas.

**Criterios de aceptación**
1. Para prendas (camiseta y buzo) el formulario muestra casillas para *Frente* (incluida), *Espalda* (+$12.000) y *Manga* (+$8.000).
2. El precio unitario suma el valor de cada zona adicional seleccionada.
3. Si no se marca ninguna zona adicional, el precio es el precio base.
4. Para artículos que no son prendas (gorra, mug, termo, bolso) las zonas no se muestran ni se cobran.

**Archivos a modificar:** `js/catalogo.js` (marcar las prendas) y `js/app.js` (función `calcularCostoZonas` y nueva función `cargarZonas`)

---

## HU-03 – Descuento por volumen
**Como** empresa que compra uniformes, **quiero** recibir un descuento cuando pido muchas unidades, **para** reducir el costo de pedidos grandes.

**Criterios de aceptación**
1. De 12 a 49 unidades: 10 % de descuento.
2. 50 unidades o más: 20 % de descuento.
3. Menos de 12 unidades: sin descuento.
4. El resultado muestra el valor del descuento aplicado.

**Archivo a modificar:** `js/app.js` (función `calcularDescuento`)

---

## HU-04 – Validación del formulario
**Como** administrador de la tienda, **quiero** que el cotizador no acepte datos incompletos o inválidos, **para** evitar cotizaciones erróneas.

**Criterios de aceptación**
1. Si el nombre del cliente está vacío se muestra: *"Ingresa el nombre del cliente."*
2. Si la cantidad está vacía, es decimal o no es mayor que 0 se muestra: *"La cantidad debe ser un número entero mayor que cero."*
3. Si la cantidad supera 500 se muestra: *"Para más de 500 unidades solicita una cotización especial."*
4. Mientras exista un error no se calcula el precio.

**Archivo a modificar:** `js/app.js` (función `validar`)

---

## HU-05 – Historial de cotizaciones
**Como** vendedor, **quiero** ver las últimas cotizaciones realizadas, **para** hacer seguimiento a los clientes sin volver a calcular.

**Criterios de aceptación**
1. Cada cotización calculada se guarda en el navegador (`localStorage`).
2. La sección *Historial* muestra las últimas 5 cotizaciones (cliente, producto, cantidad, total y fecha).
3. El historial se conserva al recargar la página.

**Archivo a modificar:** `js/app.js` (función `guardarEnHistorial` y nueva función `mostrarHistorial`)
