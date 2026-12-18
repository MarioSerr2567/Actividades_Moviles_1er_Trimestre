import axios from 'axios'

export async function consultarNombrePais(codigoPais: string): Promise<string> {
    const url = `https://api.worldbank.org/v2/es/country/${codigoPais}?format=json`
    const respuesta = await axios.get(url, { timeout: 10000 })

    return respuesta.data[1]?.[0]?.name || codigoPais
}
