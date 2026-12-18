import React, { useCallback, useEffect, useRef, useState } from 'react'
import { Alert, FlatList, Keyboard, Modal, StatusBar, View } from 'react-native'
import { ActivityIndicator, IconButton, MD3Theme, Searchbar, Switch, Text } from 'react-native-paper'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Emisora, Emisoras } from '../model/Types'
import { consultarEmisoras } from '../repository/RadioRepository'
import { temaClaro } from '../themes/TemaClaro'
import { temaOscuro } from '../themes/TemaOscuro'
import EmisoraCard from './EmisoraCard'
import Reproductor from './Reproductor'

type Props = { tema: MD3Theme, setTema: (tema: MD3Theme) => void }
const limite = 10

export default function AppRadio({ tema, setTema }: Props) {
  const [temaOscuroActivado, setTemaOscuroActivado] = useState(tema === temaOscuro)
  const [emisora, setEmisora] = useState<Emisora>()
  const [busqueda, setBusqueda] = useState('')
  const [listaEmisoras, setListaEmisoras] = useState<Emisoras>([])
  const [offset, setOffset] = useState(0)
  const [cargando, setCargando] = useState(false)
  const [sinResultados, setSinResultados] = useState(false)
  // Cada búsqueda conserva su propia página aunque se edite el buscador.
  const consulta = useRef({ nombre: '', pendiente: false, fin: true })
  const lista = useRef<FlatList<Emisora>>(null)

  useEffect(() => {
    function cambiarTema() {
      setTema(temaOscuroActivado ? temaOscuro : temaClaro)
      AsyncStorage.setItem('tema', temaOscuroActivado ? 'oscuro' : 'claro')
        .catch(() => Alert.alert('No se pudo guardar el tema'))
    }
    cambiarTema()
  }, [temaOscuroActivado, setTema])

  async function accionConsultarEmisoras(inicio = offset) {
    const actual = consulta.current
    if (actual.pendiente || actual.fin) return
    actual.pendiente = true
    setCargando(true)
    try {
      const datos = await consultarEmisoras(actual.nombre, inicio, limite)
      if (consulta.current !== actual) return
      actual.fin = datos.length < limite
      setSinResultados(inicio === 0 && !datos.length)
      setListaEmisoras(prev => {
        const ids = new Set(prev.map(e => e.id))
        return [...prev, ...datos.filter(e => !ids.has(e.id) && ids.add(e.id))]
      })
      setOffset(inicio + limite)
    } catch (error) {
      if (consulta.current === actual) Alert.alert('Error de búsqueda', String(error))
    } finally {
      actual.pendiente = false
      if (consulta.current === actual) setCargando(false)
    }
  }

  function buscarEmisoras(texto: string) {
    Keyboard.dismiss()
    const nombre = texto.trim()
    consulta.current = { nombre, pendiente: false, fin: !nombre }
    lista.current?.scrollToOffset({ offset: 0, animated: false })
    setListaEmisoras([])
    setOffset(0)
    setSinResultados(false)
    setCargando(false)
    if (nombre) accionConsultarEmisoras(0)
  }

  const renderItem = useCallback(({ item }: { item: Emisora }) =>
    <EmisoraCard emisora={item} setEmisora={setEmisora} />, [setEmisora])

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: tema.colors.background, paddingHorizontal: 16 }}>
      <StatusBar barStyle={tema.dark ? 'light-content' : 'dark-content'} />
      <Text variant="titleLarge" style={{ textAlign: 'center', marginVertical: 24 }}>Radios del Mundo</Text>
      <Searchbar value={busqueda} placeholder="Buscar emisora" returnKeyType="search"
        onChangeText={setBusqueda} onClearIconPress={() => buscarEmisoras('')}
        onSubmitEditing={() => buscarEmisoras(busqueda)} onIconPress={() => buscarEmisoras(busqueda)} />
      <FlatList ref={lista} style={{ flex: 1, marginTop: 6 }} data={listaEmisoras}
        keyExtractor={item => item.id} renderItem={renderItem} keyboardShouldPersistTaps="handled"
        onEndReached={() => accionConsultarEmisoras()} onEndReachedThreshold={0.5}
        initialNumToRender={10} maxToRenderPerBatch={10}
        ListEmptyComponent={sinResultados ? <Text style={{ margin: 20 }}>No se encontraron emisoras.</Text> : null}
        ListFooterComponent={cargando ? <ActivityIndicator style={{ margin: 16 }} /> : null} />
      <View style={{ flexDirection: 'row', justifyContent: 'flex-end', alignItems: 'center' }}>
        <IconButton icon="weather-sunny" size={20} disabled={temaOscuroActivado} />
        <Switch accessibilityLabel="Tema oscuro" value={temaOscuroActivado} onValueChange={setTemaOscuroActivado} />
        <IconButton icon="weather-night" size={20} disabled={!temaOscuroActivado} />
      </View>
      {emisora && <Modal transparent animationType="slide" onRequestClose={() => setEmisora(undefined)}>
        <Reproductor emisora={emisora} setEmisora={setEmisora} />
      </Modal>}
    </SafeAreaView>
  )
}
