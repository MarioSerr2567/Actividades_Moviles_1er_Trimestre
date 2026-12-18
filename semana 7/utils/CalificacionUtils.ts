import type { Asignatura, Calificaciones, Curso } from '../model/model'

export function inicializarCalificaciones(curso: Curso): Calificaciones {
  return curso.asignaturas.map(asignatura => ({ asignatura, nota: 0 }))
}

function buscar(lista: Calificaciones, nombre: Asignatura) {
  const clave = nombre.trim().toLowerCase()
  return lista.find(c => c.asignatura.toLowerCase() === clave)
}

function cambiarNota(lista: Calificaciones, nombre: Asignatura, cambio: number): Calificaciones {
  const actual = buscar(lista, nombre)
  if (!actual) return lista
  const nota = Math.max(0, Math.min(10, actual.nota + cambio))
  if (actual.nota === nota) return lista
  return lista.map(c => c === actual ? { ...c, nota } : c)
}

export function subirNota(lista: Calificaciones, nombre: Asignatura): Calificaciones {
  return cambiarNota(lista, nombre, 1)
}

export function bajarNota(lista: Calificaciones, nombre: Asignatura): Calificaciones {
  return cambiarNota(lista, nombre, -1)
}

export function añadirAsignatura(lista: Calificaciones, nombre: Asignatura): Calificaciones {
  const asignatura = nombre.trim()
  if (!asignatura || buscar(lista, asignatura)) return lista
  return [...lista, { asignatura, nota: 0 }]
}

export function borrarAsignatura(lista: Calificaciones, nombre: Asignatura): Calificaciones {
  const actual = buscar(lista, nombre)
  return actual ? lista.filter(c => c !== actual) : lista
}

export function calcularMedia(lista: Calificaciones): number {
  if (!lista.length) return 0
  const suma = lista.reduce((total, c) => total + c.nota, 0)
  return Number((suma / lista.length).toFixed(2))
}
