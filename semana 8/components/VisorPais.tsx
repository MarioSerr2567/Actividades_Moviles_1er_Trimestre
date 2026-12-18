import React from 'react'
import { Image, StyleSheet, Text, View } from 'react-native'
import type { Pais } from '../model/Pais'

type Props = {
    pais: Pais
}

export default function VisorPais({ pais }: Props) {
    const bandera = `https://flagsapi.com/${pais.id}/flat/64.png`
    const porcentaje = (pais.probabilidad * 100).toFixed(0)

    return (
        <View style={styles.tarjeta}>
            <View style={styles.bandera}>
                <Image source={{ uri: bandera }} style={styles.imagen} resizeMode="contain" />
            </View>
            <View style={styles.datos}>
                <Text style={styles.nombre}>{pais.nombre}</Text>
                <Text style={styles.probabilidad}>Probabilidad: {porcentaje} %</Text>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    tarjeta: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 12,
        marginHorizontal: 16,
        marginVertical: 6,
        borderRadius: 10,
        backgroundColor: 'white',
        elevation: 2
    },
    bandera: {
        width: 64,
        height: 48,
        backgroundColor: '#EEE',
        borderRadius: 4,
        marginRight: 12
    },
    imagen: {
        width: 64,
        height: 48
    },
    datos: {
        flex: 1
    },
    nombre: {
        fontSize: 16,
        fontWeight: '600',
        color: '#333'
    },
    probabilidad: {
        fontSize: 14,
        color: '#555',
        marginTop: 2
    }
})
