# HBL-University

Catálogo curricular para [HBL-Suite](https://github.com/KironBz/HBL-Suite). Primer paso de UNI-01 para Mecatrónica FI-UNAM 2016.

## Prueba local

1. En Codespaces usa Node 24 y ejecuta `npm ci` y `npm test`.
2. Crea la carpeta privada con `mkdir -p private`. Coloca ahí tu copia local de Indice_Mecatronica_2016.html.
3. Ejecuta `npm run catalog`. También puedes indicar otra ubicación con `npm run catalog -- ruta/al/indice.html`.
4. Compara los conteos con 106 claves, 501 temas, 2358 subtemas y 40 apartados. La salida private/catalog.json queda excluida de Git. El importador se detiene si ya existe.

La extracción lee el bloque JSON sin ejecutar el HTML. Los conteos corresponden al índice inicial. Antes de cambiar los valores de control, revisar las diferencias y fuentes. Pendientes la revisión de contenido publicable, la integración con Core y la validación de seriaciones.

## Directorios

- curriculum/ guarda la especificación curricular y los futuros catálogos revisados.
- resources/ reserva metadatos publicables y asociaciones por ID.
- apps/ reserva webs revisadas.
- scripts/ guarda utilidades y pruebas.

No subir expedientes, credenciales, chats, respaldos ni enlaces privados. Revisar los archivos preparados en Git antes de publicar. La carpeta private/ es una exclusión de Git, no un control de acceso web.
