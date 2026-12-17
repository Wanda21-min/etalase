import { Stack } from 'expo-router';

export default function Layout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: 'Etalase' }} />
      <Stack.Screen name="produk/[id]" options={{ title: 'Detail Produk' }} />
    </Stack>
  );
}
