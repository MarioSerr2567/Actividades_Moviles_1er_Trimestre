import React from 'react'
import { ColorSchemeName, Image } from 'react-native'

const IMAGENES = {
  light: require('../assets/granada_light.jpg'),
  dark: require('../assets/granada_dark.jpg'),
}

type CabeceraProps = { tema: ColorSchemeName }

export default function Cabecera({ tema }: CabeceraProps) {
  const imagen = tema === 'light' ? IMAGENES.light : IMAGENES.dark
  return (
    <Image source={imagen} resizeMode="cover" accessibilityLabel="Vista de Granada"
      style={{ width: '100%', height: 250 }} />
  )
}
