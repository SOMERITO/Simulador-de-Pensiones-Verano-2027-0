# Simulador de Pensiones y Buscador de Cursos · Verano 2027-0 (UPC)

Herramienta interna para colaboradores UPC basada en las resoluciones oficiales **DAF-374-2026**, **DAF-375-2026** y los calendarios de pagos de **Verano 2027-0**.

## Contenido del proyecto

- `index.html`: Estructura principal con navegación tipo segmented control (`Simulador 2027-0`, `Buscador de Cursos` y `Personalizado`).
- `styles.css`: Sistema visual UPC con animaciones fluidas, gráficos SVG, alertas animadas y diseño responsivo.
- `app.js`: Script unificado con tarifas oficiales, base de los 754 cursos de Verano 2027-0 (`202701` Pregrado y `202705` EPE), lógica de cálculo, gráfico Donut SVG, buscador instantáneo y modo personalizado. *(No requiere carpeta `data/` adicional).*
- `dist/index.html`: Versión autocontenida todo-en-uno en un solo archivo HTML.

## Cómo actualizar el repositorio de GitHub

Puedes subir cualquiera de las dos opciones:
1. **Opción 3 archivos (raíz del proyecto):** Sube `index.html`, `styles.css` y `app.js` reemplazando los actuales en la rama `main`.
2. **Opción 1 solo archivo:** Sube `dist/index.html` reemplazando `index.html` en la rama `main`.

En **Settings → Pages**, asegúrate de tener seleccionada la rama `main` y la carpeta `/ (root)`.
