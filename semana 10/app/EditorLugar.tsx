import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { Alert, ScrollView, View } from 'react-native';
import { Button, Text, TextInput } from 'react-native-paper';
import Foto from '../components/Foto';
import type { LugarCompleto } from '../model/Lugar';
import { actualizarLugar, crearLugar } from '../service/LugarService';
import { GlobalStyles as s } from '../styles/GlobalStyles';

export default function EditorLugar() {
  const { lugar } = useLocalSearchParams<{ lugar?: string }>();
  const [lugarEditado, setLugarEditado] = useState<LugarCompleto>();
  const [nombre, setNombre] = useState('');
  const [pais, setPais] = useState('');
  const [ciudad, setCiudad] = useState('');
  const [urlFoto, setUrlFoto] = useState('');
  const [descripcion, setDescripcion] = useState('');
  const [guardando, setGuardando] = useState(false);

  useEffect(function inicializarLugarEditado() {
    console.log('Lugar recibido', lugar);
    if (!lugar) return;
    try {
      const datos: LugarCompleto = JSON.parse(lugar);
      setLugarEditado(datos);
      setNombre(datos.nombre);
      setPais(datos.pais);
      setCiudad(datos.ciudad);
      setUrlFoto(datos.foto);
      setDescripcion(datos.descripcion);
    } catch {
      Alert.alert('No se pudieron leer los datos del lugar');
      router.back();
    }
  }, [lugar]);

  async function botonAceptarPulsado() {
    const datos = { nombre, pais, ciudad, foto: urlFoto, descripcion };
    setGuardando(true);
    try {
      if (lugarEditado) await actualizarLugar(lugarEditado.id, datos);
      else await crearLugar(datos);
      router.back();
    } catch (error) {
      Alert.alert('No se pudo guardar', error instanceof Error ? error.message : String(error));
    } finally {
      setGuardando(false);
    }
  }

  return (
    <View style={s.contenedor}>
      <ScrollView keyboardShouldPersistTaps="handled" automaticallyAdjustKeyboardInsets
        contentContainerStyle={{ paddingBottom: 30 }}>
        <Text variant="titleLarge" style={s.titulo}>{lugarEditado ? 'Editar Lugar' : 'Nuevo Lugar'}</Text>
        <View style={{ width: '55%', alignSelf: 'center' }}>
          <Foto url={urlFoto} nombre="Vista previa" />
        </View>
        <TextInput mode="outlined" style={s.campo} label="Nombre" value={nombre} onChangeText={setNombre} />
        <TextInput mode="outlined" style={s.campo} label="País" value={pais} onChangeText={setPais} />
        <TextInput mode="outlined" style={s.campo} label="Ciudad" value={ciudad} onChangeText={setCiudad} />
        <TextInput mode="outlined" style={s.campo} label="URL de la foto" value={urlFoto}
          autoCapitalize="none" autoCorrect={false} keyboardType="url" onChangeText={setUrlFoto} />
        <TextInput mode="outlined" style={[s.campo, { minHeight: 120 }]} label="Descripción"
          multiline value={descripcion} onChangeText={setDescripcion} />
        <Button mode="contained" style={s.campo} loading={guardando} disabled={guardando}
          onPress={botonAceptarPulsado}>Aceptar</Button>
        <Button mode="outlined" disabled={guardando} onPress={() => router.back()}>Cancelar</Button>
      </ScrollView>
    </View>
  );
}
