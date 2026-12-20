export interface Line {
  id: string
  numero: string
  contenido: string
  pagina: number
}
export interface Subtopic extends Line {
  apartados: Line[]
}
export interface Topic {
  id: string
  numero: string
  titulo: string
  objetivo: string | null
  horas_temario: number
  pagina: number
  subtemas: Subtopic[]
}
export interface Course {
  id: string
  clave: string
  nombre: string
  tipo: string
  area: string | null
  temas: Topic[]
  semestres_mapa: number[]
  creditos: number
  objetivo: string | null
  pagina_tomo_ii: number
  contenidos_variables_segun: string | null
  nota: string | null
  modalidad: string
  marca_mapa: string | null
  antecedentes_obligatorios: string[]
  consecuentes_obligatorias: string[]
}
export interface Plan {
  id_plan: string
  asignaturas: Course[]
  marcas_mapa: Record<string, string>
  semestres: {
    semestre: number
    claves_obligatorias: string[]
    creditos_obligatorios: number
    creditos_optativos: number
  }[]
}
type Fields = {
  search: HTMLInputElement
  filter: HTMLInputElement
  kind: HTMLSelectElement
  smallnav: HTMLSelectElement
  mobileTopics: HTMLSelectElement
  pop: HTMLDialogElement
}
export function $<K extends string>(id: K) {
  return document.getElementById(id) as K extends keyof Fields ? Fields[K] : HTMLElement
}
export const esc = (s: unknown) =>
  String(s ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
export const clean = (s: string) => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase()
export const plural = (n: number, t: string) =>
  n.toLocaleString('es-MX') + ' ' + t + (n === 1 ? '' : 's')
