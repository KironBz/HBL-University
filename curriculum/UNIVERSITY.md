# Universidad · Mecatrónica 2016

**Acordado.** Dos entradas principales. El mapa curricular responde «¿qué puedo estudiar?» y Vida académica responde «¿qué cursé y qué puedo inscribir?». El buscador permite filtrar los recursos desde ambas. El alcance se limita al plan 2016 de Ingeniería Mecatrónica de la FI-UNAM.

## Recuperar el índice ya construido

El archivo de trabajo Indice_Mecatronica_2016.html contiene un bloque JSON con id catalog. En la copia revisada, id_plan vale FI-MEC-2016. Conservar fuentes, orden, notas, páginas, contenidos variables, seriaciones y relaciones con semestres. La siguiente comprobación local es una referencia de migración, no una certificación del programa oficial.

| Unidad | Recuento de control |
|---|---:|
| Claves de asignatura incluidas las alternativas | 106 |
| Temas | 501 |
| Subtemas | 2,358 |
| Apartados dentro de subtemas | 40 |

1. Leer el bloque como JSON sin ejecutar scripts del archivo. Registrar la versión y procedencia del índice.
2. Recorrer asignaturas, temas, subtemas y apartados respetando sus IDs. Mantener la relación de cada asignatura con semestres_mapa. Conservar el catálogo completo de optativas al final.
3. Verificar claves únicas, integridad de padres, conteos y enlaces de seriación. Si cambian, generar una comparación antes de reemplazar datos.
4. Revisar los resultados con Mecánica de Sólidos, clave 1540, semestre curricular 5, tema 8. Abrir 8.3 desde búsqueda y desde el índice. Ambas rutas deben mostrar la misma página.
5. Separar contenido publicable de adjuntos personales antes de generar el catálogo estático. No inferir que se deben cursar las 106 opciones.

## Mapa y fichas

La materia presenta nombre, clave, créditos, programa, Drive y accesos opcionales a Biblioteca o NotebookLM. El cuerpo ofrece temario desplegable, evaluaciones por cursamiento y recursos generales. Cada tema y subtema tiene URL interna propia y sus recursos relacionados. Mostrar contadores discretos de webs y evaluaciones. El perfil privado puede añadir al pie un cuadro con periodo, profesor, modalidad, resultado y veces cursada.

| Estado | Apariencia inicial | Comportamiento |
|---|---|---|
| Acreditada | Verde y etiqueta | Consultar recursos e historial |
| Cursando | Azul y etiqueta | Destacar el periodo activo |
| Cursada sin acreditar | Naranja y etiqueta | Conservar todos los intentos |
| Por cursar | Gris y etiqueta | Acceso al programa y a material anticipado |
| Sujeta a validación | Insignia independiente | Separar proyección y resultado confirmado |

El color identifica situación académica. La cantidad de material se indica con cifras. Si hay recursamiento activo, prima «Cursando» con el historial anterior disponible.

## Evaluaciones y ejemplos

Una evaluación permite elegir toda la materia, temas completos, subtemas concretos o cobertura por confirmar. Permitir copiar la selección de uno o varios parciales y ajustarla. Guardar una instantánea de la selección y su origen para evitar que una modificación posterior cambie un final ya presentado.

**Caso de aceptación de Mecánica de Sólidos.** Crear tres parciales. Construir la primera vuelta del final con la unión del primero y tercero, y la segunda con el tercero. Dejar pendiente la cobertura exacta del segundo parcial hasta revisarla. Una web asociada al tercero puede encontrarse en ambas vueltas. No presentar un ejercicio del primer parcial como parte de la segunda vuelta.

Cada ejercicio puede enlazar original en Drive, solución, diagramas, simulador y formulario. Si existe el vínculo complementario, ofrecer «Abrir juntos». Resolución a la izquierda y diagramas a la derecha, desplazamiento independiente, separación ajustable e intercambio. En móvil alternar los dos paneles conservando la posición. La teoría es consulta opcional. Los simuladores de resolución presentan las fórmulas antes de la sustitución cuando corresponda. Un simulacro cronometrado admite banco de preguntas, cierre al agotar el tiempo y revisión razonada de aciertos y errores.

Clasificación opcional de apuntes · Thy teoría, Shw ejemplos, Tsk ejercicios, Tmp fórmulas y Rlt resultados. Admitir PDF, referencias LaTeX y webs. Un ejemplo de examen conserva su valor aunque se consulte una sola vez.

## Vida académica

Tomar como referencia privada el simulador curricular e inscripción existente. Su almacenamiento anterior usa fi_unam_mecatronica_2016_sim_v1. Preferir exportación desde la aplicación original e importación validada. Conservar el respaldo original y comparar antes de confirmar.

- **Pasado.** Registrar todos los periodos personales sin tope de diez. Separar periodo escolar, número personal y semestre curricular. El semestre personal 11 puede incluir materias de cuarto y quinto.
- **Presente.** Mantener grupo, profesor, carpeta y cursamientos. Registrar ORD o EXT tal como aparecen en la fuente y ASDRI como detalle confirmado del curso. Mostrar ASDRI en rojo con etiqueta de final obligatorio. Tras dos ordinarios y una nueva inscripción, solicitar revisión de modalidad. No convertir automáticamente todo EXT en ASDRI.
- **Futuro.** Permitir escenarios de inscripción con créditos y seriaciones revisados. Simular sin alterar la trayectoria confirmada.
- **Optativas.** Migrar optChoice a una colección de asignaturas por bloque. Conservar Creatividad 1795 y Liderazgo 1796, sus recursos y créditos registrados. Distinguir el taller que satisface un requisito de otros cursos acreditados. Validar el cómputo contra el reporte oficial.
- **Calificaciones.** Separar NP, número, pendiente y acreditación sin nota. Eliminar el supuesto heredado de 8 ordinario. Mostrar qué datos faltan, excluirlos del promedio calculado y distinguir valores informados, calculados y proyectados.

### Importación de trayectoria

Propuesta inicial de entrada por tabla pegada o CSV. Analizar clave, créditos, tipo, resultado, examen, periodo, grupo, folio y bloque de validación. Conservar ceros iniciales. Comparar filas usando varios campos, incluido el folio si existe. Nunca deduplicar solo por materia, periodo y modalidad.

En la vista previa separar altas, coincidencias, cambios de validación y casos ambiguos. Resolver dudas antes de aplicar. Mantener notas y referencias añadidas manualmente. Reimportar el mismo archivo no genera nuevos intentos. Probar dos EXT de una materia en el mismo periodo con grupos distintos. El resultado esperado son dos registros. No pedir credenciales escolares.

## Recuperación y cobertura

El primer inventario contiene 70 referencias preliminares. Importarlas en privado como pistas y mantener el ID de origen. Empezar con las muestras de Ingeniería de Materiales ya inventariadas y comprobar la vinculación temática con Mecánica de Sólidos. Continuar con Modelado, Temas Selectos de Programación y Álgebra.

**Propuesta de indicador.** Cobertura funcional de una materia = subtemas distintos con al menos una web validada utilizable ÷ subtemas de esa materia. Un subtema con tres webs cuenta una vez. Una web general o un examen sin desglose no acredita automáticamente todos los subtemas. Informar por separado ideas, prototipos, recursos documentales y apartados. Si falta el denominador, mostrar «Sin temario cuantificable». El avance de créditos se calcula aparte.
