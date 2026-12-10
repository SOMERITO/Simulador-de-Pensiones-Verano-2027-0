# Simulador de Pensiones y Buscador de Cursos · Verano 2027-0 (UPC)

Herramienta interna para colaboradores UPC basada en las resoluciones oficiales **DAF-374-2026**, **DAF-375-2026** y los calendarios de pagos de **Verano 2027-0**.

## Contenido del proyecto

- `index.html`: Estructura principal con navegación tipo segmented control (`Simulador 2027-0`, `Buscador de Cursos` y `Personalizado`).
- `styles.css`: Sistema visual UPC con animaciones fluidas, gráficos SVG, alertas animadas y diseño responsivo.
- `app.js`: Lógica de cálculo para las 4 modalidades, validaciones animadas, gráfico Donut SVG, buscador instantáneo de cursos y modo personalizado.
- `data/tarifas.js`: Tarifas, carreras, categorías, notas oficiales y calendarios de pagos para Pregrado, WS Pregrado, EPE y WS EPE.
- `data/cursos.js`: Base de datos de los 754 cursos ofertados en Verano 2027-0 (`202701` Pregrado y `202705` EPE).

## Cómo subir al repositorio de GitHub

Abre una terminal dentro de la carpeta del proyecto (`Simulador-de-Pensiones-Verano-2027-0`) y ejecuta:

```bash
git init
git add .
git commit -m "Simulador de Pensiones y Buscador de Cursos Verano 2027-0"
git branch -M main
git remote add origin https://github.com/SOMERITO/Simulador-de-Pensiones-Verano-2027-0.git
git push -u origin main
```

Luego, en GitHub ve a **Settings → Pages**, selecciona la rama `main` y la carpeta `/ (root)` para publicar el sitio.
