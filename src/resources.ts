import { $, clean, esc, plural, type Course } from './catalog'
import { demo, type DemoItem } from './demo'
import standaloneStyle from './styles.css?inline'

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
  pilot: Course,
  cls: (key: string) => Course,
  showPilot: () => HTMLDetailsElement | undefined,
  restore: () => void,
) {
  const { resources, promptsList, titleOf } = demo(pilot)
  const at = (list: DemoItem[], n: number) => list.filter((x) => x.n === n),
    qty = (xs: DemoItem[], w: string) => plural(xs.length, w)
  const btn = (label: string, fn: string, c = '') =>
    `<button class="btn ${c}" data-action="${esc(fn)}">${label}</button>`
  const hasLive = Object.keys(library.porId).length > 0
  const demoMode = !hasLive || new URLSearchParams(location.search).get('demo') === '1'
  function enrich() {
    for (const el of $('results').querySelectorAll('.course')) {
      let a = cls(el.querySelector('.key')!.textContent.trim())
      if (!a) continue
      el.querySelector('.expand')!.insertAdjacentHTML(
        'beforebegin',
        `<div class="actions">${btn('Explorar recursos →', 'explore:' + a.clave, 'primary')}${demoMode && a === pilot ? '<span class="muted">Tema 8 · Material de demostración</span>' : ''}</div>`,
      )
      if (!demoMode) {
        live.decorate(el, a)
        continue
      }
      if (a !== pilot) continue
      const t = el.querySelectorAll('.theme')[7]!
      t.querySelector('summary')!.insertAdjacentHTML(
        'afterend',
        '<div class="actions">' +
          btn('Recursos del tema 8', 'explore:1540:8') +
          btn('Prompts del tema', 'prompts:8') +
          '</div>',
      )
      for (let n = 1; n <= 5; n++) {
        let rs = at(resources, n),
          ps = at(promptsList, n)
        el.querySelector('[id$="-8.' + n + '"]')!.insertAdjacentHTML(
          'beforeend',
          `<div class="chipset">${rs.length ? `<button class="chip" data-action="route:${n}">▤ &nbsp;${qty(rs, 'recurso')}</button>` : ''}<button class="chip gold" data-action="prompts:${n}">✦ &nbsp;${qty(ps, 'prompt')}</button></div>`,
        )
      }
    }
  }
  function showcase() {
    const card = showPilot()
    const topic = card?.querySelectorAll<HTMLDetailsElement>('.theme')[7]
    if (topic) {
      topic.open = true
      topic.scrollIntoView()
    }
  }
  function route(n: number) {
    let rs = at(resources, n)
    if (rs.length === 1) readItem(rs[0]!.id)
    else if (rs.length > 3) explore(1540, n)
    else compact(n)
  }
  let subject = pilot,
    scope = -1,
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
  function entry(x: DemoItem) {
    if (x.type === 'Prompt')
      return `<div class="entry"><details><summary>${x.title}</summary><p>${esc(x.body)}</p></details>${btn('Copiar', 'copy:' + x.id)}</div>`
    const arrow =
      '<svg aria-hidden="true" viewBox="0 0 16 16" style="width:14px;height:14px" stroke="currentColor" stroke-width="1.7" fill="none"><path d="M3 13L13 3M4 3H13V12"/></svg>'
    const outside = x.mode === 'externa',
      bookItem = x.type === 'Bibliografía'
    const mode = outside ? 'Solo pestaña nueva' : '▣ Integrada'
    const meta = bookItem
      ? 'Tsukinome · Muestra'
      : x.mode === 'compuesto'
        ? 'Compuesto · ' + x.body.length + ' partes'
        : x.mode === 'unificado'
          ? 'Unificado'
          : ''
    const ext = btn('Otra pestaña ' + arrow, 'external:' + x.id, outside ? 'primary' : '')
    const view = btn(
      bookItem ? 'Ver ficha' : x.mode === 'compuesto' ? 'Componentes' : 'Ver aquí',
      'readItem:' + x.id,
      'primary',
    )
    return `<div class="entry"><div><b>${x.title}</b><div class="tag3"><span class="delivery ${outside ? 'only' : ''}">${mode}</span>${meta}</div></div><div class="actions">${outside ? '' : view}${ext}</div></div>`
  }
  const categoryInfo: Record<string, [string, string]> = {
    Ejercicio: ['Ejercicios', 'M5 3h11v5M5 3v18h14v-7M8 8h4M8 12h2M13 17l-3 1 1-3L20 6l2 2z'],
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
      explore(dest.split('-')[3]!, -1, dest)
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
  function sections(xs: DemoItem[]) {
    return Object.entries(categoryInfo)
      .map(([k, [name, path]]) => {
        const items = xs.filter((x) => x.type === k)
        if (!items.length) return ''
        return `<details class="category ${k === 'Prompt' ? 'prompt' : ''}" open><summary><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="${path}"/></svg>${name}<small>${items.length}</small></summary>${items.map(entry).join('')}</details>`
      })
      .join('')
  }
  function compact(n: number, pr = false) {
    let xs = at(pr ? promptsList : resources, n)
    popup(
      'Mecánica de Sólidos · ' + (pr ? 'Prompts' : 'Recursos'),
      '<h2>' +
        esc(titleOf(n)) +
        '</h2>' +
        sections(xs) +
        '<div class="actions">' +
        btn('Explorar la materia →', 'explore:1540:' + n) +
        '</div>',
    )
  }
  function content(x: DemoItem) {
    return (
      '<div class="reading"><div class="section">Mecánica de Sólidos · Demostración</div><p class="muted">' +
      esc(titleOf(x.n)) +
      '</p><h2>' +
      x.title +
      '</h2>' +
      (Array.isArray(x.body)
        ? x.body
            .map(
              ([name, body], i) =>
                '<details class="theme" ' +
                (!i ? 'open' : '') +
                '><summary style="display:flex;justify-content:space-between">' +
                name +
                '</summary><div style="padding:12px 0">' +
                body +
                '</div></details>',
            )
            .join('')
        : x.body) +
      '</div>'
    )
  }
  function readItem(id: number) {
    let x = resources[id]!,
      back = dialog.open ? btn('← Volver', 'compact:' + x.n) : ''
    if (x.mode === 'externa') return openExternal(id)
    popup(
      x.type + ' · ' + x.mode,
      content(x) +
        '<div class="actions">' +
        back +
        btn('Abrir en otra pestaña', 'external:' + id) +
        '</div>',
    )
  }
  function openExternal(id: number) {
    let x = resources[id]!,
      html =
        '<!doctype html><html lang="es"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>' +
        x.title +
        '</title><style>' +
        standaloneStyle +
        ' body{max-width:860px;margin:4vh auto;padding:5vw;background:white}</style>' +
        content(x) +
        '</html>'
    let url = URL.createObjectURL(new Blob([html], { type: 'text/html;charset=utf-8' })),
      a = document.createElement('a')
    a.href = url
    a.target = '_blank'
    a.rel = 'noopener'
    document.body.append(a)
    a.click()
    a.remove()
    setTimeout(() => URL.revokeObjectURL(url), 120000)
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
  function explore(k: string | number, n = -1, dest = '') {
    if (dialog.open) dialog.close()
    if (room.hidden) originY = scrollY
    subject = cls(String(k))
    room.hidden = false
    for (let id of ['list', 'personal', 'views', 'atlas']) $(id).hidden = true
    $('subject').textContent = subject.nombre
    $('subject').previousElementSibling!.textContent = demoMode
      ? 'Explorador de recursos · Demostración'
      : 'Explorador de recursos'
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
    if (!demoMode) {
      selectedNode = dest
      pick(live.topic.get(dest) ?? -1)
    } else pick(n > 0 ? 8 : n, n)
    window.scrollTo(0, 0)
  }
  function pick(i: number, focus = -1) {
    scope = Number(i)
    $('mobileTopics').value = String(scope)
    Array.from($('side').children).forEach((b, k) => b.classList.toggle('selected', k === scope + 1))
    render(focus)
  }
  function render(focus = -1) {
    const key = clean($('filter').value.trim()),
      kind = $('kind').value
    $('bib').classList.toggle('selected', kind === 'Bibliografía')
    $('bib').setAttribute('aria-pressed', String(kind === 'Bibliografía'))
    if (!demoMode) {
      live.render(subject, scope, kind, key, selectedNode)
      return
    }
    let records =
      subject === pilot
        ? [...resources, ...promptsList].filter(
            (x) =>
              (scope < 0 || (scope === 0 ? x.n === 0 : scope === 8 && x.n > 0)) &&
              (!kind || x.type === kind) &&
              clean(
                [x.title, x.type, categoryInfo[x.type]![0], titleOf(x.n), x.mode].join(' '),
              ).includes(key),
          )
        : []
    $('summary3').textContent =
      qty(
        records.filter((x) => x.type !== 'Prompt'),
        'recurso',
      ) +
      ' · ' +
      qty(
        records.filter((x) => x.type === 'Prompt'),
        'prompt',
      )
    let html = ''
    for (let n of [0, 8, 1, 2, 3, 4, 5]) {
      let xs = at(records, n)
      if (!xs.length) continue
      html += `<details id="g${n}" class="group" ${focus === n || key || kind || scope === 0 ? 'open' : ''}><summary><span>${esc(titleOf(n))}</span><small>${qty(
        xs.filter((x) => x.type !== 'Prompt'),
        'recurso',
      )} · ${qty(
        xs.filter((x) => x.type === 'Prompt'),
        'prompt',
      )}</small></summary><div class="part">${sections(xs)}</div></details>`
    }
    $('panels').innerHTML =
      html ||
      '<div class="group part"><p style="margin:20px 0">Sin materiales para esta selección.</p>' +
        btn('Ver la demostración del tema 8', 'explore:1540:8') +
        '</div>'
    if (focus > 0 && $('g' + focus)) $('panels').prepend($('g' + focus))
  }
  const available = demoMode
    ? [...resources, ...promptsList].map((x) => x.type)
    : Object.values(library.porId).map((x) => names[x.categoria]!)
  $('kind').innerHTML += [...new Set(available)].map((k) => '<option>' + k + '</option>').join('')
  $('filter').oninput = () => render()
  $('kind').onchange = () => render()
  $('mobileTopics').onchange = () => pick(Number($('mobileTopics').value))
  $('life').addEventListener('click', () => {
    room.hidden = true
  })
  $('plan').addEventListener('click', leave)
  $('pilot').onclick = showcase
  if (hasLive) {
    $('pilot').textContent = demoMode ? 'Volver al catálogo real' : 'Probar tema 8 →'
    $('pilot').onclick = () => {
      location.href = location.pathname + (demoMode ? '' : '?demo=1')
    }
    if (demoMode) queueMicrotask(showcase)
  }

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
    const [action, key, focus] = button.dataset.action!.split(':')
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
      case 'copy':
        copyText(String(promptsList[id]!.body), button)
        break
      case 'compact':
        compact(id)
        break
      case 'prompts':
        compact(id, true)
        break
      case 'route':
        route(id)
        break
      case 'readItem':
        readItem(id)
        break
      case 'external':
        openExternal(id)
        break
      case 'pick':
        pick(id)
        break
      case 'explore':
        explore(key!, focus ? Number(focus) : -1)
        break
    }
  })
  return { enrich, leave }
}
