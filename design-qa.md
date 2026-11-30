# Revisión visual — defensa DDP1109

## Referencia

- Visual elegido: segunda propuesta generada, composición oscura con paisaje y diagrama ADDIE interactivo.
- Archivo fuente: `C:\Users\MINEDUCYT\.codex\generated_images\01a20592-801f-7622-9312-4508e8bf63bf\exec-0df37c26-919e-47bd-9ae5-abdab7ae2741.png`
- Estado inicial: portada, fase Análisis seleccionada; primera estrategia desplegada.

## Capturas de implementación

- Escritorio: `public/evidencias/captura-defensa-escritorio.png` — 1440 × 900 px.
- Vista móvil: revisada en Chrome con el breakpoint móvil activo. La emulación de 390 px físicos reportó un viewport CSS de 487 px; ancho de documento 468 px, ancho del titular 425 px y menú móvil presente. Sin desbordamiento horizontal del documento.
- Densidad: media; una columna de contenido por bloque, con interacciones puntuales para ADDIE, menú, estrategia y enlaces.

## Evidencias observadas

- La portada usa paisaje de El Salvador, jerarquía oscura académica y ADDIE seleccionable.
- El encabezado se ajustó para presentar el lema en tres líneas en escritorio.
- Las dos imágenes de la vista pública MoodleCloud cargaron correctamente y están rotuladas como evidencias reales.
- La selección de la fase Diseño actualiza el panel explicativo.
- La navegación móvil llega a la sección Unidad; las tarjetas de estrategia se despliegan.
- Se identifica que el contenido interno MoodleCloud requiere clave y que las capturas internas están pendientes.
- `npm run build` finalizó correctamente con Vite.

## Ajustes realizados

- Reduje el tamaño máximo del titular de escritorio para conservar sus tres líneas previstas.
- Reduje la escala del titular en el breakpoint móvil para mantenerlo dentro de la columna disponible.
- Configuré la ruta base de Vite para `Mari0ramirez/PROYECTOFINALESTUDIOSSOCIALES`.

## Resultado final

passed
