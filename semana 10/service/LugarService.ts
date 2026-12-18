import * as repo from '../repository/LugarRepository';
import type { DatosLugar } from '../model/Lugar';

function validar(datos: DatosLugar) {
  const nombre = datos.nombre.trim();
  if (!nombre) throw new Error('El nombre no puede dejarse vacío');
  return { ...datos, nombre, foto: datos.foto.trim() };
}

export async function cargarLugares() {
  return repo.cargarLugares();
}

export async function cargarLugarCompleto(id: string) {
  return repo.cargarLugarCompleto(id);
}

export async function crearLugar(datos: DatosLugar) {
  return repo.crearLugar(validar(datos));
}

export async function actualizarLugar(id: string, datos: DatosLugar) {
  return repo.actualizarLugar(id, validar(datos));
}

export async function borrarLugar(id: string) {
  await repo.borrarLugar(id);
}
