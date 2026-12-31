import { $, clean, esc, plural, type Course } from './catalog'

export interface RecordCard {
  id: string
  nombre: string
  descripcion?: string
  etiquetas?: string[]
  version: string
  destinos: string[]
  categoria: string
  texto?: string
  componentes?: { titulo: string }[]
  tsukinome?: { libroId: string }
  lectura?: string
  apertura?: { modo: string; anchoMinimo?: number; altoMinimo?: number }
  ubicacion?: { url?: string }
  complementarios?: string[]
}
export interface Library {
  porId: Record<string, RecordCard>
  porDestino: Record<string, string[]>
}

const base = import.meta.env.BASE_URL + 'resource-data/'
export async function loadLibrary(): Promise<Library> {
  const response = await fetch(base + 'index.json', { cache: 'no-store' })
  if (!response.ok) throw Error('Índice de recursos no disponible')
  return response.json()
}

export const names: Record<string, string> = {
  TEO: 'Teoría',
  APU: 'Apuntes',
  EJE: 'Ejercicio',
  DIA: 'Diagrama',
  SIM: 'Simulador',
  SMC: 'Simulacro',
  CAL: 'Calculadora',
  FOR: 'Formulario',
  GUI: 'Guía',
  EXA: 'Examen',
  LAB: 'Laboratorio didáctico',
  PRO: 'Proyecto',
  DOC: 'Documento',
  VID: 'Video',
  NBK: 'Notebook',
  HER: 'Herramienta',
  OTR: 'Otro',
  BIB: 'Bibliografía',
  PRM: 'Prompt',
}
export function outside(x: RecordCard) {
  const a = x.apertura
  const width = a?.modo === 'compacta' ? 710 : 1100
  return (
    !!a &&
    (a.modo === 'externa' ||
      (a.anchoMinimo ?? 0) > Math.min(innerWidth * 0.94, width) - 44 ||
      (a.altoMinimo ?? 0) > innerHeight * 0.62)
  )
}

export function openSeparate(x: RecordCard) {
  const url = new URL(location.href)
  url.hash = ''
  url.search = '?material=' + x.id
  window.open(x.ubicacion?.url ?? url.href, '_blank', 'noopener,noreferrer')
}

// Only generated JSON is served. Imported HTML is confined to an opaque frame.
export async function display(x: RecordCard, host: HTMLElement) {
  const title = document.createElement('h2')
  title.textContent = x.nombre
  host.append(title)
  const meta = document.createElement('p')
  meta.textContent = [x.id, 'v' + x.version, ...x.destinos].join(' · ')
  meta.className = 'muted'
  host.append(meta)
  if (x.descripcion) host.append(document.createTextNode(x.descripcion))
  if (x.tsukinome || x.texto) {
    const paragraph = document.createElement('p')
    paragraph.textContent =
      x.texto ?? ['Tsukinome', x.tsukinome?.libroId, x.lectura].filter(Boolean).join(' · ')
    host.append(paragraph)
    return
  }
  if (x.ubicacion?.url) {
    const link = document.createElement('a')
    link.href = x.ubicacion.url
    link.textContent = 'Visitar recurso externo ↗'
    link.rel = 'noreferrer'
    host.append(link)
    return
  }
  const panel = document.createElement('section')
  panel.textContent = 'Cargando…'
  host.append(panel)
  try {
    const res = await fetch(base + x.id + '.json', { cache: 'no-store' })
    if (!res.ok) throw Error()
    const pages: string[] = await res.json()
    const frame = document.createElement('iframe')
    frame.className = 'material'
    frame.setAttribute('sandbox', 'allow-scripts')
    frame.referrerPolicy = 'no-referrer'
    const policy =
      "default-src 'none'; script-src 'unsafe-inline' data:; style-src 'unsafe-inline' data:; img-src data: blob:; font-src data:; base-uri 'none'; form-action 'none'"
    function select(i: number) {
      frame.title = x.componentes?.[i]?.titulo ?? x.nombre
      frame.srcdoc =
        '<!doctype html><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="' +
        policy +
        '">' +
        pages[i]
      controls.querySelectorAll('button').forEach((b, n) => b.classList.toggle('selected', n === i))
    }
    const controls = document.createElement('div')
    controls.className = 'actions'
    x.componentes?.forEach((part, i) => {
      const button = document.createElement('button')
      button.className = 'btn'
      button.textContent = part.titulo
      button.onclick = () => select(i)
      controls.append(button)
    })
    select(0)
    panel.replaceChildren(controls, frame)
  } catch {
    panel.textContent = 'No se pudo abrir el material. Recarga el catálogo.'
  }
}

