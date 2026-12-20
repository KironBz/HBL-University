import './styles.css'
import catalogUrl from '../curriculum/catalog.json?url'
import {
  $,
  clean,
  esc,
  plural,
  type Course,
  type Plan,
  type Line,
  type Subtopic,
  type Topic,
} from './catalog'
import { loadLibrary, display } from './library'
import { initResources } from './resources'
async function load() {
  const library = await loadLibrary()
  const material = new URLSearchParams(location.search).get('material')
  if (material) {
    const item = Object.hasOwn(library.porId, material) ? library.porId[material] : undefined
    const host = document.createElement('main')
    host.className = 'standalone'
    document.body.replaceChildren(host)
    if (!item) {
      host.textContent = 'Material no disponible'
      return
    }
    document.title = item.nombre + ' · QAmpus'
    await display(item, host)
    return
  }
  const response = await fetch(catalogUrl)
  if (!response.ok) throw Error('No se pudo abrir el catálogo')
  const data: Plan = await response.json()
  if (data.id_plan !== 'FI-MEC-2016') throw Error('Plan incorrecto')
  const courses = data.asignaturas
  const colors: Record<string, string> = {
    'Ciencias Básicas': '#f2c516',
    'Ciencias de la Ingeniería': '#55bdec',
    'Ingeniería Aplicada': '#194ac1',
    'Ciencias Sociales y Humanidades': '#239450',
    'Otras Asignaturas Convenientes': '#ef801b',
    Movilidad: '#778492',
  }
  const badge = (name: string) =>
    '<span class="area" style="--color:' + colors[name] + '">' + esc(name) + '</span>'
  const match = (s: string, q: string) => clean(s).includes(q)
  const hi = (s: string, q: string) => {
    if (!q) return esc(s)
    let p = 0,
      o = '',
      f = clean(s),
      k
    while ((k = f.indexOf(q, p)) > -1) {
      o += esc(s.slice(p, k)) + '<mark>' + esc(s.slice(k, k + q.length)) + '</mark>'
      p = k + q.length
    }
    return o + esc(s.slice(p))
  }
  const subcount = (a: Course) => a.temas.reduce((r, t) => r + t.subtemas.length, 0),
    cls = (k: string) => courses.find((a) => a.clave === k)!
  const groups = data.semestres.map((s) => ({
    label: s.semestre + '.º semestre',
    list: s.claves_obligatorias.map(cls),
    desc:
      'Obligatorias del mapa · ' +
      s.creditos_obligatorios +
      ' créditos' +
      (s.creditos_optativos
        ? ' · ' + s.creditos_optativos + ' créditos optativos ilustrados en el mapa.'
        : '.'),
  }))
  ;['Ingeniería Aplicada', 'Sociohumanísticas', 'Movilidad'].forEach((label, i) =>
    groups.push({
      label,
      list: courses.filter(
        (a) =>
          a.tipo ===
          [
            'Optativa de Ingeniería Aplicada',
            'Optativa de Ciencias Sociales y Humanidades',
            'Optativa de movilidad',
          ][i],
      ),
      desc: [
        'Optativas sugeridas para 8.º o 10.º, según la asignatura.',
        'Incluye los dos talleres de 4.º. Las opciones externas sin clave quedan fuera del conteo.',
        'Los contenidos dependen de la institución receptora.',
      ][i]!,
    }),
  )
  groups.push({
    label: 'Todo el plan',
    list: courses,
    desc: '46 obligatorias y 60 opciones con clave. Cada materia aparece una vez.',
  })
  groups.push({
    label: 'Todas las optativas',
    list: courses.filter((a) => a.tipo !== 'Obligatoria'),
    desc: 'Opciones con clave en el plan de estudios.',
  })
  let index = 4
  const choose = (i: number) => {
    index = i
    $('search').value = ''
    draw()
    window.scrollTo(0, 0)
  }
  groups.forEach((g, i) => {
    if ([0, 10, 13].includes(i))
      $('nav').insertAdjacentHTML(
        'beforeend',
        '<div class="navtitle">' + { 0: 'Obligatorias', 10: 'Optativas', 13: 'Catálogo' }[i] + '</div>',
      )
    const b = document.createElement('button')
    b.textContent = g.label
    b.insertAdjacentHTML('beforeend', '<span>' + g.list.length + '</span>')
    b.onclick = () => choose(i)
    $('nav').append(b)
    $('smallnav').add(new Option(g.label + '  ·  ' + g.list.length + ' materias', String(i)))
  })
  $('smallnav').onchange = () => choose(Number($('smallnav').value))
  $('search').oninput = () => draw()
  $('clear').onclick = () => {
    choose(index)
    $('search').focus()
  }
  const field = (s: Line, q: string) => match(s.id + ' ' + s.contenido, q),
    subhit = (s: Subtopic, q: string) => field(s, q) || s.apartados.some((p) => field(p, q)),
    thit = (t: Topic, q: string) =>
      match(t.id + ' ' + t.titulo, q) || t.subtemas.some((s) => subhit(s, q)),
    ahit = (a: Course, q: string) => match(a.id + ' ' + a.nombre, q)
  function sub(s: Line, q: string, l = '') {
    return (
      '<div class="sub ' +
      l +
      '" id="' +
      esc(s.id) +
      '"><span class="num">' +
      (l
        ? hi(s.numero, q)
        : '<a href="#/materia/' +
          esc(s.id.split('-')[3]) +
          '/tema/' +
          esc(s.numero.split('.')[0]) +
          '/subtema/' +
          esc(s.numero) +
          '">' +
          hi(s.numero, q) +
          '</a>') +
      '</span><span>' +
      hi(s.contenido, q) +
      '</span><span class="page">p. ' +
      esc(s.pagina) +
      '</span></div>'
    )
  }
  function theme(t: Topic, q: string) {
    const hit = q && thit(t, q)
    return (
      '<details class="theme" ' +
      (hit ? 'open' : '') +
      '><summary><span class="num">' +
      'Tema ' +
      esc(t.numero) +
      '</span><span>' +
      hi(t.titulo, q) +
      '</span><span class="page">' +
      esc(t.horas_temario) +
      ' h · p. ' +
      t.pagina +
      '</span></summary>' +
      (t.objetivo ? '<p class="objective muted">' + esc(t.objetivo) + '</p>' : '') +
      t.subtemas.map((s) => sub(s, q) + s.apartados.map((k) => sub(k, q, 'l3')).join('')).join('') +
      '<p class="ref">Referencia del tema &nbsp;·&nbsp; ' +
      esc(t.id) +
      '</p></details>'
    )
  }
  function links(ks: string[], word: string) {
    return ks.length
      ? word +
          ' ' +
          ks
            .map(
              (k) =>
                '<button class="link" data-key="' + esc(k) + '">' + esc(cls(k).nombre) + '</button>',
            )
            .join(', ') +
          '<br>'
      : ''
  }
  function course(a: Course, q: string, expand: boolean) {
    const sch = a.semestres_mapa.map((s) => s + '.º').join(', '),
      sc = subcount(a),
      k = a.clave
    const qt = ahit(a, q) ? '' : q
    return (
      '<details class="course" ' +
      (expand ? 'open' : '') +
      '><summary><span class="key">' +
      hi(k, q) +
      '</span><span><span class="name">' +
      hi(a.nombre, q) +
      '</span>' +
      badge(a.area || 'Movilidad') +
      '<span class="meta">' +
      sch +
      ' · ' +
      a.creditos +
      ' créditos · ' +
      plural(a.temas.length, 'tema') +
      (sc ? ' · ' + plural(sc, 'subtema') : '') +
      '</span></span><span class="page">Tomo II &nbsp;·&nbsp; p. ' +
      a.pagina_tomo_ii +
      '</span></summary><div class="body"><div class="section">' +
      esc(a.tipo === 'Obligatoria' ? a.area : a.tipo) +
      '</div><p>' +
      esc(a.objetivo) +
      '</p>' +
      (a.contenidos_variables_segun
        ? '<div class="note">Contenido variable según ' +
          (a.contenidos_variables_segun === 'Profesor y grupo'
            ? 'el profesor y el grupo.'
            : 'la institución receptora.') +
          '</div>'
        : '') +
      (a.nota ? '<div class="note">' + esc(a.nota) + '</div>' : '') +
      '<div class="refs">' +
      esc(a.modalidad) +
      (a.marca_mapa ? ' · ' + esc(data.marcas_mapa[a.marca_mapa]) : '') +
      ' · Tomo II, p. ' +
      a.pagina_tomo_ii +
      '<br>' +
      links(a.antecedentes_obligatorios, 'Requiere') +
      links(a.consecuentes_obligatorias, 'Es antecedente de') +
      '</div>' +
      '<div class="expand"><span class="section">Temario</span><button data-toggle>Desplegar temas</button></div>' +
      a.temas.map((t) => theme(t, qt)).join('') +
      '<p class="ref">Referencia de la asignatura &nbsp;·&nbsp; ' +
      esc(a.id) +
      '</p></div></details>'
    )
  }
  function draw() {
    const q = clean($('search').value.trim()),
      g = groups[index]!,
      xs = q ? courses.filter((a) => ahit(a, q) || a.temas.some((t) => thit(t, q))) : g.list
    $('smallnav').value = q ? '13' : String(index)
    $('clear').hidden = !q
    document.querySelectorAll('nav button').forEach((b, i) => {
      b.classList.toggle('picked', i === (q ? 13 : index))
      if (i === (q ? 13 : index)) b.setAttribute('aria-current', 'true')
      else b.removeAttribute('aria-current')
    })
    $('title').textContent = q ? 'Resultados en todo el plan' : g.label
    $('counts').textContent =
      plural(xs.length, 'materia') +
      (q
        ? ''
        : '  ·  ' +
          plural(
            xs.reduce((r, a) => r + a.temas.length, 0),
            'tema',
          ) +
          '  ·  ' +
          plural(
            xs.reduce((r, a) => r + subcount(a), 0),
            'subtema',
          ))
    $('desc').textContent = q
      ? 'Se buscan coincidencias en las claves, los títulos y los contenidos numerados.'
      : g.desc
    $('results').innerHTML = xs.length
      ? xs.map((a) => course(a, q, !!q && xs.length <= 5)).join('')
      : '<div class="empty">Sin coincidencias. Prueba con una clave o una palabra, como «Mohr».<br><button class="link" id="back">Volver al índice</button></div>'
    resources.enrich()
    if ($('back')) $('back').onclick = () => choose(index)
  }
  $('results').addEventListener('click', (e) => {
    if (e.target instanceof HTMLElement && e.target.dataset.key) {
      $('search').value = e.target.dataset.key
      draw()
      $('search').scrollIntoView({ block: 'center' })
    }
  })
  $('search').onkeydown = (e) => {
    if (e.key === 'Escape') choose(index)
  }

  function toggleAll(b: HTMLElement) {
    const items = [...b.closest('.body')!.querySelectorAll<HTMLDetailsElement>('.theme')],
      value = !items.every((t) => t.open)
    items.forEach((t) => (t.open = value))
  }
  $('results').addEventListener(
    'toggle',
    (e) => {
      if (e.target instanceof HTMLElement && e.target.matches('.theme')) {
        const body = e.target.closest('.body')
        body!.querySelector('.expand button')!.textContent = body!.querySelector('.theme:not([open])')
          ? 'Desplegar temas'
          : 'Plegar temas'
      }
    },
    true,
  )
  let mapMode = false
  function switchTo(map: boolean, personal = false) {
    mapMode = map
    for (const [id, visible] of Object.entries({
      views: !personal,
      personal,
      atlas: map && !personal,
      list: !map && !personal,
    }))
      $(id).hidden = !visible
    for (const [id, on] of Object.entries({ map, cards: !map, plan: !personal, life: personal }))
      $(id).classList.toggle('current', on)
  }
  $('map').onclick = () => switchTo(true)
  $('cards').onclick = () => switchTo(false)
  $('plan').onclick = () => switchTo(mapMode)
  $('life').onclick = () => switchTo(mapMode, true)
  const tabs = [...$('tabs').querySelectorAll('button')]
  tabs.forEach(
    (b, i) =>
      (b.onclick = () => {
        tabs.forEach((t) => t.classList.toggle('current', t === b))
        $('heading').textContent = b.textContent
        $('text').textContent = [
          'Aquí aparecerán las asignaturas que cursas juntas, incluso si pertenecen a distintos semestres.',
          'Aquí podrás consultar los intentos y calificaciones por periodo.',
          'Aquí podrás reunir ejercicios y temas por parcial.',
        ][i]!
      }),
  )
  tabs[0]!.click()
  $('atlas').innerHTML =
    '<div class="legend">' +
    Object.keys(colors).map(badge).join('') +
    '</div>' +
    data.semestres
      .map(
        (s, i) =>
          '<div class="line"><h3>Semestre <b>' +
          String(i + 1).padStart(2, '0') +
          '</b></h3>' +
          groups[i]!.list.map(
            (a) =>
              '<button class="box" title="' +
              esc(a.area) +
              '" style="--color:' +
              colors[a.area!] +
              '" data-jump="' +
              i +
              '" data-k="' +
              esc(a.clave) +
              '"><small>' +
              esc(a.clave) +
              '</small>' +
              esc(a.nombre) +
              '<small>' +
              a.creditos +
              ' créditos</small></button>',
          ).join('') +
          (s.creditos_optativos
            ? '<button style="--color:#7c8891" class="box" data-options>Optativas<small>' +
              s.creditos_optativos +
              ' créditos</small></button>'
            : '') +
          '</div>',
      )
      .join('')

  function openCourse(i: number, key: string) {
    switchTo(false)
    choose(i)
    const card = Array.from($('results').querySelectorAll<HTMLDetailsElement>('.course')).find(
      (el) => el.querySelector('.key')?.textContent === key,
    )
    if (card) {
      card.open = true
      card.scrollIntoView()
    }
    return card
  }
  $('atlas').addEventListener('click', (e) => {
    const button = e.target instanceof Element ? e.target.closest('button') : null
    if (!button) return
    if (button.dataset.k) openCourse(Number(button.dataset.jump), button.dataset.k)
    else if (button.hasAttribute('data-options')) {
      switchTo(false)
      choose(14)
    }
  })
  $('results').addEventListener('click', (e) => {
    if (e.target instanceof HTMLElement && e.target.hasAttribute('data-toggle')) toggleAll(e.target)
  })
  const resources = initResources(
    library,
    courses,
    cls('1540'),
    cls,
    () => openCourse(4, '1540'),
    () => switchTo(mapMode),
  )
  function deepLink() {
    const parts = location.hash.split('/')
    if (parts.length !== 7 || parts[1] !== 'materia' || parts[3] !== 'tema' || parts[5] !== 'subtema')
      return
    const key = parts[2]!,
      number = parts[6]!
    const topic = cls(key)?.temas.find((t) => t.numero === parts[4])
    const sub = topic?.subtemas.find((s) => s.numero === number)
    if (!sub) return
    resources.leave()
    if (!document.getElementById(sub.id) || $('list').hidden) {
      const group = groups.findIndex((g) => g.list.includes(cls(key)))
      openCourse(group, key)
    }
    const row = document.getElementById(sub.id)
    if (!row) return
    for (const parent of [
      row.closest<HTMLDetailsElement>('.theme'),
      row.closest<HTMLDetailsElement>('.course'),
    ])
      if (parent) parent.open = true
    document.querySelector('.destination')?.classList.remove('destination')
    row.classList.add('destination')
    row.scrollIntoView({ block: 'center' })
  }
  draw()
  window.addEventListener('hashchange', deepLink)
  deepLink()
}
load().catch((error) => {
  console.error(error)
  $('results').textContent = 'No se pudo cargar el plan. Recarga la página para reintentar.'
})
