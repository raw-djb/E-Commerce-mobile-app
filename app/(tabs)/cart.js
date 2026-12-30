import { FlatList, Text, View } from 'react-native'
import { router } from 'expo-router'
import { useStore } from '../../context/Store'
import { Btn, IconBtn, Photo, Empty } from '../../components/ui'
import { C, s, money } from '../../constants/theme'

export default function Cart() {
  const { lines, subtotal, changeCart } = useStore()
  return (
    <FlatList style={s.screen} contentContainerStyle={s.pad} data={lines} keyExtractor={(l) => l.key}
      ListEmptyComponent={<Empty icon="bag-outline" text="Your cart is empty" />}
      renderItem={({ item: l }) => (
        <View style={[s.card, { flexDirection: 'row', gap: 10 }]}>
          <Photo product={l.product} style={{ width: 68, height: 84 }} />
          <View style={{ flex: 1, justifyContent: 'space-between' }}>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <View style={{ flex: 1 }}>
                <Text style={[s.name, { fontSize: 14 }]} numberOfLines={1}>{l.product.name}</Text>
                <Text style={s.muted}>{l.size} · {l.color}</Text>
              </View>
              <IconBtn name="trash-outline" color={C.rose} label="Remove" onPress={() => changeCart(l.product, l.size, l.color, -l.qty)} />
            </View>
            <View style={[s.row, { justifyContent: 'space-between' }]}>
              <View style={s.row}>
                <IconBtn name="remove-outline" label="Decrease" onPress={() => changeCart(l.product, l.size, l.color, -1)} />
                <Text style={[s.text, { minWidth: 20, textAlign: 'center' }]}>{l.qty}</Text>
                <IconBtn name="add-outline" label="Increase" off={l.qty >= l.product.stock} onPress={() => changeCart(l.product, l.size, l.color, 1)} />
              </View>
              <Text style={[s.text, { fontWeight: '700' }]}>{money(l.product.price * l.qty)}</Text>
            </View>
          </View>
        </View>
      )}
      ListFooterComponent={lines.length > 0 && (
        <View style={[s.card, { padding: 14 }]}>
          <View style={[s.row, { justifyContent: 'space-between' }]}>
            <Text style={s.name}>Subtotal</Text>
            <Text style={s.title}>{money(subtotal)}</Text>
          </View>
          <Text style={s.muted}>Delivery and discounts are calculated at checkout.</Text>
          <Btn icon="arrow-forward-outline" title="Checkout" onPress={() => router.push('/checkout')} />
        </View>
      )} />
  )
}
