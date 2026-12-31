import { $, clean, esc, type Course } from './catalog'
import {
  liveResources,
  display,
  outside,
  openSeparate,
  names,
  type Library,
  type RecordCard,
} from './library'
export function initResources(
  library: Library,
  courses: Course[],
  cls: (key: string) => Course,
  restore: () => void,
) {
  const btn = (label: string, fn: string, c = '') =>
    `<button class="btn ${c}" data-action="${esc(fn)}">${label}</button>`
  function enrich() {
    for (const el of $('results').querySelectorAll('.course')) {
      const a = cls(el.querySelector('.key')!.textContent.trim())
      if (!a) continue
      el.querySelector('.expand')!.insertAdjacentHTML(
        'beforebegin',
        `<div class="actions">${btn('Explorar recursos →', 'explore:' + a.clave, 'primary')}</div>`,
      )
      live.decorate(el, a)
    }
  }
  let subject: Course
  let scope = -1,
    originY = 0
  const dialog = $('pop'),
    room = $('library')
  function popup(title: string, html: string) {
    dialog.classList.remove('wide')
    $('popTitle').textContent = title
    $('contents').innerHTML = html
    if (!dialog.open) dialog.showModal()
    dialog.scrollTop = 0
  }
  function copyText(text: string, b: HTMLElement) {
    function success() {
      b.textContent = 'Copiado ✓'
      setTimeout(() => (b.textContent = 'Copiar'), 1800)
    }
    function manual() {
      let el = document.createElement('textarea')
      b.after(el)
      el.value = text
      el.select()
      let ok = false
      try {
        ok = document.execCommand('copy')
      } catch {}
      if (ok) {
        el.remove()
        success()
      } else {
        b.textContent = 'Seleccionado · Ctrl+C'
        el.style.width = '100%'
      }
    }
    if (navigator.clipboard) navigator.clipboard.writeText(text).then(success, manual)
    else manual()
  }
  const categoryInfo: Record<string, [string, string]> = {
    Ejercicio: ['Ejercicios', 'M5 3h11v5M5 3v18h14v-7M8 8h4M8 12h2M13 17l-3 1 1-3L20 6l2 2z'],
    'Laboratorio didáctico': ['Laboratorios didácticos', 'M9 3h6M10 3v6L4 19q-1 2 2 2h12q3 0 2-2L14 9V3M7 14h10'],
    Herramienta: ['Herramientas', 'M3 4h18v16H3zM3 10h18M3 15h18M9 4v16M15 4v16'],
    Simulacro: ['Simulacros', 'M9 2h6M12 2v3M18 7l2-2M12 9v5l3 2M12 5a8 8 0 1 0 .01 0'],
    Simulador: ['Simuladores', 'M3 6h5m4 0h9M3 18h9m4 0h5M8 4h4v4H8zM12 16h4v4h-4z'],
    Diagrama: ['Diagramas', 'M9 3h6v5H9zM2 16h7v5H2zM15 16h7v5h-7zM12 8v4M5 16v-4h14v4'],
    Formulario: ['Formularios', 'M19 7V4H5l8 8-8 8h14v-3'],
    Apuntes: ['Apuntes', 'M6 3h14v18H6zM3 7h5M3 12h5M3 17h5M11 8h6M11 12h6'],
    Teoría: ['Teoría', 'M8 17h8M10 21h4M8 14C0 4 13 -1 18 6Q21 10 16 14'],
    Guía: ['Guías', 'M4 4h16v16H4zM7 9l2 2 3-4M14 9h3M7 15h10'],
    Bibliografía: ['Bibliografía', 'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14'],
    Prompt: ['Prompts', 'M3 4h18v14H10l-5 4v-4H3zM7 8l3 3-3 3M13 14h4'],
  }
  const live = liveResources(library, courses, categoryInfo)
  let selectedNode = ''
  function openCard(item: RecordCard) {
    if (outside(item)) {
      openSeparate(item)
      return
    }
    const previous = dialog.open ? $('contents').innerHTML : ''
    const heading = $('popTitle').textContent
    popup(
      names[item.categoria]!,
      '<div class="actions">' +
        (previous ? btn('← Volver', 'backLive') : '') +
        btn('Otra pestaña ↗', 'separate:' + item.id) +
        '</div>',
    )
    dialog.classList.toggle('wide', item.apertura?.modo === 'integrada')
    if (item.complementarios?.length) {
      const controls = document.createElement('div')
      controls.className = 'actions'
      controls.textContent = 'Complementarios'
      for (const id of item.complementarios) {
        const target = library.porId[id]!
        const link = document.createElement('button')
        link.className = 'btn'
        link.textContent = target.nombre + ' ↗'
        link.onclick = () => openSeparate(target)
        controls.append(link)
      }
      $('contents').append(controls)
    }
    if (previous) {
      $('contents').querySelector<HTMLButtonElement>('[data-action="backLive"]')!.onclick = () =>
        popup(heading, previous)
    }
    void display(item, $('contents'))
  }
  function openGroup(dest: string, prompts: boolean) {
    const items = live.get(dest).filter((x) => (x.categoria === 'PRM') === prompts)
    if (!items.length) return
    if (!prompts && items.length === 1) return openCard(items[0]!)
    if (!prompts && items.length > 3) {
      explore(dest.split('-')[3]!, dest)
      return
    }
    popup(
      prompts ? 'Prompts' : 'Recursos',
      '<h2>' +
        esc(live.labels.get(dest)) +
        '</h2>' +
        live.sections(items) +
        btn('Explorar la materia →', 'browse:' + dest),
    )
  }
  function leave() {
    if (room.hidden) return
    room.hidden = true
    restore()
    window.scrollTo(0, originY)
  }
  function bibliography() {
    if ($('kind').value === 'Bibliografía') {
      $('kind').value = ''
      render()
      return
    }
    $('kind').value = 'Bibliografía'
    $('filter').value = ''
    pick(-1)
  }
  function explore(k: string, dest = '') {
    if (dialog.open) dialog.close()
    if (room.hidden) originY = scrollY
    subject = cls(k)
    room.hidden = false
    for (let id of ['list', 'personal', 'views', 'atlas']) $(id).hidden = true
    $('subject').textContent = subject.nombre
    $('filter').value = ''
    $('kind').value = ''
    let opts: [number, string][] = [
      [-1, 'Toda la materia'],
      [0, 'Generales'],
      ...subject.temas.map((t, i) => [i + 1, t.titulo] as [number, string]),
    ]
    $('side').innerHTML = opts
      .map(
        ([i, name]) => `<button data-action="pick:${i}"><b>${i > 0 ? i : '·'}</b>${esc(name)}</button>`,
      )
      .join('')
    $('mobileTopics').innerHTML = opts
      .map(([i, name]) => `<option value="${i}">${i > 0 ? i + '. ' : ''}${esc(name)}</option>`)
      .join('')
    selectedNode = dest
    pick(live.topic.get(dest) ?? -1)
    window.scrollTo(0, 0)
  }
  function pick(i: number) {
    scope = Number(i)
    const types = live.typesFor(subject, scope)
    const select = $('kind')
    const current = select.value
    select.replaceChildren(new Option('Todos los tipos', ''))
    for (const type of types) select.add(new Option(type, type))
    if (types.has(current)) select.value = current
    select.hidden = types.size === 0
    $('bib').hidden = !types.has('Bibliografía')
    $('mobileTopics').value = String(scope)
    Array.from($('side').children).forEach((b, k) => b.classList.toggle('selected', k === scope + 1))
    render()
  }
  function render() {
    const key = clean($('filter').value.trim()),
      kind = $('kind').value
    $('bib').classList.toggle('selected', kind === 'Bibliografía')
    $('bib').setAttribute('aria-pressed', String(kind === 'Bibliografía'))
    live.render(subject, scope, kind, key, selectedNode)
  }
  $('filter').oninput = () => render()
  $('kind').onchange = () => render()
  $('mobileTopics').onchange = () => pick(Number($('mobileTopics').value))
  $('life').addEventListener('click', () => {
    room.hidden = true
  })
  $('plan').addEventListener('click', leave)

  dialog.addEventListener('close', () => {
    if (!dialog.open) $('contents').replaceChildren()
  })
  $('closePopup').onclick = () => dialog.close()
  $('bib').onclick = bibliography
  $('returnIndex').onclick = leave
  document.addEventListener('click', (e) => {
    const button =
      e.target instanceof Element ? e.target.closest<HTMLButtonElement>('button[data-action]') : null
    if (!button) return
    const [action, key] = button.dataset.action!.split(':')
    const id = Number(key)
    if (key && Object.hasOwn(library.porId, key)) {
      const item = library.porId[key]!
      if (action === 'view') openCard(item)
      if (action === 'separate') openSeparate(item)
      if (action === 'copyText' && item.texto) copyText(item.texto, button)
      return
    }
    switch (action) {
      case 'materials':
      case 'texts':
        openGroup(key!, action === 'texts')
        break
      case 'browse':
        explore(key!.split('-')[3]!)
        break
      case 'pick':
        pick(id)
        break
      case 'explore':
        explore(key!)
        break
    }
  })
  return { enrich, leave }
}
