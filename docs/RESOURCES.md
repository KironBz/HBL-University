# Cómo registrar material · Contrato v1

El [esquema de resource.json](../schemas/resource.schema.json) define una ficha por recurso lógico. Las [plantillas](examples/) contienen datos ficticios en estado borrador. Los archivos y las referencias indicados son ilustrativos. El generador automático se implementará después.

## Ejemplo de alta

Para un simulador del círculo de Mohr, elige un ID libre y estable. Crea `apps/REC-000001-circulo-mohr/`, coloca ahí el HTML y sus dependencias y copia la [ficha de simulador](examples/simulador.json) como `resource.json`. Ajusta nombre, ID, versión, destinos y dimensiones. Las rutas de contenido parten de la carpeta de la ficha. Usa `index.html` como entrada local para HTML.

Para vincularlo también con 8.3 basta con editar un solo campo en esa ficha.

```json
{
  "destinos": ["FI-MEC-2016-1540-8.3", "FI-MEC-2016-1540-8.4"]
}
```

Ambos destinos se conservan al consultarlo desde la materia 1540. El simulador se cuenta una vez. Nunca se requiere modificar el navegador ni copiar el simulador a otra carpeta.

## Variantes

| Plantilla | Carpeta de ejemplo | Contenido |
| --- | --- | --- |
| [Local](examples/simulador.json) | `apps/REC-000001-circulo-mohr/` | HTML autocontenido o aplicación con dependencias. Para un ejercicio unificado usa EJE. |
| [Compuesto](examples/ejercicio.json) | `apps/REC-000002-transformacion/` | EJE con dos o más componentes locales titulados. Para unificarlo sustituye componentes por ubicacion, aumenta la versión y conserva ID y destinos. |
| [Externo](examples/externo.json) | `resources/REC-000003-laboratorio/` | URL HTTPS compartible. Apertura externa en esta versión. |
| [Prompt](examples/prompt.json) | `prompts/PRM-000001-comprobar/` | El nombre es el título. El archivo Markdown contiene el texto íntegro que se copia. |
| [Bibliografía](examples/bibliografia.json) | `resources/BIB-000001-lectura/` | ID de Tsukinome como texto y, opcionalmente, una indicación de lectura. Sin credenciales, ejemplares ni notas privadas. |

## Reglas de edición

- `esquema` identifica el contrato. `version` identifica la revisión del material con tres números separados por puntos. El ID consta de REC, PRM o BIB, guion y seis dígitos. El sufijo descriptivo de la carpeta puede cambiar. Nunca reutilizar un ID retirado.
- `estado` admite borrador, activo o archivado. Solo activo puede llegar al índice de distribución. Un borrador en Git sigue siendo visible para quien pueda leer el repositorio.
- `destinos` admite uno o varios ID de materia, tema, subtema o apartado. Copiar los valores exactos desde [el catálogo](../curriculum/catalog.json). Las relaciones son independientes del archivo físico y se declaran una vez en la ficha.
- `complementarios` enlaza otros REC con identidad propia. Los componentes internos de un ejercicio no necesitan ID de recurso.
- `apertura.modo` admite compacta, integrada y externa. En las dos primeras se ofrece también otra pestaña. Externa obliga a salir del visor. Para recursos locales, comparar anchoMinimo y altoMinimo en píxeles CSS con el área útil disponible. Si no cabe, ofrecer únicamente la apertura independiente autorizada. El peso por sí solo no determina el modo.
- La categoría expresa el uso pedagógico. El archivo determina el formato local. Los nombres de ruta admiten letras ASCII, cifras, guion y guion bajo, con extensión de archivo. Evitar espacios y rutas absolutas.

| Códigos | Categorías en el mismo orden |
| --- | --- |
| TEO · APU · EJE · DIA | Teoría · Apuntes · Ejercicios · Diagramas |
| SIM · CAL · FOR · GUI | Simuladores · Calculadoras · Formularios · Guías |
| EXA · LAB · PRO · DOC | Exámenes · Laboratorios · Proyectos · Documentos |
| VID · NBK · HER · OTR | Videos · Notebooks · Herramientas · Otros |
| PRM · BIB | Prompts · Bibliografía |

## Controles

El esquema Draft 2020-12 comprueba campos, variantes, tipos, patrones, repeticiones dentro de destinos y combinaciones de apertura. Las plantillas incluyen una referencia relativa al esquema para el editor.

El generador futuro deberá rechazar ID duplicados entre carpetas, prefijos incongruentes, nodos o complementarios inexistentes, autorreferencias, archivos ausentes, rutas que salgan del paquete, prompts vacíos y referencias activas a material inactivo. La revisión humana decide los permisos de publicación y comprueba enlaces y dependencias. El esquema por sí solo no lee archivos, no autoriza código y no comprueba la existencia de libros.
