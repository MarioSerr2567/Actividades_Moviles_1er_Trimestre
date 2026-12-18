import { consultarApiNationalize } from '../api/NationalizeApi'
import { consultarNombrePais } from '../api/WorldbankApi'
import { getNombreCache, ponerNombreCache } from '../cache/NombresCache'
import type { Paises } from '../model/Pais'

export async function obtenerProbabilidades(nombre: string): Promise<Paises> {
    nombre = nombre.trim().toLowerCase()

    if (nombre === '') {
        throw new Error('El nombre está vacío')
    }

    try {
        return await getNombreCache(nombre)
    } catch {
        const paises = await consultarApiNationalize(nombre)

        const resultados = await Promise.all(paises.map(async pais => ({
            ...pais,
            nombre: await consultarNombrePais(pais.id)
        })))

        await ponerNombreCache(nombre, resultados)
        return resultados
    }
}
