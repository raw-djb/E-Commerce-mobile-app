import { FlatList } from 'react-native'
import { useStore } from '../../context/Store'
import { Card, Empty } from '../../components/ui'
import { s } from '../../constants/theme'

export default function Wishlist() {
  const { products, wish } = useStore()
  return (
    <FlatList style={s.screen} contentContainerStyle={{ padding: 12, rowGap: 8 }} numColumns={2} columnWrapperStyle={{ justifyContent: 'space-between' }}
      data={products.filter((p) => wish.includes(p.id))} keyExtractor={(p) => p.id}
      ListEmptyComponent={<Empty icon="heart-outline" text="Your wishlist is empty" />}
      renderItem={({ item }) => <Card item={item} />} />
  )
}
