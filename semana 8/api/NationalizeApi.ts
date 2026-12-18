import axios from 'axios'
import type { Paises } from '../model/Pais'

type PaisApi = {
    country_id: string
    probability: number
}

export async function consultarApiNationalize(nombre: string): Promise<Paises> {
    const respuesta = await axios.get<{ country: PaisApi[] }>('https://api.nationalize.io/', {
        params: { name: nombre },
        timeout: 10000
    })

    return respuesta.data.country.map(pais => ({
        id: pais.country_id,
        probabilidad: pais.probability,
        nombre: ''
    }))
}
