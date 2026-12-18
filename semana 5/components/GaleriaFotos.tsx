import React from 'react'
import { FlatList, ImageSourcePropType, View } from 'react-native'
import FotoGaleria from './FotoGaleria'

type GaleriaFotosProps = { fotos: ImageSourcePropType[] }

export default function GaleriaFotos({ fotos }: GaleriaFotosProps) {
  return (
    <View style={{ height: 300 }}>
      <FlatList
        horizontal
        data={fotos}
        showsHorizontalScrollIndicator={false}
        keyExtractor={(_, index) => String(index)}
        renderItem={({ item }) => <FotoGaleria foto={item} />}
      />
    </View>
  )
}
