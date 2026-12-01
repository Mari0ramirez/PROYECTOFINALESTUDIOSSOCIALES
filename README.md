# Defensa académica DDP1109

Experiencia web interactiva para presentar la propuesta de diseño instruccional sobre **Prevención y mitigación de riesgos ambientales en El Salvador**, desarrollada con React y Vite.

## Desarrollo local

Requiere Node.js 20 o superior.

```bash
npm install
npm run dev
```

Vite muestra la dirección local al iniciar el servidor.

## Contenido editable

- `src/data/contenido.js`: textos de la propuesta, fases ADDIE, ruta, evaluación y enlaces a recursos.
- `src/App.jsx`: secciones, navegación e interacciones.
- `src/index.css`: estilos responsive y paleta visual.
- `public/evidencias/`: imágenes reales de la vista pública del aula MoodleCloud. Las capturas internas se incorporarán cuando el equipo disponga de acceso autorizado.

## GitHub Pages

La base de Vite está configurada para el repositorio `Mari0ramirez/PROYECTOFINALESTUDIOSSOCIALES`.

1. Sube los cambios a la rama `main`.
2. En GitHub, abre **Settings → Pages** y selecciona **GitHub Actions** como fuente.
3. El workflow `.github/workflows/deploy.yml` construye y publica el sitio en cada actualización de `main`.

Para generar la versión de producción localmente:

```bash
npm run build
```

El resultado se guarda en `dist/`.

## Controles

- Menú lateral: navegar entre las partes de la defensa.
- Modo presentación: botón superior o tecla `P`; muestra una sección por diapositiva, con transición y barra de avance.
- En modo presentación, usa los botones **Anterior** y **Siguiente**, o las flechas `←`, `→`, `↑` y `↓`; `PageUp` y `PageDown` también cambian de sección.
- La barra fija mantiene el nombre de la sección actual, el progreso y la opción para salir. En secciones extensas, el contenido se desplaza dentro de la diapositiva.
- Pulsa `Esc` o **Salir** para volver al recorrido normal.
- En celular, el menú se abre con el botón de tres líneas.

## Fuentes de contenido

La secuencia sigue el brief académico del equipo y el contenido curricular compartido. Las imágenes del curso etiquetadas como reales se obtuvieron de su vista pública; el interior de MoodleCloud requiere clave de invitado. El proyecto no incluye métricas ni resultados estudiantiles inventados.
