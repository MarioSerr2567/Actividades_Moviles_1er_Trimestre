import React from 'react'
import { Image, ImageSourcePropType, StyleSheet } from 'react-native'

type FotoGaleriaProps = { foto: ImageSourcePropType }

export default function FotoGaleria({ foto }: FotoGaleriaProps) {
  return <Image source={foto} style={styles.imagen} resizeMode="cover" />
}

const styles = StyleSheet.create({
  imagen: { width: 250, height: 300, marginRight: 10, borderRadius: 10 },
})
