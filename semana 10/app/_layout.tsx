import { Stack } from 'expo-router';
import { PaperProvider } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import { tema } from '../themes/tema';

export default function Layout() {
  return (
    <PaperProvider theme={tema}>
      <SafeAreaView style={{ flex: 1, backgroundColor: tema.colors.background }}>
        <Stack screenOptions={{ headerShown: false }} />
      </SafeAreaView>
    </PaperProvider>
  );
}
