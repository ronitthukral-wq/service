import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { CartProvider } from '../src/context/CartContext';

export default function RootLayout() {
  return (
    <CartProvider>
      <StatusBar style="dark" />
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen
          name="shop/[id]"
          options={{
            headerShown: true,
            headerBackTitle: 'Back',
            headerTitle: '',
            headerShadowVisible: false,
            headerStyle: { backgroundColor: '#FFFFFF' },
            headerTintColor: '#0A0A0A',
          }}
        />
        <Stack.Screen
          name="order/[id]"
          options={{
            headerShown: true,
            headerBackTitle: 'Orders',
            headerTitle: 'Order Detail',
            headerShadowVisible: false,
            headerStyle: { backgroundColor: '#FFFFFF' },
            headerTintColor: '#0A0A0A',
            headerTitleStyle: { fontWeight: '700', fontSize: 17 },
          }}
        />
        <Stack.Screen
          name="checkout"
          options={{
            presentation: 'modal',
            headerShown: true,
            headerTitle: 'Checkout',
            headerShadowVisible: false,
            headerStyle: { backgroundColor: '#FFFFFF' },
            headerTintColor: '#0A0A0A',
            headerTitleStyle: { fontWeight: '700', fontSize: 17 },
          }}
        />
      </Stack>
    </CartProvider>
  );
}
