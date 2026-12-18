import React from 'react'
import { ColorValue, StyleSheet, Text } from 'react-native'

type TituloProps = { texto: string, color: ColorValue }

export default function Titulo({ texto, color }: TituloProps) {
  return <Text accessibilityRole="header" style={[styles.titulo, { color }]}>{texto}</Text>
}

const styles = StyleSheet.create({
  titulo: { fontSize: 24, fontWeight: 'bold', marginVertical: 20 },
})
