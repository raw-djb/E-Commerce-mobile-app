import { useState } from 'react'
import { ActivityIndicator, FlatList, Text, TextInput, View, ScrollView } from 'react-native'
import Ionicons from '@expo/vector-icons/Ionicons'
import { Redirect } from 'expo-router'
import { useStore } from '../../context/Store'
import { Btn, Card, Chips } from '../../components/ui'
import { C, s } from '../../constants/theme'

export default function Shop() {
  const { products, loading, error, load, user, ready } = useStore()
  const [q, setQ] = useState('')
  const [cat, setCat] = useState('All')
  const [sort, setSort] = useState('Popular')
  if (ready && !user) return <Redirect href="/login" />
  if (!ready || loading) return <ActivityIndicator style={s.screen} color={C.rose} />
  if (error) return <View style={[s.screen, s.pad]}><Text style={s.text}>{error}</Text><Btn title="Try again" onPress={load} /></View>

  const list = products.filter((p) => (cat === 'All' || p.category === cat) && `${p.name} ${p.description} ${p.category}`.toLowerCase().includes(q.toLowerCase()))
  list.sort((a, b) => (sort === 'Price ↑' ? a.price - b.price : sort === 'Price ↓' ? b.price - a.price : (b.popularity || 0) - (a.popularity || 0)))

  const header = (
    <View style={{ gap: 8 }}>
      <Text style={{ backgroundColor: C.blush, color: C.cocoa, textAlign: 'center', padding: 8, fontSize: 12 }}>Free standard delivery over $80 · Use code WELCOME10 for 10% off</Text>
      <Text style={[s.title, { fontSize: 18 }]}>Sleep softer. Wake up lovelier.</Text>
      <View style={[s.input, { flexDirection: 'row', alignItems: 'center', gap: 8 }]}>
        <Ionicons name="search-outline" size={18} color={C.mocha} />
        <TextInput style={{ flex: 1, color: C.cocoa }} placeholder="Search pajamas" value={q} onChangeText={setQ} />
      </View>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        <Chips options={['All', ...new Set(products.map((p) => p.category))]} value={cat} onChange={setCat} />
      </ScrollView>
      <View style={s.row}>
        <Ionicons name="options-outline" size={18} color={C.cocoa} />
        <Chips options={['Popular', 'Price ↑', 'Price ↓']} value={sort} onChange={setSort} />
      </View>
    </View>
  )
  return (
    <FlatList style={s.screen} contentContainerStyle={{ padding: 12, rowGap: 8 }} columnWrapperStyle={{ justifyContent: 'space-between' }} numColumns={2}
      data={list} keyExtractor={(p) => p.id} ListHeaderComponent={header}
      ListEmptyComponent={<Text style={s.muted}>{products.length ? 'No pajamas match these filters' : 'No products available'}</Text>}
      renderItem={({ item }) => <Card item={item} />} />
  )
}
