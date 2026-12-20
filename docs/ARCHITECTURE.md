# Arquitectura de QAmpus · UNI-02B.5

## Punto de partida

El repositorio contiene el índice compartido de Mecatrónica FI-UNAM 2016, el importador, pruebas curriculares y el contrato de recursos. La interfaz v3.1 está migrada a TypeScript y Vite. El índice y el mapa usan el catálogo compartido. La aplicación carga ese JSON una vez y usa sus ID para enlazar subtemas.

| Módulo actual | Función |
| --- | --- |
| `src/main.ts` | Inicio, índice, mapa, búsqueda, enlaces de subtema y navegación entre secciones |
| `src/catalog.ts` | Tipos curriculares y utilidades de presentación |
| `src/resources.ts` | Explorador, filtros, ventanas y copiado de prompts |
| `src/demo.ts` | Material ilustrativo de la clave 1540, separado del currículo |
| `src/styles.css` | Identidad y disposición adaptable |

El generador de `scripts/resources.mjs` y el complemento de Vite comparten la misma validación. `src/library.ts` consulta el índice real y separa la visualización de HTML local del renderizador de demostración. Cada página se carga en un iframe con permisos de scripts y origen opaco, también en una pestaña independiente. Solo se admiten paquetes revisados. Quedan pendientes las integraciones y la gestión del historial personal.

HBL-Suite abre Universidad mediante un enlace configurable. HBL-University debe funcionar también por sí solo, bajo una subruta y sin servidor de aplicación. No acoplar su arranque a Drive, Tsukinome ni a una cuenta personal.

## Responsabilidades y destinos previstos

| Ubicación | Responsabilidad |
| --- | --- |
| `curriculum/catalog.json` | Fuente compartida de las asignaturas y su jerarquía. Conservar los ID del índice. |
| `apps/`, `resources/`, `prompts/` | Paquetes locales revisados, referencias externas o bibliográficas y textos Markdown. Cada carpeta de recurso tiene un [resource.json](RESOURCES.md). |
| `schemas/`, `scripts/` | Contratos, importación y futura validación y generación de índices. |
| `src/core/`, `src/components/`, `src/styles/` | Navegación, controles reutilizables e identidad visual. |
| `src/modules/` | Plan de estudios, recursos, prompts, vida académica y evaluaciones como módulos separados. |
| `src/services/`, `src/integrations/` | Acceso al catálogo, persistencia local y adaptadores de servicios externos. |
| `tests/`, `dist/` | Pruebas futuras y salida estática regenerable. Las pruebas actuales viven en scripts. |

## Flujo de datos

1. El generador descubre las fichas en las tres raíces y valida su estructura y vínculos. Los ejemplos de documentación quedan fuera.
2. Genera un índice por ID y otro por destino curricular. Deriva las relaciones de las fichas. Nunca exigir una segunda edición manual. Ordenar por ID para que la salida sea reproducible.
3. La página de un nodo consulta sus recursos directos. La vista de materia agrega los descendientes, elimina duplicados por ID y muestra todas las procedencias. Se cuentan ejercicios, no sus archivos. Los prompts tienen contador independiente.
4. Publicar únicamente recursos activos revisados y sus dependencias autorizadas. Resolver rutas desde la base de despliegue. Cargar el contenido al abrirlo, sin ejecutar aplicaciones durante la indexación.

## Navegación y aceptación

- Conservar las dos entradas superiores, Plan de estudios y Vida académica. Separar la posición curricular del semestre real, intentos y calificaciones.
- Tarjetas desplegables como el índice y mapa vertical por semestre. Temas con divisor continuo y subtemas con divisor discontinuo. Permitir enlaces internos y restaurar posición, filtros y selección al regresar.
- Ruta piloto disponible `#/materia/1540/tema/8/subtema/8.3`. Desde la búsqueda, las tarjetas y el mapa debe resolverse el mismo ID `FI-MEC-2016-1540-8.3`. La vista independiente de un material local activo se abre con `?material=REC-000001` bajo la base de la aplicación.
- Cero recursos oculta el acceso de materiales sin ocultar prompts. Uno abre directamente, dos o tres muestran una ventana compacta y cuatro o más abren el explorador. Mantener acceso al explorador por materia, búsqueda, filtros y categorías plegables con icono y contador.
- Los prompts se copian contraídos y se usan en una IA externa. No requieren integración con un modelo.
- Para probar el flujo completo usar 8.4, un ejercicio compuesto y uno unificado. Verificar apertura externa, regreso con el botón del navegador y ausencia de enlaces personales en una sesión limpia.

## Identidad híbrida

Q dorada punteada y «Ampus» convencional. El marco muestra identificación, versión, contexto y regreso a QAmpus. Las aplicaciones conservan su composición, tipografía, gráficos y controles. El visor aporta el marco a las heredadas.

| Área | Color de la v3.1 |
| --- | --- |
| Ciencias Básicas | #F2C516 |
| Ciencias de la Ingeniería | #55BDEC |
| Ingeniería Aplicada | #194AC1 |
| Ciencias Sociales y Humanidades | #239450 |
| Otras Asignaturas Convenientes | #EF801B |
| Movilidad | #778492 |

Acompañar el color con texto. Mantener separados los indicadores de área y los estados de cursamiento.

## Privacidad e integraciones

Tsukinome será transversal y conservará libros, notas y ubicaciones. QAmpus podrá vincular un ID de libro con varios nodos. Revisar las coincidencias por nombre antes de traducir las materias actuales a ID curriculares. No exponer una biblioteca personal al compartir el plan.

Reservar IndexedDB para historial, evaluaciones y enlaces personales, y localStorage para preferencias. Sincronización mediante Gist solo como fase futura con cifrado local. Ningún secreto debe formar parte del sitio. Mantener los vínculos privados fuera del catálogo compartido, incluso en borradores.

Las miniaplicaciones externas se abren de forma independiente. Para HTML revisado, usar un visor aislado con los permisos mínimos. No combinar permisos de scripts y mismo origen en HTML del propio dominio. Una pestaña nueva por sí sola no aísla los datos de un mismo origen. Si no puede garantizarse el aislamiento, no habilitar contenido sin revisar.
