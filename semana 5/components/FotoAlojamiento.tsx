import React from 'react'
import { Image, ImageSourcePropType, StyleSheet, View } from 'react-native'

type FotoAlojamientoProps = { foto: ImageSourcePropType }

export default function FotoAlojamiento({ foto }: FotoAlojamientoProps) {
  return (
    <View style={styles.columna}>
      <Image source={foto} resizeMode="cover" style={styles.imagen} />
    </View>
  )
}

const styles = StyleSheet.create({
  columna: { width: '50%', padding: 5 },
  imagen: { width: '100%', aspectRatio: 1 },
})
