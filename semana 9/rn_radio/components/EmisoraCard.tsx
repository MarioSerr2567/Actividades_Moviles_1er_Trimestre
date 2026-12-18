import React, { useState } from 'react'
import { FlatList } from 'react-native'
import { Avatar, Card, Chip, useTheme } from 'react-native-paper'
import { Emisora } from '../model/Types'

type EmisoraCardProps = {
  emisora: Emisora
  setEmisora: (emisora: Emisora) => void
}

function EmisoraCardLambda({ emisora, setEmisora }: EmisoraCardProps) {
  const { colors } = useTheme()
  const [fallo, setFallo] = useState(false)
  return (
    <Card onPress={() => setEmisora(emisora)} style={{ marginHorizontal: 3, marginVertical: 7 }}>
      <Card.Title title={emisora.nombre}
        subtitle={emisora.pais + (emisora.idioma ? ' (' + emisora.idioma + ')' : '')}
        left={() => fallo ? <Avatar.Icon size={48} icon="radio" /> :
          <Avatar.Image size={48} source={{ uri: emisora.icono }} onError={() => setFallo(true)} />}
      />
      {emisora.tags.length > 0 && <Card.Content>
        <FlatList data={emisora.tags} numColumns={4} scrollEnabled={false}
          showsVerticalScrollIndicator={false} showsHorizontalScrollIndicator={false}
          keyExtractor={(tag, i) => tag + i}
          renderItem={({ item }) => (
            <Chip compact style={{ flexShrink: 1, marginRight: 6, marginTop: 4, backgroundColor: colors.secondaryContainer }}
              textStyle={{ color: colors.onSecondaryContainer }}>{item}</Chip>
          )} />
      </Card.Content>}
    </Card>
  )
}

export default React.memo(EmisoraCardLambda, (a, b) => a.emisora.id === b.emisora.id)
