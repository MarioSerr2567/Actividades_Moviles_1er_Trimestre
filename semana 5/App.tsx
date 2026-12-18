import React from 'react'
import { ScrollView, StatusBar, StyleSheet, useColorScheme, View } from 'react-native'
import Cabecera from './components/Cabecera'
import Titulo from './components/Titulo'
import GaleriaFotos from './components/GaleriaFotos'
import GaleriaRutas from './components/GaleriaRutas'
import GaleriaAlojamientos from './components/GaleriaAlojamientos'
import { TEMA_CLARO } from './themes/TemaClaro'
import { TEMA_OSCURO } from './themes/TemaOscuro'

export default function App() {
  const LISTA_ACTIVIDADES = [
    require('./assets/actividad1.jpg'),
    require('./assets/actividad2.jpg'),
    require('./assets/actividad3.jpg'),
    require('./assets/actividad4.jpg'),
    require('./assets/actividad5.jpg'),
  ]
  const RUTAS = {
    'Albaicín': require('./assets/mejores1.jpg'),
    'Sacromonte': require('./assets/mejores2.jpg'),
    'El Centro': require('./assets/mejores3.jpg'),
  }
  const LISTA_ALOJAMIENTOS = [
    require('./assets/alojamiento1.jpg'),
    require('./assets/alojamiento2.jpg'),
    require('./assets/alojamiento3.jpg'),
    require('./assets/alojamiento4.jpg'),
  ]

  const tema = useColorScheme() ?? 'light'
  const temaActivo = tema === 'dark' ? TEMA_OSCURO : TEMA_CLARO
  if (__DEV__) console.log('Tema del dispositivo', tema)

  return (
    <View style={[styles.contenedorPrincipal, { backgroundColor: temaActivo.colorFondo }]}>
      <StatusBar barStyle={tema === 'dark' ? 'light-content' : 'dark-content'} />
      <ScrollView>
        <Cabecera tema={tema} />
        <View style={styles.contenedorSecundario}>
          <Titulo texto="Qué hacer en Granada" color={temaActivo.colorTitulo} />
          <GaleriaFotos fotos={LISTA_ACTIVIDADES} />
          <Titulo texto="Las mejores rutas" color={temaActivo.colorTitulo} />
          <GaleriaRutas fotos={RUTAS} color={temaActivo.colorTextoFoto} />
          <Titulo texto="Los mejores alojamientos" color={temaActivo.colorTitulo} />
          <GaleriaAlojamientos fotos={LISTA_ALOJAMIENTOS} />
        </View>
      </ScrollView>
    </View>
  )
}

const styles = StyleSheet.create({
  contenedorPrincipal: { flex: 1 },
  contenedorSecundario: { flexGrow: 1, padding: 15, paddingBottom: 35 },
})
