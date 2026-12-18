import React, { useEffect, useMemo, useState } from 'react'
import { FlatList, StyleSheet, View } from 'react-native'
import { FAB, MD3LightTheme, PaperProvider, Portal, Text } from 'react-native-paper'
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context'
import CuadroTextoRotulado from './components/CuadroTextoRotulado'
import CursoPicker from './components/CursoPicker'
import VisorCalificacion from './components/VisorCalificacion'
import FormularioNuevaAsignatura from './components/FormularioNuevaAsignatura'
import { Calificaciones, Curso, CURSOS } from './model/model'
import {
  añadirAsignatura, bajarNota, borrarAsignatura, calcularMedia, inicializarCalificaciones, subirNota,
} from './utils/CalificacionUtils'

export default function App() {
  const [nombre, setNombre] = useState('')
  const [apellidos, setApellidos] = useState('')
  const [curso, setCurso] = useState<Curso>(CURSOS[0])
  const [calificaciones, setCalificaciones] = useState<Calificaciones>(
    () => inicializarCalificaciones(CURSOS[0]),
  )
  const [fbAbierto, setFbAbierto] = useState(false)
  const [alertaVisible, setAlertaVisible] = useState(false)
  const notaMedia = useMemo(() => calcularMedia(calificaciones), [calificaciones])

  useEffect(() => {
    setCalificaciones(inicializarCalificaciones(curso))
  }, [curso])

  function accionNuevaAsignatura() {
    setAlertaVisible(true)
  }

  function aceptarAsignatura(asignatura: string) {
    setCalificaciones(lista => añadirAsignatura(lista, asignatura))
    setAlertaVisible(false)
  }

  return (
    <SafeAreaProvider>
      <PaperProvider theme={MD3LightTheme}>
        <SafeAreaView style={styles.pantalla}>
          <FlatList data={calificaciones} keyExtractor={item => item.asignatura}
            keyboardShouldPersistTaps="handled" keyboardDismissMode="on-drag"
            ListHeaderComponent={
              <View style={styles.cabecera}>
                <Text variant="titleLarge" style={styles.titulo}>Mis notas</Text>
                <CuadroTextoRotulado rotulo="Nombre" placeholder="Ejemplo: Juan Diego"
                  value={nombre} onChangeText={setNombre} />
                <CuadroTextoRotulado rotulo="Apellidos" placeholder="Ejemplo: Bolívar Ramos"
                  value={apellidos} onChangeText={setApellidos} />
                <CursoPicker rotulo="Curso" curso={curso} onChangeCurso={setCurso} />
              </View>
            }
            renderItem={({ item }) => (
              <VisorCalificacion calificacion={item}
                onPressSubirNota={() => setCalificaciones(lista => subirNota(lista, item.asignatura))}
                onPressBajarNota={() => setCalificaciones(lista => bajarNota(lista, item.asignatura))}
                onPressBorrarAsignatura={() => setCalificaciones(lista => borrarAsignatura(lista, item.asignatura))}
              />
            )} />
          <Text variant="titleLarge" style={styles.media}>Nota media: {notaMedia}</Text>
          <Portal>
            <FAB.Group visible open={fbAbierto} icon={fbAbierto ? 'close' : 'plus'}
              backdropColor="rgba(0,0,0,0.8)" onStateChange={({ open }) => setFbAbierto(open)}
              actions={[
                { icon: 'plus', label: 'Nueva asignatura', labelTextColor: 'white', onPress: accionNuevaAsignatura },
                { icon: 'delete', label: 'Borrar notas', labelTextColor: 'white',
                  onPress: () => setCalificaciones(inicializarCalificaciones(curso)) },
              ]} />
          </Portal>
          {alertaVisible && (
            <FormularioNuevaAsignatura visible={alertaVisible} onPressAceptar={aceptarAsignatura}
              onPressCancelar={() => setAlertaVisible(false)} />
          )}
        </SafeAreaView>
      </PaperProvider>
    </SafeAreaProvider>
  )
}

const styles = StyleSheet.create({
  pantalla: { flex: 1, backgroundColor: '#F4F6F8', padding: 20, gap: 16 },
  cabecera: { gap: 16, marginBottom: 10 },
  titulo: { fontWeight: 'bold', textAlign: 'center' },
  media: { textAlign: 'center', marginHorizontal: 56, paddingVertical: 8 },
})

