import { Link, Stack } from 'expo-router';
import { StyleSheet } from 'react-native';

import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';

export default function NotFoundScreen() {
  return (
    <>
      <Stack.Screen options={{ title: 'Hola!' }} />
      <ThemedView style={styles.container}>
        <ThemedText type="title">Esta una Aplicacion de Calculadora.</ThemedText>
        <Link href="/Calculadora" style={styles.link}>
          <ThemedText type="link">Presiona aqui para ir a la caculadora!</ThemedText>

  
        </Link>
      </ThemedView>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#D3D3D3',
    padding: 20,
  },
  link: {
    marginTop: 15,
    paddingVertical: 15,
  },
});