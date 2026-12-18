import React from 'react'
import { ColorValue, FlatList, ImageSourcePropType, View } from 'react-native'
import ImagenRotulada from './ImagenRotulada'

type GaleriaRutasProps = {
  fotos: Record<string, ImageSourcePropType>
  color: ColorValue
}

export default function GaleriaRutas({ fotos, color }: GaleriaRutasProps) {
  const listaLugares = Object.keys(fotos)
  return (
    <View>
      <FlatList
        data={listaLugares}
        keyExtractor={lugar => lugar}
        renderItem={({ item }) => <ImagenRotulada foto={fotos[item]} texto={item} color={color} />}
        scrollEnabled={false}
      />
    </View>
  )
}
