import { Image } from 'expo-image';
import { useState } from 'react';
import { GlobalStyles } from '../styles/GlobalStyles';

export const sinImagen = require('../assets/sin_imagen.png');

export default function Foto({ url, nombre }: { url: string; nombre: string }) {
  const [fallida, setFallida] = useState('');
  return (
    <Image source={url.trim() && fallida !== url ? { uri: url.trim() } : sinImagen}
      style={GlobalStyles.imagen} contentFit="cover" accessibilityLabel={nombre}
      onError={() => setFallida(url)} />
  );
}
