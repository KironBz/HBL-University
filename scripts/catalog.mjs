export function validate(catalog) {
  if (catalog.id_plan !== 'FI-MEC-2016') throw Error('Solo se admite FI-MEC-2016')
  const ids = new Set()
  const keys = new Set()
  const counts = [0,0,0,0]
  function walk(nodes, level, parent) {
    if (!Array.isArray(nodes)) throw Error('Lista inválida en ' + parent)
    for (const node of nodes) {
      const {id,clave} = node
      if (typeof id !== 'string' || !id.startsWith(parent) || ids.has(id))
        throw Error('ID duplicado o fuera de su rama: ' + id)
      if (!level) {
        if (!clave || keys.has(clave)) throw Error('Clave inválida o repetida')
        keys.add(clave)
      }
      ids.add(id)
      counts[level]++
      if (level < 3) walk(node[['temas','subtemas','apartados'][level]], level + 1, id)
    }
  }
  walk(catalog.asignaturas,0,catalog.id_plan + '-')
  if (counts.join() !== '106,501,2358,40') throw Error('Revisar cambios del índice: ' + counts)
  if (!ids.has('FI-MEC-2016-1540-8.3')) throw Error('Falta el subtema de control')
  return counts
}
