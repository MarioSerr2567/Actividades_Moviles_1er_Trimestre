import React, { useEffect, useState } from 'react'
import { View } from 'react-native'
import { MD3Theme, PaperProvider } from 'react-native-paper'
import { SafeAreaProvider } from 'react-native-safe-area-context'
import AsyncStorage from '@react-native-async-storage/async-storage'
import AppRadio from './components/AppRadio'
import { temaClaro } from './themes/TemaClaro'
import { temaOscuro } from './themes/TemaOscuro'

export default function App() {
  const [tema, setTema] = useState<MD3Theme>()

  useEffect(() => {
    async function cargarTemaInicial() {
      const guardado = await AsyncStorage.getItem('tema').catch(() => null)
      setTema(guardado === 'oscuro' ? temaOscuro : temaClaro)
    }
    cargarTemaInicial()
  }, [])

  if (!tema) return <View />
  return (
    <SafeAreaProvider>
      <PaperProvider theme={tema}>
        <AppRadio tema={tema} setTema={setTema} />
      </PaperProvider>
    </SafeAreaProvider>
  )
}
