import { Stack } from 'expo-router'
import { StoreProvider } from '../context/Store'
import { C, serif } from '../constants/theme'

export default function Layout() {
  return (
    <StoreProvider>
      <Stack screenOptions={{ headerStyle: { backgroundColor: C.cream }, headerTintColor: C.cocoa, headerTitleStyle: { fontFamily: serif } }}>
        <Stack.Screen name="(tabs)" options={{ headerShown: false, title: 'Home' }} />
        <Stack.Screen name="product/[id]" options={{ title: '' }} />
        <Stack.Screen name="checkout" options={{ title: 'Checkout' }} />
        <Stack.Screen name="login" options={{ title: 'Sign in', headerBackVisible: false }} />
      </Stack>
    </StoreProvider>
  )
}
