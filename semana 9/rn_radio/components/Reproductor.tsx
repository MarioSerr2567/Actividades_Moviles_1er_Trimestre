import React, { useState } from 'react'
import { Image, Pressable, View, useWindowDimensions } from 'react-native'
import { Icon, IconButton, Text, useTheme } from 'react-native-paper'
import Slider from '@react-native-community/slider'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { Emisora } from '../model/Types'

type Props = {
  emisora: Emisora
  setEmisora: (emisora: Emisora | undefined) => void
}

export default function Reproductor({ emisora, setEmisora }: Props) {
  const { colors } = useTheme()
  const { height } = useWindowDimensions()
  const { bottom } = useSafeAreaInsets()
  const [proporcion, setProporcion] = useState(1)
  const [fallo, setFallo] = useState(false)
  const bandera = 'https://flagsapi.com/' + emisora.codigoPais + '/flat/32.png'

  return (
    <View style={{ flex: 1 }}>
      <Pressable accessibilityLabel="Cerrar reproductor" onPress={() => setEmisora(undefined)}
        style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.4)' }} />
      <View style={{ position: 'absolute', bottom: 0, width: '100%', padding: 4,
        paddingBottom: bottom + 8, backgroundColor: colors.elevation.level3,
        borderTopLeftRadius: 28, borderTopRightRadius: 28, alignItems: 'center' }}>
        {fallo ? <Icon source="radio" size={100} /> :
          <Image source={{ uri: emisora.icono }} resizeMode="contain"
            onError={() => setFallo(true)}
            onLoad={({ nativeEvent: { source } }) => {
              if (source.width && source.height) setProporcion(source.width / source.height)
            }}
            style={{ width: '100%', aspectRatio: proporcion, maxHeight: height * 0.44, borderRadius: 24 }} />}
        <Text variant="titleLarge" numberOfLines={2} style={{ textAlign: 'center', marginTop: 10 }}>
          {emisora.nombre}
        </Text>
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          {!!emisora.codigoPais && <Image source={{ uri: bandera }} style={{ width: 32, height: 32, marginRight: 8 }} />}
          <Text>{emisora.pais}</Text>
        </View>
        <IconButton icon="play-circle" iconColor={colors.primary} size={60} disabled accessibilityLabel="Reproducir" />
        <Text variant="bodyMedium">Audio desactivado</Text>
        <View style={{ flexDirection: 'row', alignItems: 'center', paddingHorizontal: 20 }}>
          <Icon source="volume-low" size={22} color={colors.onSurfaceVariant} />
          <Slider disabled style={{ flex: 1, height: 48 }} minimumValue={0} maximumValue={1} step={0.01} value={1} />
          <Icon source="volume-high" size={22} color={colors.onSurfaceVariant} />
        </View>
      </View>
    </View>
  )
}
