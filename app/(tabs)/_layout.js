import { Tabs } from 'expo-router'
import Ionicons from '@expo/vector-icons/Ionicons'
import { useStore } from '../../context/Store'
import { C, serif } from '../../constants/theme'

const TABS = [['index', 'Lumière', 'Home', 'home-outline'], ['wishlist', 'Wishlist', 'Wishlist', 'heart-outline'], ['cart', 'Cart', 'Cart', 'bag-outline'], ['orders', 'Profile', 'Profile', 'person-outline']]

export default function TabLayout() {
  const count = useStore().lines.reduce((n, l) => n + l.qty, 0)
  return (
    <Tabs screenOptions={{ headerStyle: { backgroundColor: C.cream }, headerTitleStyle: { fontFamily: serif, color: C.cocoa }, tabBarStyle: { backgroundColor: C.ivory, borderTopColor: C.sand }, tabBarActiveTintColor: C.rose, tabBarInactiveTintColor: C.mocha, tabBarLabelStyle: { fontSize: 11, lineHeight: 14 } }}>
      {TABS.map(([name, title, label, icon]) => (
        <Tabs.Screen key={name} name={name} options={{ title, tabBarLabel: label, tabBarBadge: name === 'cart' && count ? count : undefined, tabBarIcon: ({ color }) => <Ionicons name={icon} size={22} color={color} /> }} />
      ))}
    </Tabs>
  )
}
