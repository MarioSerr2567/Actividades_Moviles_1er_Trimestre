import React from 'react'
import { ColorValue, ImageBackground, ImageSourcePropType, StyleSheet, Text } from 'react-native'
import { useFonts } from 'expo-font'

type ImagenRotuladaProps = {
  foto: ImageSourcePropType
  texto: string
  color: ColorValue
}

const fuentes = { BebasNeue: require('../assets/BebasNeue-Regular.ttf') }

export default function ImagenRotulada({ foto, texto, color }: ImagenRotuladaProps) {
  const [cargada, error] = useFonts(fuentes)
  return (
    <ImageBackground source={foto} style={styles.imagen} resizeMode="cover">
      {(cargada || error) && (
        <Text style={[styles.titulo, { color }, error && { fontFamily: undefined }]}>
          {texto}
        </Text>
      )}
    </ImageBackground>
  )
}

const styles = StyleSheet.create({
  imagen: {
    width: '100%', height: 200, marginVertical: 5,
    justifyContent: 'center', alignItems: 'center',
  },
  titulo: {
    fontFamily: 'BebasNeue', fontSize: 48, textAlign: 'center',
    textShadowColor: '#000',
    textShadowOffset: { width: 0, height: 3 },
    textShadowRadius: 4.65,
    elevation: 6,
  },
})
