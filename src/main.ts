import './styles.css'
import catalogUrl from '../curriculum/catalog.json?url'

interface Line { numero: string; contenido: string }
interface Subtopic extends Line { apartados: Line[] }
interface Topic { numero: string; titulo: string; subtemas: Subtopic[] }
interface Course { clave: string; nombre: string; tipo: string; temas: Topic[] }
interface Plan {
  id_plan: string
  asignaturas: Course[]
  semestres: { semestre: number; claves_obligatorias: string[] }[]
}

const input = document.querySelector<HTMLInputElement>('#search')!
const status = document.querySelector('#status')!
const list = document.querySelector('#courses')!
const normalize = (s: string) => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().trim()

function element<K extends keyof HTMLElementTagNameMap>(tag: K, text: string) {
  const item = document.createElement(tag)
  item.textContent = text
  return item
}

function fold(label: string, open = false) {
  const item = element('details', '')
  item.open = open
  item.append(element('summary', label))
  return item
}

function line(item: Line) {
  const row = element('div', '')
  row.append(element('b', item.numero), element('span', item.contenido))
  return row
}

function courseCard(course: Course, query: string) {
  const title = course.clave + ' · ' + course.nombre
  const card = fold(title)
  const matchCourse = normalize(title).includes(query)
  for (const topic of course.temas) {
    const label = 'Tema ' + topic.numero + ' · ' + topic.titulo
    const matchTopic = normalize(label).includes(query)
    const matching = topic.subtemas.filter(sub =>
      [sub, ...sub.apartados].some(item => normalize(item.numero + ' ' + item.contenido).includes(query))
    )
    if (!matchCourse && !matchTopic && !matching.length) continue
    const section = fold(label, !!query && !matchCourse)
    for (const sub of topic.subtemas) {
      const row = line(sub)
      if (query && matching.includes(sub)) row.className = 'hit'
      section.append(row)
      for (const part of sub.apartados) {
        const child = line(part)
        child.className = 'part'
        section.append(child)
      }
    }
    card.append(section)
  }
  if (!matchCourse && card.childElementCount === 1) return null
  card.open = !!query && !matchCourse
  return card
}

function start(plan: Plan) {
  if (plan.id_plan !== 'FI-MEC-2016') throw new Error('Plan desconocido')
  const byKey = new Map(plan.asignaturas.map(course => [course.clave, course]))
  const groups = plan.semestres.map(s => ({
    title: 'Semestre ' + s.semestre,
    courses: s.claves_obligatorias.map(key => byKey.get(key)!),
  }))
  groups.push({ title: 'Optativas', courses: plan.asignaturas.filter(c => c.tipo !== 'Obligatoria') })

  function draw() {
    const query = normalize(input.value)
    const fragment = document.createDocumentFragment()
    let count = 0
    for (const group of groups) {
      const cards = group.courses.map(course => courseCard(course, query)).filter(c => c !== null)
      if (!cards.length) continue
      fragment.append(element('h2', group.title), ...cards)
      count += cards.length
    }
    list.replaceChildren(fragment)
    status.textContent = count ? count + (count === 1 ? ' asignatura' : ' asignaturas') +
      (query ? ' con coincidencias' : ' · ' + plan.semestres.length + ' semestres')
      : 'Sin coincidencias. Prueba otra palabra o clave.'
  }

  input.addEventListener('input', draw)
  input.form!.onsubmit = event => event.preventDefault()
  input.form!.onreset = () => {
    input.value = ''
    draw()
    input.focus()
  }
  draw()
}

async function load() {
  const response = await fetch(catalogUrl)
  if (!response.ok) throw new Error('Catálogo no disponible')
  start(await response.json())
}

load().catch(() => {
  status.textContent = 'No se pudo leer el catálogo curricular. Recarga la página para reintentar.'
})
