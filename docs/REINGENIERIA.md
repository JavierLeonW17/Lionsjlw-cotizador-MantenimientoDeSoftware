# Reingeniería del cotizador (Actividad 6)

Técnica aplicada: **reingeniería** por medio de **refactorización** (SWEBOK v3, cap. 5, sección 4.2). El objetivo es reorganizar el código para que sea más fácil de mantener **sin cambiar lo que ve el usuario**.

## Problemas encontrados

| # | Problema | Riesgo |
|---|----------|--------|
| 1 | `calcular()` lee el formulario, calcula, arma el HTML y guarda el historial | Un cambio pequeño puede dañar otra parte |
| 2 | Reglas de negocio escritas a mano en varios lugares (zonas, 12/50 unidades, 500, 5) | Cambiar un precio obliga a buscar en todo el código |
| 3 | El precio de cada zona se leía del `value` de la casilla en el HTML | El precio depende de la pantalla |
| 4 | `calcularDescuento` se llamaba dos veces y el resultado se armaba con `innerHTML` | Código repetido y práctica insegura |
| 5 | 13 nombres globales y ninguna prueba automática | Choques de nombres y cambios sin verificar |

## Nueva estructura

```
js/config.js      Reglas de negocio (zonas, descuentos, límites, historial)
js/catalogo.js    Productos y precios
js/cotizador.js   Cálculo y validación (funciones puras, sin HTML)
js/historial.js   Guardado en el navegador
js/app.js         Solo interfaz: lee el formulario y muestra resultados
tests/            Pruebas de caracterización y unitarias
```

## Cómo verificar

```bash
npm test                          # 6 pruebas unitarias (Node.js 18 o superior)
python3 tests/caracterizacion.py  # 19 casos + 3 controles contra la versión original
```

## Resultado

| Indicador | Antes | Después |
|-----------|-------|---------|
| Nombres globales | 13 | 4 |
| Funciones de cálculo que usan el HTML | 2 | 0 |
| Funciones de negocio que se pueden probar sin navegador | 2 | 5 |
| Pruebas automáticas | 0 | 6 unitarias + 22 de caracterización |
| Casos con la misma salida que la versión original | — | 22 de 22 |
