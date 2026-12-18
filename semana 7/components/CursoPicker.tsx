import React, { useEffect, useState } from 'react'
import { StyleSheet, View } from 'react-native'
import { Text } from 'react-native-paper'
import { Picker } from '@react-native-picker/picker'
import { Curso, CURSOS } from '../model/model'
import { getCurso } from '../utils/CursoUtils'

type CursoPickerProps = {
  rotulo: string
  curso: Curso
  onChangeCurso: (curso: Curso) => void
}

export default function CursoPicker({ rotulo, curso, onChangeCurso }: CursoPickerProps) {
  const [idCursoSeleccionado, setIdCursoSeleccionado] = useState(curso.id)

  useEffect(() => {
    onChangeCurso(getCurso(idCursoSeleccionado))
  }, [idCursoSeleccionado, onChangeCurso])

  return (
    <View style={{ gap: 6 }}>
      <Text variant="titleSmall">{rotulo}</Text>
      <View style={styles.marco}>
        <Picker selectedValue={idCursoSeleccionado} onValueChange={setIdCursoSeleccionado}
          style={styles.selector} itemStyle={{ height: 100, color: '#1C1B1F' }}>
          {CURSOS.map(c => <Picker.Item key={c.id} label={c.nombre} value={c.id} />)}
        </Picker>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  marco: { borderWidth: 1, borderColor: '#79747E', borderRadius: 4, backgroundColor: '#FFFBFE' },
  selector: { marginLeft: 8, color: '#1C1B1F' },
})
