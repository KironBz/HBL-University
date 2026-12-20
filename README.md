# HBL-University

QAmpus es el módulo universitario de [HBL-Suite](https://github.com/KironBz/HBL-Suite). El [catálogo compartido](curriculum/catalog.json) de Mecatrónica FI-UNAM 2016 ya forma parte del repositorio. No hace falta importar el HTML para consultarlo.

## UNI-02B.2 · Diseño técnico

- [Arquitectura y etapas pendientes](docs/ARCHITECTURE.md)
- [Cómo registrar un recurso y consultar las plantillas](docs/RESOURCES.md)
- [Esquema JSON v1](schemas/resource.schema.json)
- [Instrucciones para agentes](AGENTS.md)

La interfaz v3.1 aún es una maqueta independiente. Los comandos disponibles son los del importador y las pruebas curriculares. El servidor de desarrollo y la generación automática de recursos están pendientes.

## Pruebas e importación opcional

1. En Codespaces usa Node 24 y ejecuta `npm ci` y `npm test`.
2. Solo para regenerar una copia de comparación, crea la carpeta privada con `mkdir -p private`. Coloca ahí tu copia local de Indice_Mecatronica_2016.html.
3. Ejecuta `npm run catalog`. También puedes indicar otra ubicación con `npm run catalog -- ruta/al/indice.html`.
4. Compara los conteos con 106 claves, 501 temas, 2358 subtemas y 40 apartados. La salida private/catalog.json queda excluida de Git. El importador se detiene si ya existe.

La extracción lee el bloque JSON sin ejecutar el HTML. Los conteos corresponden al índice inicial. Antes de cambiar los valores de control, revisar las diferencias y fuentes. Quedan pendientes la integración con Core y la validación de seriaciones.

## Directorios

- curriculum/ contiene el catálogo compartido.
- resources/ reserva metadatos publicables y asociaciones por ID.
- apps/ reserva webs revisadas.
- scripts/ guarda utilidades y pruebas.

No subir expedientes, credenciales, chats, respaldos ni enlaces privados. Revisar los archivos preparados en Git antes de publicar. La carpeta private/ es una exclusión de Git, no un control de acceso web.
