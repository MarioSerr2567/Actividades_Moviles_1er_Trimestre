import { Link, router, useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import { Alert, FlatList, Pressable, View } from 'react-native';
import { IconButton, Text } from 'react-native-paper';
import TarjetaLugar from '../components/TarjetaLugar';
import type { ListaLugares } from '../model/Lugar';
import { cargarLugares } from '../service/LugarService';
import { GlobalStyles as s } from '../styles/GlobalStyles';

export default function Inicio() {
  const [listaLugares, setListaLugares] = useState<ListaLugares>([]);
  const [cargando, setCargando] = useState(true);

  const inicializarListaLugares = useCallback(async () => {
    setCargando(true);
    try {
      setListaLugares(await cargarLugares());
    } catch (error) {
      Alert.alert('No se pudo cargar la lista', String(error));
    } finally {
      setCargando(false);
    }
  }, []);

  useFocusEffect(useCallback(() => { void inicializarListaLugares(); }, [inicializarListaLugares]));

  return (
    <View style={s.contenedor}>
      <Text variant="titleLarge" style={s.titulo}>Lugares del Mundo</Text>
      <FlatList data={listaLugares} keyExtractor={item => item.id}
        refreshing={cargando} onRefresh={inicializarListaLugares}
        contentContainerStyle={{ paddingBottom: 80 }}
        ListEmptyComponent={cargando ? null : <Text>No hay lugares. Pulsa + para añadir uno.</Text>}
        renderItem={({ item }) => (
          <Link href={{ pathname: '/DetalleLugar/[id]', params: { id: item.id } }} asChild>
            <Pressable style={{ marginBottom: 12 }}>
              <TarjetaLugar lugar={item} />
            </Pressable>
          </Link>
        )} />
      <IconButton icon="plus" accessibilityLabel="Nuevo lugar" iconColor="white"
        containerColor="#2196F3" size={32} style={{ position: 'absolute', right: 20, bottom: 20 }}
        onPress={() => router.push('/EditorLugar')} />
    </View>
  );
}
