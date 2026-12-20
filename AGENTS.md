# Trabajar en HBL-University

1. Lee [README](README.md), [arquitectura](docs/ARCHITECTURE.md) y [recursos](docs/RESOURCES.md). Revisa la rama, el estado de Git y las instrucciones del directorio afectado. Conserva los cambios ajenos.
2. Distingue lo implementado de lo propuesto. La maqueta QAmpus v3.1 es la referencia visual. Mantén la interfaz en español de México y la navegación por teclado, en escritorio y celular.
3. Conserva los identificadores de `curriculum/catalog.json` y las claves como texto. Para añadir material, crea una carpeta con ID y nombre descriptivo y su propia ficha. Nunca edites el currículo para registrar un recurso.
4. Aplica el [esquema v1](schemas/resource.schema.json). Conserva el ID al renombrar o unificar un ejercicio. No dupliques el contenido para asignarlo a otro tema. Mantén separados los datos de demostración.
5. Excluye datos personales, credenciales, URL privadas y copias de libros sin autorización. Revisa los archivos preparados con `git diff --cached`. La carpeta privada y los borradores tampoco deben llegar a la compilación.
6. No ejecutes HTML importado al validar sus metadatos. Revisa dependencias y aislamiento antes de habilitarlo. Respeta aplicaciones autónomas, subrutas y el presupuesto sin servicios obligatorios de pago.
7. Ejecuta `npm test` con Node 24. Al tocar el esquema, valida las cinco fichas de ejemplo con JSON Schema 2020-12 y prueba entradas erróneas. Al tocar navegación, prueba 1540 → 8 → 8.3 desde búsqueda y mapa. Informa qué verificaste y qué sigue pendiente.
