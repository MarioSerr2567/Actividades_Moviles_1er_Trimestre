import React, { useState } from 'react'
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native'

type Props = {
    onConsultar: (nombre: string) => void
    bloqueado: boolean
}

export default function ConsultadorNombre({ onConsultar, bloqueado }: Props) {
    const [nombre, setNombre] = useState('')

    return (
        <View style={styles.formulario}>
            <TextInput
                placeholder="Nombre"
                accessibilityLabel="Nombre"
                placeholderTextColor="#687280"
                returnKeyType="search"
                onSubmitEditing={() => !bloqueado && onConsultar(nombre)}
                value={nombre}
                onChangeText={setNombre}
                readOnly={bloqueado}
                style={[styles.campo, bloqueado && styles.bloqueado]}
            />
            <Pressable
                disabled={bloqueado}
                accessibilityRole="button"
                onPress={() => onConsultar(nombre)}
                style={({ pressed }) => [
                    styles.boton,
                    pressed && styles.pulsado,
                    bloqueado && styles.bloqueado
                ]}
            >
                <Text style={styles.texto}>Consultar</Text>
            </Pressable>
        </View>
    )
}

const styles = StyleSheet.create({
    formulario: {
        padding: 20,
        flexDirection: 'row',
        gap: 20
    },
    campo: {
        flex: 1,
        backgroundColor: 'white',
        paddingHorizontal: 16,
        paddingVertical: 12,
        borderRadius: 8,
        borderColor: '#D1D5DB',
        borderWidth: 1,
        fontSize: 16,
        color: '#111827'
    },
    boton: {
        backgroundColor: '#2563EB',
        paddingVertical: 14,
        paddingHorizontal: 32,
        borderRadius: 8,
        justifyContent: 'center'
    },
    pulsado: {
        backgroundColor: '#1E40AF',
        opacity: 0.85
    },
    texto: {
        color: 'white',
        fontSize: 16,
        fontWeight: '600'
    },
    bloqueado: {
        opacity: 0.4
    }
})
