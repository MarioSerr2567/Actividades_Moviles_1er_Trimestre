import type { Emisoras } from '../model/Types'

type Estacion = {
  stationuuid: string
  name: string
  favicon?: string
  tags?: string
  country: string
  countrycode: string
  language: string
  url: string
  url_resolved?: string
}

const servidores = [
  'http://162.55.180.156',
  'https://de1.api.radio-browser.info',
  'https://nl1.api.radio-browser.info',
]

export async function consultarEmisoras(nombre: string, offset = 0, limit = 10): Promise<Emisoras> {
  const ruta = '/json/stations/byname/' + encodeURIComponent(nombre.trim())
  const consulta = ruta + '?offset=' + offset + '&limit=' + limit
  for (const servidor of servidores) {
    const control = new AbortController()
    const tiempo = setTimeout(() => control.abort(), 6500)
    try {
      const respuesta = await fetch(servidor + consulta, {
        method: 'GET',
        headers: { 'User-Agent': 'RadiosMundo/1.0' },
        signal: control.signal,
      })
      if (!respuesta.ok) continue
      const datos: Estacion[] = await respuesta.json()
      return datos.map(e => ({
        id: e.stationuuid,
        nombre: e.name.trim(),
        icono: e.favicon?.trim() || 'https://placehold.co/256x256/png?text=Radio',
        tags: (e.tags || '').split(',').map(t => t.trim()).filter(Boolean).slice(0, 8),
        pais: e.country,
        codigoPais: e.countrycode,
        idioma: e.language,
        url: e.url_resolved || e.url,
      }))
    } catch (error) {
      console.warn('Servidor no disponible', servidor, error)
    } finally {
      clearTimeout(tiempo)
    }
  }
  throw new Error('No se pudo consultar Radio Browser. Comprueba tu conexión e inténtalo de nuevo.')
}
