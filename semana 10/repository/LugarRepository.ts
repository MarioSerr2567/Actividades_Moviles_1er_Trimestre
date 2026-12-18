import axios from 'axios';
import Constants from 'expo-constants';
import { Platform } from 'react-native';
import type { DatosLugar, ListaLugares, LugarCompleto } from '../model/Lugar';

const host = Constants.expoConfig?.hostUri?.split(':')[0] ||
  (Platform.OS === 'android' ? '10.0.2.2' : 'localhost');
const api = axios.create({
  baseURL: process.env.EXPO_PUBLIC_API_URL || 'http://' + host + ':3000',
  timeout: 10000
});

export async function cargarLugares() {
  return (await api.get<ListaLugares>('/lugares')).data;
}

export async function cargarLugarCompleto(id: string) {
  return (await api.get<LugarCompleto>('/lugares/' + encodeURIComponent(id))).data;
}

export async function crearLugar(datos: DatosLugar) {
  return (await api.post<LugarCompleto>('/lugares', datos)).data;
}

export async function actualizarLugar(id: string, datos: DatosLugar) {
  return (await api.put<LugarCompleto>('/lugares/' + encodeURIComponent(id), datos)).data;
}

export async function borrarLugar(id: string) {
  await api.delete('/lugares/' + encodeURIComponent(id));
}
