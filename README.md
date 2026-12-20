# HBL-University

QAmpus es el módulo universitario de [HBL-Suite](https://github.com/KironBz/HBL-Suite). El [catálogo compartido](curriculum/catalog.json) de Mecatrónica FI-UNAM 2016 ya forma parte del repositorio. No hace falta importar el HTML para consultarlo.

## UNI-02B.5 · Ejecutar QAmpus

Usa Node 24 en la raíz del proyecto. En un Codespace existente, actualiza primero con `git pull --ff-only`. Instala las dependencias del archivo de bloqueo y arranca el servidor.

```bash
npm ci
npm run dev
```

Abre el puerto privado 5173 desde **Puertos** en Codespaces. Conserva la ruta `/HBL-University/` al final del enlace. En local usa [QAmpus](http://localhost:5173/HBL-University/). Detén el servidor con Ctrl+C.

La pantalla inicial lee el catálogo compartido. Busca 1540, despliega Mecánica de Sólidos y el tema 8. También puedes buscar «transformacion de esfuerzos» sin acentos para localizar 8.3.

| Comando | Qué comprueba |
| --- | --- |
| `npm test` | Pruebas del currículo y del generador con Node |
| `npm run resources` | Genera el índice en memoria, valida los paquetes e imprime los conteos |
| `npm run typecheck` | Tipos de la aplicación y de la configuración de Vite |
| `npm run build` | Tipos y compilación estática en dist |
| `npm run preview` | Sirve la última compilación en el puerto 4173 bajo la misma subruta |

## Recorrido por la interfaz v3.1

1. En **Mapa curricular**, selecciona Mecánica de Sólidos en quinto semestre. Abre el tema 8 y pulsa el número **8.3**. Guarda la URL para volver directamente a ese subtema.
2. En **Tarjetas**, busca «transformacion de esfuerzos». Comprueba que aparezca el mismo contenido. Para revisar las 106 asignaturas elige **Todo el plan**.
3. Pulsa **Probar tema 8**. En 8.2 se abre un ejercicio, en 8.3 aparece un selector y en 8.4 se abre el explorador. Prueba las categorías plegables, la copia de prompts y el filtro de bibliografía.

El plan procede de curriculum/catalog.json. Los 20 recursos y 14 prompts de Mecánica de Sólidos son ejemplos locales en src/demo.ts. Vida académica solo muestra las vistas previstas. La conexión con Tsukinome está pendiente. No subir dist ni node_modules.

## Añadir material sin editar la interfaz

1. Sigue la [guía de fichas](docs/RESOURCES.md) para crear un paquete directamente en `apps/`, `prompts/` o `resources/`. Copia la plantilla correspondiente como `resource.json`. Los ejemplos de documentación quedan fuera del índice.
2. Ejecuta `npm run resources`. Cero fichas activas es normal antes del primer registro. Revisa el material, cambia su estado a `activo` y comprueba de nuevo los conteos.
3. Con `npm run dev`, Vite reconstruye el catálogo al guardar. `npm run build` lo vuelve a generar en `dist/resource-data/`. Versiona únicamente la ficha y sus archivos fuente autorizados.

Sin fichas activas se conserva el recorrido de demostración. Cuando se registra la primera, la navegación normal muestra solo materiales activos. **Probar tema 8** abre la demostración separada y **Volver al catálogo real** restaura el modo normal.

## Diseño técnico

- [Arquitectura y etapas pendientes](docs/ARCHITECTURE.md)
- [Cómo registrar un recurso y consultar las plantillas](docs/RESOURCES.md)
- [Esquema JSON v1](schemas/resource.schema.json)
- [Instrucciones para agentes](AGENTS.md)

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
