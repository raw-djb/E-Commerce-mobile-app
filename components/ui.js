
import {
  Image,
  KeyboardAvoidingView,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native'
import { router } from 'expo-router'
import Ionicons from '@expo/vector-icons/Ionicons'
import images from '../data/images'
import { useStore } from '../context/Store'
import { C, s, money } from '../constants/theme'

export const Btn = ({ title, onPress, off, light, icon }) => (
  <TouchableOpacity
    disabled={off}
    onPress={onPress}
    style={{
      flexDirection: 'row',
      gap: 6,
      justifyContent: 'center',
      alignItems: 'center',
      minHeight: 44,
      paddingHorizontal: 16,
      borderRadius: 22,
      backgroundColor: light ? C.sand : C.cocoa,
      opacity: off ? 0.4 : 1,
    }}
  >
    {icon && (
      <Ionicons
        name={icon}
        size={18}
        color={light ? C.cocoa : C.ivory}
      />
    )}
    <Text style={{
      fontSize: 14,
      fontWeight: '600',
      color: light ? C.cocoa : C.ivory,
    }}>
      {title}
    </Text>
  </TouchableOpacity>
)

export const IconBtn = ({
  name,
  onPress,
  label,
  off,
  color = C.cocoa,
  size = 34,
}) => (
  <TouchableOpacity
    disabled={off}
    onPress={onPress}
    accessibilityLabel={label}
    hitSlop={(44 - size) / 2}
    style={{
      width: size,
      height: size,
      borderRadius: size / 2,
      backgroundColor: C.ivory,
      borderWidth: 1,
      borderColor: C.sand,
      alignItems: 'center',
      justifyContent: 'center',
      opacity: off ? 0.35 : 1,
    }}
  >
    <Ionicons
      name={name}
      size={size < 30 ? 14 : 16}
      color={color}
    />
  </TouchableOpacity>
)

export const Photo = ({ product, style, mode = 'cover' }) => {
  const src =
    images[product.name] ||
    (product.imageUrl?.startsWith('http')
      ? { uri: product.imageUrl }
      : null)

  return (
    <View
      style={[
        {
          borderRadius: 10,
          overflow: 'hidden',
          backgroundColor: C.cream,
        },
        style,
      ]}
    >
      {src && (
        <Image
          source={src}
          style={{ width: '100%', height: '100%' }}
          resizeMode={mode}
        />
      )}
    </View>
  )
}

// Compact Lumiere product card
export const Card = ({ item }) => {
  const { wish, toggleWish } = useStore()

  const open = () => router.push(`/product/${item.id}`)
  const liked = wish.includes(item.id)

  return (
    <TouchableOpacity
      testID="card"
      activeOpacity={0.88}
      onPress={open}
      style={[
        s.card,
        {
          width: '48.5%',
          padding: 5,
          gap: 3,
          borderRadius: 10,
        },
      ]}
    >
      {/* Smaller product image */}
      <View
        style={{
          height: 84,
          width: '100%',
          borderRadius: 7,
          overflow: 'hidden',
          backgroundColor: C.cream,
        }}
      >
        <Photo
          product={item}
          mode="contain"
          style={{
            width: '100%',
            height: 84,
          }}
        />

        {/* Wishlist */}
        <View
          style={{
            position: 'absolute',
            top: 3,
            right: 3,
          }}
        >
          <IconBtn
            size={24}
            name={liked ? 'heart' : 'heart-outline'}
            color={C.rose}
            label="Wishlist"
            onPress={() => toggleWish(item.id)}
          />
        </View>
      </View>

      {/* Compact product name */}
      <Text
        style={[
          s.name,
          {
            fontSize: 12,
            lineHeight: 14,
            minHeight: 28,
          },
        ]}
        numberOfLines={2}
      >
        {item.name}
      </Text>

      {/* Price and add-to-cart */}
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          minHeight: 24,
        }}
      >
        <Text
          style={[
            s.text,
            {
              fontSize: 11,
              lineHeight: 15,
              fontWeight: '700',
            },
          ]}
          numberOfLines={1}
        >
          {item.stock < 1 ? 'Sold out' : money(item.price)}
        </Text>

        <IconBtn
          size={24}
          name="bag-add-outline"
          label="Choose options"
          off={item.stock < 1}
          onPress={open}
        />
      </View>
    </TouchableOpacity>
  )
}

export const Chips = ({ options, value, onChange }) => (
  <View style={s.row}>
    {options.map((o) => (
      <TouchableOpacity
        key={o}
        onPress={() => onChange(o)}
        hitSlop={4}
        style={{
          minHeight: 36,
          justifyContent: 'center',
          paddingHorizontal: 14,
          borderRadius: 18,
          backgroundColor: o === value ? C.cocoa : C.sand,
        }}
      >
        <Text
          style={{
            fontSize: 13,
            color: o === value ? C.ivory : C.cocoa,
          }}
        >
          {o}
        </Text>
      </TouchableOpacity>
    ))}
  </View>
)

export const Empty = ({ icon, text }) => (
  <View
    style={{
      alignItems: 'center',
      gap: 10,
      paddingVertical: 48,
    }}
  >
    <Ionicons name={icon} size={44} color={C.rose} />
    <Text style={s.name}>{text}</Text>
  </View>
)

export const Form = ({ children }) => (
  <KeyboardAvoidingView
    style={s.screen}
    behavior="padding"
    keyboardVerticalOffset={80}
  >
    <ScrollView
      contentContainerStyle={s.pad}
      keyboardShouldPersistTaps="handled"
    >
      {children}
    </ScrollView>
  </KeyboardAvoidingView>
)
