import { ImageBackground } from 'expo-image';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { Text } from 'react-native-paper';
import type { Lugar } from '../model/Lugar';
import { sinImagen } from './Foto';

export default function TarjetaLugar({ lugar }: { lugar: Lugar }) {
  const [fallida, setFallida] = useState('');
  return (
    <View style={styles.contenedor}>
      <ImageBackground style={styles.imagen} contentFit="cover"
        source={lugar.foto && fallida !== lugar.foto ? { uri: lugar.foto } : sinImagen}
        onError={() => setFallida(lugar.foto)}>
        <View style={styles.columna}>
          <Text style={styles.titulo}>{lugar.nombre}</Text>
          <Text style={styles.subtitulo}>{[lugar.ciudad, lugar.pais].filter(Boolean).join(', ')}</Text>
        </View>
      </ImageBackground>
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    width: '100%', height: 150, borderRadius: 12, overflow: 'hidden',
    backgroundColor: '#e0ebf0', elevation: 4, shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.3, shadowRadius: 4
  },
  imagen: { flex: 1, justifyContent: 'flex-end' },
  columna: { backgroundColor: 'rgba(0,0,0,0.6)', padding: 10 },
  titulo: { color: 'white', fontSize: 20, fontWeight: 'bold', marginBottom: 4, textTransform: 'capitalize' },
  subtitulo: { color: '#d1d5db', fontSize: 14 }
});
