import React from 'react'
import { View } from 'react-native'
import { Text, TextInput } from 'react-native-paper'

type CuadroTextoRotuladoProps = {
  rotulo: string
  placeholder: string
  value: string
  onChangeText: (text: string) => void
}

export default function CuadroTextoRotulado({
  rotulo, placeholder, value, onChangeText,
}: CuadroTextoRotuladoProps) {
  return (
    <View style={{ gap: 6 }}>
      <Text variant="titleSmall">{rotulo}</Text>
      <TextInput mode="outlined" accessibilityLabel={rotulo} placeholder={placeholder}
        value={value} onChangeText={onChangeText} autoCapitalize="words" />
    </View>
  )
}
