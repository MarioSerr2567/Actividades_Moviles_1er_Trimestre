import React, { useState } from 'react'
import { Button, Dialog, Portal, Text, TextInput } from 'react-native-paper'

type Props = {
  visible: boolean
  onPressAceptar: (nombre: string) => void
  onPressCancelar: () => void
}

export default function FormularioNuevaAsignatura({ visible, onPressAceptar, onPressCancelar }: Props) {
  const [nombreAsignatura, setNombreAsignatura] = useState('')
  const nombre = nombreAsignatura.trim()

  function aceptar() {
    if (nombre) onPressAceptar(nombre)
  }

  return (
    <Portal>
      <Dialog visible={visible} onDismiss={onPressCancelar}>
        <Dialog.Icon icon="book-open-variant" />
        <Dialog.Title>Nueva asignatura</Dialog.Title>
        <Dialog.Content>
          <Text variant="bodyMedium">Introduce el nombre de la asignatura que quieres añadir:</Text>
          <TextInput mode="outlined" placeholder="Nombre de la asignatura"
            left={<TextInput.Icon icon="book-education-outline" />}
            value={nombreAsignatura} onChangeText={setNombreAsignatura}
            onSubmitEditing={aceptar} returnKeyType="done" />
        </Dialog.Content>
        <Dialog.Actions>
          <Button mode="text" onPress={onPressCancelar}>Cancelar</Button>
          <Button mode="contained" icon="check" disabled={!nombre} onPress={aceptar}>Aceptar</Button>
        </Dialog.Actions>
      </Dialog>
    </Portal>
  )
}
