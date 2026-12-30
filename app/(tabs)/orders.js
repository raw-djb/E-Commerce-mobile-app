import { useEffect, useState } from 'react'
import { Redirect } from 'expo-router'
import { ActivityIndicator, ScrollView, Text, View } from 'react-native'
import { useStore } from '../../context/Store'
import { request } from '../../services/api'
import { Btn } from '../../components/ui'
import { s, money } from '../../constants/theme'

export default function Account() {
  const { user, logout } = useStore()
  const [orders, setOrders] = useState([])
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!user) return
    request('/orders/mine').then(setOrders).catch((e) => (e.status === 401 ? logout() : setError(e.message))).finally(() => setLoading(false))
  }, [user])

  if (!user) return <Redirect href="/login" />
  return (
    <ScrollView style={s.screen} contentContainerStyle={s.pad}>
      <Text style={s.title}>Hello, {user.name}</Text>
      <Text style={s.muted}>{user.email}</Text>
      {!!error && <Text style={s.text}>{error}</Text>}
      {loading && <ActivityIndicator />}
      {!loading && !error && !orders.length && <Text style={s.muted}>No orders yet.</Text>}
      {orders.map((o) => (
        <View key={o._id} style={s.card}>
          <Text style={s.name}>{o.orderNumber} · {o.status} · {money(o.total)}</Text>
          <Text style={s.muted}>{o.items.map((i) => `${i.qty}× ${i.name} (${i.size}, ${i.color})`).join(', ')}</Text>
        </View>
      ))}
      <Btn light icon="log-out-outline" title="Sign out" onPress={logout} />
    </ScrollView>
  )
}
