import test from 'node:test'
import assert from 'node:assert/strict'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { mkdirSync, mkdtempSync, writeFileSync, copyFileSync, rmSync, symlinkSync } from 'node:fs'
import { generate } from './resources.mjs'

const a = 'FI-MEC-2016-1540-8.3',
  b = 'FI-MEC-2016-1540-8.4'
const card = {
  esquema: 1,
  id: 'REC-000001',
  nombre: 'Ensayo',
  estado: 'activo',
  version: '1.0.0',
  categoria: 'SIM',
  destinos: [b, a],
  apertura: { modo: 'integrada' },
  ubicacion: { origen: 'local', ruta: 'index.html' },
}
const prompt = {
  esquema: 1,
  id: 'PRM-000001',
  nombre: 'Ejemplo',
  estado: 'activo',
  version: '1.0.0',
  categoria: 'PRM',
  destinos: [a],
  archivo: 'texto.md',
}

function fixture(t) {
  const root = mkdtempSync(join(tmpdir(), 'qampus-'))
  t.after(() => rmSync(root, { recursive: true, force: true }))
  mkdirSync(join(root, 'curriculum'))
  copyFileSync(
    new URL('../curriculum/catalog.json', import.meta.url),
    join(root, 'curriculum/catalog.json'),
  )
  function add(
    item = card,
    folder = 'apps/' + item.id + '-test',
    files = { 'index.html': '<h1>Ejemplo</h1>' },
  ) {
    const dir = join(root, folder)
    mkdirSync(dir, { recursive: true })
    writeFileSync(join(dir, 'resource.json'), JSON.stringify(item))
    for (const [path, body] of Object.entries(files)) writeFileSync(join(dir, path), body)
    return dir
  }
  return { root, add, read: () => generate(root) }
}
test('genera índices por ID y destino, independientes del orden de alta', (t) => {
  const { add, read } = fixture(t)
  assert.equal(read().files.size, 1)
  add()
  add(prompt, 'prompts/PRM-000001-texto', { 'texto.md': 'Texto de prueba' })
  const result = read()
  assert.deepEqual(result.index.porDestino[a], [prompt.id, card.id])
  assert.deepEqual(result.index.porDestino[b], [card.id])
  assert.equal(result.index.porId[prompt.id].texto, 'Texto de prueba')
  assert.deepEqual(read(), result)
})
test('no distribuye borradores, archivados ni archivos ajenos', (t) => {
  const { add, read } = fixture(t)
  add(card, undefined, { 'index.html': '<h1>OK</h1>', 'extra.txt': 'NO-INCLUIR' })
  for (const [i, estado] of ['borrador', 'archivado'].entries())
    add({ ...card, id: 'REC-00000' + (i + 2), nombre: 'NO-INCLUIR', estado })
  assert.doesNotMatch([...read().files.values()].join(''), /NO-INCLUIR/)
})
test('rechaza duplicados, IDs de carpeta incoherentes y destinos inexistentes', (t) => {
  const { add, read } = fixture(t)
  add({ ...card, destinos: ['FI-MEC-2016-9999'] })
  assert.throws(read, /Destino inexistente/)
  add()
  add(card, 'apps/REC-000001-otra')
  assert.throws(read, /duplicado/)
  add({ ...card, id: 'REC-000002' }, 'apps/REC-000001-otra')
  assert.throws(read, /incompatible/)
})
test('aplica el esquema y valida los complementarios', (t) => {
  const { add, read } = fixture(t)
  add({ ...card, categoria: 'INVALIDA' })
  assert.throws(read, /Ficha inválida/)
  for (const id of [card.id, 'REC-000002']) {
    add({ ...card, complementarios: [id] })
    assert.throws(read, /complementario/)
  }
  add({ ...card, id: 'REC-000002', estado: 'borrador' })
  assert.throws(read, /complementario/)
})
test('exige un prompt con texto y raíz correcta', (t) => {
  const { add, read } = fixture(t)
  add(prompt, 'prompts/PRM-000001-test', { 'texto.md': '  ' })
  assert.throws(read, /vacío/)
  add(prompt)
  assert.throws(read, /raíz/)
})
for (const categoria of ['EJE', 'EXA']) {
  test(`${categoria} con dos páginas cuenta una sola vez`, (t) => {
    const { add, read } = fixture(t)
    const { ubicacion, ...rest } = card
    add(
      {
        ...rest,
        categoria,
        componentes: [
          { titulo: 'A', ruta: 'a.html' },
          { titulo: 'B', ruta: 'b.html' },
        ],
      },
      undefined,
      { 'a.html': 'A', 'b.html': 'B' },
    )
    assert.deepEqual(read().index.porDestino[a], [card.id])
    assert.equal(JSON.parse(read().files.get(card.id + '.json')).length, 2)
  })
}
test('valida dependencias estáticas sin ejecutar HTML ni seguir enlaces', (t) => {
  const { root, add, read } = fixture(t)
  const dir = add(card, undefined, { 'index.html': '<script src="test.js"></script>' })
  assert.throws(read, /ausente/)
  writeFileSync(join(dir, 'test.js'), 'throw Error("No ejecutar")')
  assert.match(read().files.get(card.id + '.json'), /base64/)
  symlinkSync(join(root, 'curriculum/catalog.json'), join(dir, 'alias.js'))
  add(card, undefined, { 'index.html': '<script src="alias.js"></script>' })
  assert.throws(read, /simbólico/)
  add(card, undefined, { 'index.html': '<script src="../alias.js"></script>' })
  assert.throws(read, /reservada/)
})

test('rechaza carpetas sin ficha y rutas fuera del paquete', (t) => {
  const { root, add, read } = fixture(t)
  mkdirSync(join(root, 'apps', card.id + '-test'), { recursive: true })
  assert.throws(read, /falta resource.json/)
  add({ ...card, ubicacion: { origen: 'local', ruta: '../secreto.html' } })
  assert.throws(read, /Ficha inválida/)
})
test('bibliografía y enlaces no generan páginas locales', (t) => {
  const { add, read } = fixture(t)
  const { ubicacion, apertura, ...meta } = card
  add(
    { ...meta, id: 'BIB-000001', categoria: 'BIB', tsukinome: { libroId: '01' } },
    'resources/BIB-000001-libro',
    {},
  )
  add(
    {
      ...card,
      ubicacion: { origen: 'externo', url: 'https://example.org/' },
      apertura: { modo: 'externa' },
    },
    'resources/REC-000001-web',
    {},
  )
  const { index, files } = read()
  assert.equal(index.porId['BIB-000001'].tsukinome.libroId, '01')
  assert.equal(files.size, 1)
})

test('un simulacro ligado a varios subtemas conserva una ficha y excluye las fuentes auxiliares', (t) => {
  const { add, read } = fixture(t)
  add({ ...card, categoria: 'SMC' }, undefined, {
    'index.html': '<h1>Simulacro</h1>',
    'desarrollo.md': 'Texto de respaldo',
  })
  const { index, files } = read()
  assert.deepEqual(Object.keys(index.porId), [card.id])
  for (const id of [a, b]) assert.deepEqual(index.porDestino[id], [card.id])
  assert.doesNotMatch([...files.values()].join(''), /Texto de respaldo/)
})
