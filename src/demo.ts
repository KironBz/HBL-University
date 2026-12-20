import type { Course } from './catalog'
// Material sintético de la maqueta. No cargar aquí HTML de terceros.
export interface DemoItem {
  id: number
  n: number
  type: string
  title: string
  body: string | [string, string][]
  mode?: string
  tsukinome?: { libroId: null; ejemplo: string; asignatura: string; tema: string | null }
}
export function demo(pilot: Course) {
  const unit = pilot.temas.find((t) => t.numero === '8')!,
    subs = unit.subtemas
  const circle = `<svg viewBox="0 0 420 234" role="img" aria-label="Círculo de Mohr con centro 50 y radio 50 MPa"><path stroke="#8a9fab" d="M16 119H398M94 12V222"/><circle cx="194" cy="119" r="100" fill="#277b7210" stroke="#186960" stroke-width="2.5"/><path d="M114 179L274 59" stroke="#a93838" stroke-width="2"/><g fill="#a93838"><circle cx="274" cy="59" r="4"/><circle cx="114" cy="179" r="4"/><circle cx="194" cy="119" r="3"/></g><g font-family="system-ui" font-size="13" fill="#14374a"><text x="101" y="15">τ (MPa)</text><text x="341" y="112">σ (MPa)</text><text x="81" y="136">0</text><text x="182" y="136">50</text><text x="292" y="136">100</text><text x="279" y="54">A (90, 30)</text><text x="22" y="197">B (10, −30)</text></g></svg>`
  const lab = `<p>σₓ = 90 MPa · σᵧ = 10 MPa · τₓᵧ = 30 MPa. Gira los ejes en sentido antihorario.</p><label>Ángulo θ<input aria-label="Ángulo en grados" type="range" min="0" max="180" value="0" oninput="let a=this.value*Math.PI/90,c=Math.cos(a),s=Math.sin(a);this.parentNode.nextElementSibling.textContent=this.value+'° · σ′ = '+(50+40*c+30*s).toFixed(2)+' MPa · τ′ = '+(-40*s+30*c).toFixed(2)+' MPa'"></label><output>0° · σ′ = 90 MPa · τ′ = 30 MPa</output>`
  const resources: DemoItem[] = [],
    promptsList: DemoItem[] = []
  function add(n: number, type: string, title: string, body: DemoItem['body'], mode = 'integrada') {
    resources.push({ n, type, title, body, mode, id: resources.length })
  }
  add(
    0,
    'Guía',
    'Ruta de estudio de Mecánica de Sólidos',
    'Empieza por el equilibrio y las propiedades del material. Después identifica las cargas internas, calcula los esfuerzos y transforma el estado en el punto crítico.',
  )
  add(
    8,
    'Formulario',
    'Resumen del tema 8',
    'Para esfuerzo plano, define C = (σₓ + σᵧ)/2 y D = (σₓ − σᵧ)/2. El radio R = √(D² + τₓᵧ²) permite obtener σ₁,₂ = C ± R.',
  )
  add(
    2,
    'Ejercicio',
    'Carga axial y flexión · Ejercicio 01',
    '<h3>Enunciado</h3>Una barra tiene P = 12 kN de tensión, A = 600 mm², M = 40 000 N·mm, c = 10 mm e I = 20 000 mm⁴. Calcula el esfuerzo normal en ambas fibras extremas.<h3>Solución</h3><div class="formula">P/A = 20 MPa &nbsp; · &nbsp; Mc/I = 20 MPa</div><p>En la fibra que se alarga, suma ambas contribuciones. En la opuesta, réstalas. Resultan 40 MPa y 0 MPa.</p>',
    'unificado',
  )
  add(
    3,
    'Apuntes',
    'Ángulo físico y ángulo doble',
    'Un giro de ejes de θ implica recorrer 2θ en el círculo. Con τ positivo hacia arriba y giro físico antihorario, el recorrido gráfico es horario.',
  )
  add(
    3,
    'Formulario',
    'Transformación en el plano',
    'D = (σₓ − σᵧ)/2 · C = (σₓ + σᵧ)/2<div class="formula">σ′ = C + D cos(2θ) + τₓᵧ sen(2θ)<br>τ′ = −D sen(2θ) + τₓᵧ cos(2θ)</div>',
  )
  add(3, 'Simulador', 'Giro de ejes', lab)
  add(
    4,
    'Ejercicio',
    'Ejercicio 02 · Esfuerzos principales',
    '<h3>Problema</h3>Determina los esfuerzos principales de un elemento con σₓ = 90, σᵧ = 10 y τₓᵧ = 30 MPa.<h3>Construcción</h3>El centro es el promedio, 50 MPa. La semidiferencia es 40 MPa.' +
      circle +
      '<div class="formula">R = √(40² + 30²) = 50 MPa</div><p>Los cortes del círculo con el eje horizontal dan σ₁ = 100 MPa y σ₂ = 0 MPa.</p>',
    'unificado',
  )
  add(
    4,
    'Ejercicio',
    'Ejercicio 03 · Círculo de Mohr',
    [
      [
        'Enunciado',
        'Para A (90, 30) y B (10, −30) en MPa, encuentra el centro y el cortante máximo en el plano.',
      ],
      [
        'Resolución',
        'El punto medio del diámetro es (50, 0). La distancia desde el centro hasta A es √(40² + 30²) = 50 MPa, igual al cortante máximo en el plano.',
      ],
      ['Diagrama', circle],
      ['Comprobación', lab],
    ],
    'compuesto',
  )
  add(4, 'Simulador', 'Laboratorio de esfuerzos · Ángulo doble', circle + lab, 'externa')
  add(
    4,
    'Diagrama',
    'Centro, radio y puntos conjugados',
    circle +
      'Los puntos A y B son extremos de un diámetro. Las caras físicas están separadas 90° y sus puntos en el círculo, 180°.',
  )
  add(
    4,
    'Teoría',
    '¿Por qué aparece un círculo?',
    'Al elevar al cuadrado y sumar las ecuaciones transformadas se obtiene una distancia constante al centro.<div class="formula">(σ′ − C)² + τ′² = D² + τₓᵧ²</div>',
  )
  add(
    4,
    'Formulario',
    'Valores principales',
    '<div class="formula">σ₁,₂ = (σₓ + σᵧ)/2 ± √[((σₓ − σᵧ)/2)² + τₓᵧ²]</div>',
  )
  add(
    4,
    'Apuntes',
    'Convenio de signos',
    'Indica el sentido positivo de τ antes de trazar el círculo. Si inviertes el eje vertical, invierte también el sentido de recorrido de 2θ.',
  )
  add(
    4,
    'Ejercicio',
    'Ejercicio 04 · Cortante puro',
    'Para σₓ = σᵧ = 0 y τₓᵧ = 25 MPa, el círculo se centra en el origen y su radio es 25 MPa. Los esfuerzos principales son +25 MPa y −25 MPa.',
    'unificado',
  )
  add(
    4,
    'Teoría',
    'Mohr para deformaciones',
    'Si γₓᵧ es la deformación angular de ingeniería, la ordenada es γₓᵧ/2. El radio del círculo equivale a la mitad de la deformación angular máxima en el plano.',
  )
  add(
    4,
    'Guía',
    'Trazado a mano',
    '1. Fija una escala igual en ambos ejes.<br>2. Ubica las caras conjugadas.<br>3. Marca su punto medio.<br>4. Traza el círculo y lee las intersecciones.',
  )
  add(
    4,
    'Formulario',
    'Orientación principal',
    '<div class="formula">θ₁ = ½ atan2(2τₓᵧ, σₓ − σᵧ)</div>El segundo eje está a 90°. Si el radio es cero, todas las direcciones son principales.',
  )
  add(
    4,
    'Guía',
    'Lista de comprobación',
    'Verifica la suma σ₁ + σ₂ = σₓ + σᵧ, el producto σ₁σ₂ = σₓσᵧ − τₓᵧ² y que el cortante en los planos principales sea cero.',
  )
  add(
    5,
    'Formulario',
    'Von Mises en esfuerzo plano',
    '<div class="formula">σᵥ = √(σₓ² − σₓσᵧ + σᵧ² + 3τₓᵧ²)</div>',
  )
  add(
    5,
    'Ejercicio',
    'Ejercicio 05 · Tensión uniaxial',
    'Para σₓ = 80 MPa, σᵧ = τₓᵧ = 0, se obtiene σᵥ = 80 MPa. Si el límite de fluencia es 240 MPa, el factor respecto a la fluencia es 3.',
    'unificado',
  )
  function book(n: number, key: string, title: string, description: string) {
    add(
      n,
      'Bibliografía',
      title,
      '<h3>Referencia de muestra · Tsukinome</h3><p>' +
        description +
        '</p><div class="note">Ficha local de demostración. El enlace con tu biblioteca está pendiente. La edición y las páginas se definirán al vincular el ejemplar.</div>',
      'ficha',
    )
    resources.at(-1)!.tsukinome = {
      libroId: null,
      ejemplo: key,
      asignatura: pilot.id,
      tema: n === 8 ? unit.id : null,
    }
  }
  book(
    0,
    'demo-01',
    'Mecánica de materiales · Beer y colaboradores',
    'Referencia general para consultar los conceptos de esfuerzo, deformación y comportamiento de materiales a lo largo de la asignatura.',
  )
  book(
    8,
    'demo-02',
    'Mecánica de materiales · R. C. Hibbeler',
    'Lectura sugerida para el tema 8. Localiza los apartados de transformación de esfuerzos en el plano y círculo de Mohr en tu edición.',
  )
  const titleOf = (n: number) =>
    n === 0
      ? 'Toda la asignatura'
      : n === 8
        ? 'Tema 8 · General'
        : '8.' + n + ' · ' + subs[n - 1]!.contenido
  const prompts: [string, string][] = [
    [
      'Plan de repaso',
      'Propón una secuencia de repaso del tema 8 desde superposición hasta fatiga. Separa requisitos, fórmulas y tres problemas de dificultad creciente.',
    ],
    [
      'Superponer cargas',
      'Resuelve el ejercicio adjunto separando cada carga. Justifica si es válido superponer, indica las hipótesis de elasticidad lineal y comprueba la suma con unidades.',
    ],
    [
      'Estado de esfuerzo en un punto',
      'Identifica el punto crítico del problema adjunto. Haz un corte, calcula las resultantes internas y arma el tensor de esfuerzos mostrando las contribuciones individuales.',
    ],
    [
      'Diagrama de cuerpo libre',
      'Genera un HTML autocontenido con diagramas SVG del cuerpo libre, el corte y el elemento diferencial del ejercicio adjunto. Identifica cargas, ejes, sentidos y unidades.',
    ],
    [
      'Resolución paso a paso',
      'Resuelve el problema adjunto por transformación de esfuerzos. Explicita la convención de giro, sustituye los datos y verifica la traza del tensor.',
    ],
    [
      'Resolución rápida',
      'Da la solución mínima para copiar a mano. Identifica el formulazo usado, explica en una línea cuándo aplica y muestra la sustitución y el resultado.',
    ],
    [
      'Elemento girado',
      'Dibuja en SVG el elemento original y el girado del enunciado. Anota el ángulo físico y distingue esfuerzos normales y cortantes mediante color y flechas.',
    ],
    [
      'Deformaciones planas',
      'Resuelve el caso adjunto distinguiendo la deformación angular de ingeniería de la componente tensorial. Verifica el factor dos y las unidades.',
    ],
    [
      'Construir el círculo de Mohr',
      'Resuelve el enunciado adjunto con el círculo de Mohr. Obtén los puntos conjugados, centro, radio, direcciones principales y cortante máximo en el plano. Comprueba con las ecuaciones de transformación.',
    ],
    [
      'Diagrama técnico SVG',
      'Con la solución que adjunto, genera un HTML autónomo con un SVG a escala, ejes con unidades, diámetro, ángulo doble y puntos principales. Evita que se solapen los rótulos.',
    ],
    [
      'Unificar resolución y diagramas',
      'Integra el enunciado, la solución y los diagramas que te entrego en un único HTML sin dependencias. Inserta cada SVG en el paso correspondiente, conserva los datos y destaca el resultado. Si hay contradicciones, señálalas antes de integrar.',
    ],
    [
      'Generar práctica',
      'Crea tres problemas originales de dificultad creciente sobre el círculo de Mohr. Incluye un caso de cortante puro y otro de deformaciones. Separa las soluciones para permitir la autoevaluación.',
    ],
    [
      'Auditar resultados',
      'Revisa mi procedimiento adjunto. Comprueba signos, ángulos, invariantes, escala gráfica y unidades. Identifica el primer paso incorrecto y corrígelo.',
    ],
    [
      'Evaluar fluencia',
      'A partir del estado de esfuerzo adjunto calcula el esfuerzo equivalente de Von Mises, comprueba las hipótesis y evalúa el factor de seguridad si se proporciona la fluencia.',
    ],
  ]
  prompts.forEach(([title, task], id) => {
    let n = [8, 1, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 4, 5][id]!
    promptsList.push({
      id,
      n,
      title,
      type: 'Prompt',
      body:
        'Actúa como docente de Mecánica de Sólidos de Ingeniería Mecatrónica. Contexto: ' +
        titleOf(n) +
        ' ' +
        task +
        ' Responde en español. Si faltan datos indispensables, solicítalos antes de calcular.',
    })
  })
  return { resources, promptsList, titleOf }
}
