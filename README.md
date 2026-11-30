# LionsJLW Studio – Cotizador de estampados

Aplicación web sencilla (HTML, CSS y JavaScript) que permite cotizar prendas y artículos personalizados del emprendimiento **Lions JLW**. Se desarrolla como taller de Git y GitHub para el curso *Mantenimiento de software* de la Corporación Universitaria Iberoamericana.

## Autor

| Nombre | Correo institucional | ID Banner | Historias |
|--------|---------------------|-----------|-----------|
| Brayan Javier León Wilchez | _por completar_ | _por completar_ | HU-01 a HU-05 |

## Cómo ejecutar

1. Clonar el repositorio:
   ```bash
   git clone https://github.com/JavierLeonW17/Lionsjlw-cotizador-MantenimientoDeSoftware.git
   ```
2. Abrir `index.html` en el navegador (no requiere instalación).

## Estructura

```
├── index.html               # Interfaz del cotizador
├── css/styles.css           # Estilos
├── js/catalogo.js           # Catálogo de productos y precios
├── js/app.js                # Lógica de cálculo
├── HISTORIAS_DE_USUARIO.md  # Historias de usuario
├── docs/GUIA_TALLER_GIT.md  # Comandos usados en el taller
└── .gitignore               # Archivos que Git no debe versionar
```

## Flujo de trabajo

- `main` contiene siempre una versión funcional.
- Cada historia de usuario se registra como *issue* y se desarrolla en una rama `feature/huXX-descripcion`.
- Los cambios se integran a `main` mediante *pull request*.
- Mensajes de commit: `tipo(HU-XX): descripción` (por ejemplo, `feat(HU-03): agrega descuento por volumen`).
