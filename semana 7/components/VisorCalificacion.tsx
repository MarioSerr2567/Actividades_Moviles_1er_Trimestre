import React from 'react'
import { StyleSheet } from 'react-native'
import { IconButton, Surface, Text } from 'react-native-paper'
import type { Calificacion } from '../model/model'

type Props = {
  calificacion: Calificacion
  onPressSubirNota: () => void
  onPressBajarNota: () => void
  onPressBorrarAsignatura: () => void
}

export default function VisorCalificacion({
  calificacion, onPressSubirNota, onPressBajarNota, onPressBorrarAsignatura,
}: Props) {
  const { asignatura, nota } = calificacion
  return (
    <Surface style={styles.fila}>
      <IconButton icon="delete" size={24} iconColor="gray" onPress={onPressBorrarAsignatura}
        accessibilityLabel={'Borrar ' + asignatura} />
      <Text variant="titleMedium" style={{ flex: 1 }}>{asignatura}</Text>
      <IconButton icon="minus" size={24} iconColor="white" containerColor="#D32F2F"
        accessibilityLabel={'Bajar nota de ' + asignatura} onPress={onPressBajarNota} />
      <Text variant="headlineMedium" style={styles.nota}>{nota}</Text>
      <IconButton icon="plus" size={24} iconColor="white" containerColor="#2E7D32"
        accessibilityLabel={'Subir nota de ' + asignatura} onPress={onPressSubirNota} />
    </Surface>
  )
}

const styles = StyleSheet.create({
  fila: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: '#E9EEF3',
    marginVertical: 6, marginHorizontal: 2, borderRadius: 8,
  },
  nota: { fontSize: 25, fontWeight: 'bold', minWidth: 30, textAlign: 'center' },
})
