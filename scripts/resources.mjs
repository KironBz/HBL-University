import { lstatSync, readFileSync, readdirSync } from 'node:fs'
import { pathToFileURL } from 'node:url'
import { join, extname, posix } from 'node:path'
import { parse, serialize } from 'parse5'
import Ajv from 'ajv/dist/2020.js'
import formats from 'ajv-formats'
import { validate } from './catalog.mjs'

const json = (file) => JSON.parse(readFileSync(file, 'utf8'))
const schema = json(new URL('../schemas/resource.schema.json', import.meta.url))
const ajv = new Ajv({ strictRequired: false, allErrors: true })
formats(ajv)
const valid = ajv.compile(schema)
const roots = ['apps', 'prompts', 'resources']
const byName = (a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0)
const imageTypes = {
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
}

// Read only declared files and assets referenced by supported HTML elements.
function bytes(dir, relative) {
  if (!/^[\w.-]+(?:\/[\w.-]+)*$/.test(relative)) throw Error('Ruta no admitida: ' + relative)
  let file = dir
  for (const segment of relative.split('/')) {
    if (
      /^\.|^(private|imports|exports|backups|node_modules)$|\.(local|private)\.|\.(key|pem|crt)$/i.test(
        segment,
      )
    )
      throw Error('Ruta reservada: ' + relative)
    file = join(file, segment)
    const info = lstatSync(file, { throwIfNoEntry: false })
    if (!info || info.isSymbolicLink()) throw Error('Archivo ausente o enlace simbólico: ' + relative)
  }
  if (!lstatSync(file).isFile()) throw Error('Se esperaba un archivo: ' + relative)
  return readFileSync(file)
}

function pack(dir, ruta) {
  const raw = bytes(dir, ruta)
  const ext = extname(ruta).toLowerCase()
  if (imageTypes[ext])
    return (
      '<img style="max-width:100%" src="data:' +
      imageTypes[ext] +
      ';base64,' +
      raw.toString('base64') +
      '">'
    )
  if (['.txt', '.md'].includes(ext))
    return (
      '<pre style="white-space:pre-wrap">' +
      raw.toString().replaceAll('&', '&amp;').replaceAll('<', '&lt;') +
      '</pre>'
    )
  if (!['.htm', '.html'].includes(ext)) throw Error('Formato local no admitido: ' + ruta)
  const doc = parse(raw.toString())
  function visit(node) {
    const attrs = node.attrs ?? []
    const attr = (k) => attrs.find((a) => a.name === k)
    const tag = node.tagName
    if (tag === 'base') throw Error('El paquete no debe cambiar la base de URL')
    const ref =
      tag === 'script' || tag === 'img'
        ? attr('src')
        : tag === 'link' && attr('rel')?.value === 'stylesheet'
          ? attr('href')
          : null
    if (ref && !ref.value.startsWith('data:')) {
      const path = posix.join(posix.dirname(ruta), ref.value)
      const type =
        tag === 'script'
          ? 'text/javascript'
          : tag === 'link'
            ? 'text/css'
            : imageTypes[extname(path).toLowerCase()]
      if (!type || ref.value.startsWith('/') || /[:?#]/.test(ref.value))
        throw Error('Dependencia local no admitida: ' + ref.value)
      ref.value = 'data:' + type + ';base64,' + bytes(dir, path).toString('base64')
    }
    for (const child of node.childNodes ?? []) visit(child)
  }
  visit(doc)
  return serialize(doc)
}

function readPackage(root, folder, nodes) {
  const dir = join(root, folder)
  const item = JSON.parse(bytes(dir, 'resource.json').toString())
  if (!valid(item)) {
    const errors = [...new Set(valid.errors.map((e) => (e.instancePath || '/') + ' ' + e.message))]
    throw Error('Ficha inválida: ' + errors.join(' | '))
  }
  delete item.$schema
  if (
    !folder.startsWith(item.id + '-') ||
    !/^(REC|BIB|PRM)-\d{6}-[a-z0-9]+(?:-[a-z0-9]+)*$/.test(folder)
  )
    throw Error('Carpeta incompatible con ' + item.id)
  const local = item.componentes || item.ubicacion?.origen === 'local'
  const expected = local ? 'apps' : item.archivo ? 'prompts' : 'resources'
  if (!root.endsWith(expected)) throw Error('Usa la raíz ' + expected)
  for (const id of item.destinos) if (!nodes.has(id)) throw Error('Destino inexistente: ' + id)
  if (item.archivo) {
    item.texto = bytes(dir, item.archivo).toString()
    if (!item.texto.trim()) throw Error('Prompt vacío')
  }
  if (item.ubicacion?.origen === 'externo') {
    const url = new URL(item.ubicacion.url)
    if (url.protocol !== 'https:' || url.username || url.password) throw Error('URL externa inválida')
  }
  const pages = local ? (item.componentes ?? [item.ubicacion]).map((p) => pack(dir, p.ruta)) : []
  return { item, pages }
}

export function generate(root = process.cwd()) {
  const plan = json(join(root, 'curriculum/catalog.json'))
  validate(plan)
  const nodes = new Set()
  function walk(x) {
    nodes.add(x.id)
    for (const child of x.temas ?? x.subtemas ?? x.apartados ?? []) walk(child)
  }
  plan.asignaturas.forEach(walk)
  const all = new Map()
  const files = new Map()
  for (const name of roots) {
    const path = join(root, name)
    const stat = lstatSync(path, { throwIfNoEntry: false })
    if (!stat) continue
    if (!stat.isDirectory()) throw Error('Raíz no válida: ' + name)
    for (const dir of readdirSync(path, { withFileTypes: true }).sort((a, b) =>
      a.name.localeCompare(b.name),
    )) {
      if (dir.isSymbolicLink()) throw Error('Enlace simbólico: ' + dir.name)
      if (!dir.isDirectory()) continue
      const label = name + '/' + dir.name
      if (!lstatSync(join(path, dir.name, 'resource.json'), { throwIfNoEntry: false })) {
        if (/^(REC|PRM|BIB)-/.test(dir.name)) throw Error(label + ': falta resource.json')
        continue
      }
      try {
        const { item, pages } = readPackage(path, dir.name, nodes)
        if (all.has(item.id)) throw Error('ID duplicado: ' + item.id)
        all.set(item.id, item)
        if (item.estado === 'activo' && pages.length) files.set(item.id + '.json', JSON.stringify(pages))
      } catch (error) {
        throw Error(label + ': ' + error.message, { cause: error })
      }
    }
  }
  const porId = {},
    porDestino = {}
  for (const item of [...all.values()].sort(byName)) {
    for (const id of item.complementarios ?? []) {
      if (
        id === item.id ||
        !all.has(id) ||
        (item.estado === 'activo' && all.get(id).estado !== 'activo')
      )
        throw Error(item.id + ': complementario inválido ' + id)
    }
    if (item.estado !== 'activo') continue
    porId[item.id] = item
    for (const dest of item.destinos) (porDestino[dest] ??= []).push(item.id)
  }
  const index = { porId, porDestino }
  files.set('index.json', JSON.stringify(index))
  return { index, files }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const { index } = generate()
  console.log(
    'Catálogo válido ·',
    Object.keys(index.porId).length,
    'fichas activas ·',
    Object.keys(index.porDestino).length,
    'destinos',
  )
}
