import AsyncStorage from '@react-native-async-storage/async-storage'
import type { Paises } from '../model/Pais'

export async function ponerNombreCache(nombre: string, paises: Paises) {
    await AsyncStorage.setItem(nombre, JSON.stringify(paises))
}

export async function getNombreCache(nombre: string): Promise<Paises> {
    const datos = await AsyncStorage.getItem(nombre)

    if (datos === null) {
        throw new Error('No se encuentra el nombre en el Async Storage')
    }

    return JSON.parse(datos)
}
