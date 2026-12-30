import { useState } from 'react'
import { Alert, ScrollView, Text } from 'react-native'
import { useLocalSearchParams } from 'expo-router'
import { useStore } from '../../context/Store'
import { Btn, Photo, Chips } from '../../components/ui'
import { s, money } from '../../constants/theme'

export default function Product() {
  const { id } = useLocalSearchParams()
  const { products, changeCart, wish, toggleWish } = useStore()
  const [size, setSize] = useState('')
  const [color, setColor] = useState('')
  const p = products.find((x) => x.id === id)
  if (!p) return <Text style={s.pad}>Product not found</Text>
  const add = () => {
    if (!size || !color) return Alert.alert('Please choose a size and colour first.')
    changeCart(p, size, color, 1)
    Alert.alert('Added to your cart.')
  }
  return (
    <ScrollView style={s.screen} contentContainerStyle={s.pad}>
      <Photo product={p} style={{ width: '100%', aspectRatio: 1 }} />
      <Text style={s.title}>{p.name}</Text>
      <Text style={s.name}>{money(p.price)}</Text>
      <Text style={s.muted}>{p.description}</Text>
      <Text style={s.text}>Colour</Text>
      <Chips options={p.colors} value={color} onChange={setColor} />
      <Text style={s.text}>Size</Text>
      <Chips options={p.sizes} value={size} onChange={setSize} />
      <Text style={s.muted}>{p.stock < 1 ? 'Out of stock' : p.stock < 8 ? `Only ${p.stock} left` : 'In stock'}</Text>
      <Btn light icon={wish.includes(p.id) ? 'heart' : 'heart-outline'} title={wish.includes(p.id) ? 'Saved to wishlist' : 'Add to wishlist'} onPress={() => toggleWish(p.id)} />
      <Btn icon="bag-add-outline" title="Add to cart" off={p.stock < 1} onPress={add} />
      {p.care && <Text style={s.muted}>Care: {p.care}</Text>}
      <Text style={s.muted}>Returns: unworn items with tags can be returned within 14 days.</Text>
    </ScrollView>
  )
}