type CategoryMap = Record<string, [string, string]>
export function liveResources(lib: Library, courses: Course[], category: CategoryMap) {
  const labels = new Map<string, string>(),
    topic = new Map<string, number>()
  const courseNodes = new Map<string, string[]>()
  for (const a of courses) {
    const nodes = [a.id]
    labels.set(a.id, 'General · ' + a.nombre)
    topic.set(a.id, 0)
    a.temas.forEach((t, i) => {
      const record = (id: string, title: string) => {
        labels.set(id, title)
        topic.set(id, i + 1)
        nodes.push(id)
      }
      record(t.id, 'Tema ' + t.numero + ' · ' + t.titulo)
      for (const sub of t.subtemas) {
        record(sub.id, sub.numero + ' · ' + sub.contenido)
        sub.apartados.forEach((part) => record(part.id, part.numero + ' · ' + part.contenido))
      }
    })
    courseNodes.set(a.id, nodes)
  }
  const get = (dest: string) => (lib.porDestino[dest] ?? []).map((id) => lib.porId[id]!)
  const counts = (items: RecordCard[]) => {
    const prompts = items.filter((x) => x.categoria === 'PRM').length
    return (
      [
        items.length - prompts ? plural(items.length - prompts, 'recurso') : '',
        prompts ? plural(prompts, 'prompt') : '',
      ]
        .filter(Boolean)
        .join(' · ') || 'Sin recursos'
    )
  }
  function chips(id: string) {
    const list = get(id)
    if (!list.length) return ''
    const p = list.filter((x) => x.categoria === 'PRM').length,
      r = list.length - p
    return `<div class="chipset">${r ? `<button class="chip" data-action="materials:${esc(id)}">▤ ${plural(r, 'recurso')}</button>` : ''}${p ? `<button class="chip gold" data-action="texts:${esc(id)}">✦ ${plural(p, 'prompt')}</button>` : ''}</div>`
  }
  function decorate(el: Element, a: Course) {
    el.querySelector('.expand')!.insertAdjacentHTML('beforebegin', chips(a.id))
    el.querySelectorAll('.theme').forEach((t, i) =>
      t.querySelector('summary')!.insertAdjacentHTML('afterend', chips(a.temas[i]!.id)),
    )
    el.querySelectorAll('.sub').forEach((s) => s.insertAdjacentHTML('beforeend', chips(s.id)))
  }
  function entry(x: RecordCard) {
    const source = x.destinos
      .map((id) => id.slice('FI-MEC-2016-'.length).replace('-', ' / '))
      .join(' · ')
    const info = `<div class="tag3">${esc(source)}</div>`
    const button = (key: string, label: string) =>
      `<button class="btn" data-action="${key}:${x.id}">${label}</button>`
    if (x.texto)
      return `<div class="entry"><details><summary>${esc(x.nombre)}</summary>${info}<p class="prompt-text">${esc(x.texto)}</p></details>${button('copyText', 'Copiar')}</div>`
    const mode = outside(x)
      ? 'Solo pestaña nueva'
      : x.componentes
        ? 'Compuesto'
        : x.tsukinome
          ? 'Tsukinome'
          : x.apertura?.modo === 'compacta'
            ? 'Compacta'
            : 'Integrada'
    return `<div class="entry"><div><b>${esc(x.nombre)}</b>${info}<span class="delivery">${mode}</span></div><div class="actions">${outside(x) ? '' : button('view', x.tsukinome ? 'Ver ficha' : 'Ver aquí')}${button('separate', 'Otra pestaña ↗')}</div></div>`
  }
  function sections(items: RecordCard[]) {
    return [...new Set(items.map((x) => x.categoria))]
      .map((code) => {
        const key = names[code]!
        const [name, path] = category[key] ?? [key, 'M3 4h18v16H3zM7 9h10M7 14h6']
        const group = items.filter((x) => x.categoria === code)
        return `<details class="category ${code === 'PRM' ? 'prompt' : ''}" open><summary><svg viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="1.8"><path d="${path}"/></svg>${name}<small>${group.length}</small></summary>${group.map(entry).join('')}</details>`
      })
      .join('')
  }
  function typesFor(course: Course, scope: number) {
    const types = new Set<string>()
    for (const id of courseNodes.get(course.id)!) {
      if (scope < 0 || topic.get(id) === scope) {
        for (const item of get(id)) types.add(names[item.categoria]!)
      }
    }
    return types
  }
  function render(a: Course, scope: number, kind: string, key: string, focus: string) {
    const targets = courseNodes.get(a.id)!.filter((id) => scope < 0 || topic.get(id) === scope)
    const seen = new Set<string>()
    const unique: RecordCard[] = []
    let html = ''
    // Show shared records once, preferring the subtopic used to open the explorer.
    if (targets.includes(focus)) targets.unshift(...targets.splice(targets.indexOf(focus), 1))
    for (const dest of targets) {
      const items = get(dest).filter((x) => {
        if (seen.has(x.id) || (kind && names[x.categoria] !== kind)) return false
        if (
          !clean(
            [
              x.nombre,
              x.id,
              x.descripcion,
              names[x.categoria],
              ...(x.etiquetas ?? []),
              ...x.destinos.map((id) => labels.get(id)),
            ].join(' '),
          ).includes(key)
        )
          return false
        seen.add(x.id)
        return true
      })
      if (!items.length) continue
      unique.push(...items)
      html += `<details class="group" ${dest === focus || key || kind || scope === 0 ? 'open' : ''}><summary><span>${esc(labels.get(dest))}</span><small>${counts(items)}</small></summary><div class="part">${sections(items)}</div></details>`
    }
    $('summary3').textContent = counts(unique)
    $('panels').innerHTML = html || '<p class="note">Sin materiales para esta selección.</p>'
  }
  return { labels, topic, get, decorate, sections, typesFor, render }
}
