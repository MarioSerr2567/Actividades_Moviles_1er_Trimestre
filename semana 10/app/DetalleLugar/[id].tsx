import { router, useFocusEffect, useLocalSearchParams } from 'expo-router';
import { useCallback, useState } from 'react';
import { Alert, ScrollView, View } from 'react-native';
import { ActivityIndicator, Button, IconButton, Text } from 'react-native-paper';
import Foto from '../../components/Foto';
import type { LugarCompleto } from '../../model/Lugar';
import { borrarLugar, cargarLugarCompleto } from '../../service/LugarService';
import { GlobalStyles as s } from '../../styles/GlobalStyles';

export default function DetalleLugar() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [lugar, setLugar] = useState<LugarCompleto>();

  useFocusEffect(useCallback(() => {
    let activa = true;
    async function inicializarLugarCompleto() {
      console.log('ID del lugar', id);
      try {
        const datos = await cargarLugarCompleto(id);
        if (activa) setLugar(datos);
      } catch (error) {
        if (activa) Alert.alert('No se pudo abrir el lugar', String(error));
      }
    }
    void inicializarLugarCompleto();
    return () => { activa = false; };
  }, [id]));

  function botonBorrarPulsado() {
    Alert.alert('Se va a borrar el lugar. ¿Desea continuar?', 'El lugar eliminado no podrá ser recuperado.', [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Aceptar', style: 'destructive', onPress: async () => {
        try {
          await borrarLugar(id);
          router.back();
        } catch (error) {
          Alert.alert('No se pudo borrar', String(error));
        }
      } }
    ]);
  }

  function botonEditarPulsado() {
    router.push({ pathname: '/EditorLugar', params: { lugar: JSON.stringify(lugar) } });
  }

  return (
    <ScrollView style={s.contenedor} contentContainerStyle={{ paddingBottom: 35 }}>
      {lugar ? (
        <>
          <Text variant="titleLarge" style={s.titulo}>{lugar.nombre}</Text>
          <Foto url={lugar.foto} nombre={lugar.nombre} />
          <Text variant="bodyMedium" style={{ marginBottom: 24 }}>{lugar.descripcion}</Text>
        </>
      ) : <ActivityIndicator style={s.titulo} />}
      <Button mode="contained" onPress={() => router.back()}>Salir</Button>
      {lugar && (
        <View style={s.acciones}>
          <IconButton icon="delete" accessibilityLabel="Borrar" size={32} iconColor="white"
            containerColor="#ef4444" onPress={botonBorrarPulsado} />
          <IconButton icon="pencil" accessibilityLabel="Editar" size={32} iconColor="white"
            containerColor="#10b981" onPress={botonEditarPulsado} />
        </View>
      )}
    </ScrollView>
  );
}
