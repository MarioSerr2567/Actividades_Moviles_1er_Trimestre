import React, { useState } from 'react'
import { ActivityIndicator, Alert, FlatList, Keyboard, StyleSheet, Text, View } from 'react-native'
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context'
import ConsultadorNombre from './components/ConsultadorNombre'
import VisorPais from './components/VisorPais'
import type { Paises } from './model/Pais'
import { obtenerProbabilidades } from './service/NombresService'

export default function App() {
    const [paises, setPaises] = useState<Paises>([])
    const [cargando, setCargando] = useState(false)

    async function accionConsultarNombre(nombre: string) {
        if (cargando) return
        Keyboard.dismiss()
        console.log(nombre)
        setCargando(true)

        try {
            const resultados = await obtenerProbabilidades(nombre)
            console.log(resultados)
            setPaises(resultados)
        } catch (error) {
            setPaises([])
            Alert.alert('Error', error instanceof Error ? error.message : 'Error al consultar')
        } finally {
            setCargando(false)
        }
    }

    return (
        <SafeAreaProvider>
            <SafeAreaView style={styles.pantalla}>
                <ConsultadorNombre onConsultar={accionConsultarNombre} bloqueado={cargando} />

                {cargando ? (
                    <ActivityIndicator size="large" color="#2563EB" style={styles.centrado} />
                ) : (
                    <FlatList
                        data={paises}
                        keyExtractor={pais => pais.id}
                        renderItem={({ item }) => <VisorPais pais={item} />}
                        contentContainerStyle={styles.lista}
                        ListEmptyComponent={
                            <View style={styles.centrado}>
                                <Text>No se encontraron resultados</Text>
                            </View>
                        }
                    />
                )}
            </SafeAreaView>
        </SafeAreaProvider>
    )
}

const styles = StyleSheet.create({
    pantalla: {
        flex: 1,
        backgroundColor: '#F3F4F6'
    },
    lista: {
        flexGrow: 1
    },
    centrado: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center'
    }
})
