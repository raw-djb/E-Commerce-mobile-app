import { createContext, useContext, useEffect, useState } from 'react'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { request } from '../services/api'
import { baseProducts } from '../data/products'

const Ctx = createContext(null)
export const useStore = () => useContext(Ctx)
const meta = Object.fromEntries(baseProducts.map((p) => [p.name, p]))

export function StoreProvider({ children }) {
  const [products, setProducts] = useState([])
  const [cart, setCart] = useState([])
  const [wish, setWish] = useState([])
  const [user, setUser] = useState(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)
  const [ready, setReady] = useState(false)

  const load = async () => {
    setLoading(true)
    try {
      const list = await request('/products')
      setProducts(list.map((p) => ({ colors: ['Beige', 'Black', 'Pink'], sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'], ...meta[p.name], ...p, id: p._id })))
      setError('')
    } catch (e) { setError(e.message) }
    setLoading(false)
  }
  // The JWT expires after 1 hour: a 401 signs the user out
  const checkSession = async () => {
    try { await request('/orders/mine'); return true }
    catch (e) { if (e.status === 401) logout(); return false }
  }
  useEffect(() => {
    load()
    AsyncStorage.getItem('lm_state').then((v) => {
      if (v) { const d = JSON.parse(v); setCart(d.cart); setUser(d.user); setWish(d.wish || []) }
      setReady(true)
      if (v && JSON.parse(v).user) checkSession()
    })
  }, [])
  useEffect(() => { if (ready) AsyncStorage.setItem('lm_state', JSON.stringify({ cart, user, wish })) }, [cart, user, wish, ready])

  const lines = cart.map((l) => ({ ...l, product: products.find((p) => p.id === l.id) })).filter((l) => l.product)
  const subtotal = lines.reduce((n, l) => n + l.product.price * l.qty, 0)

  // change = +1 or -1; a quantity of 0 removes the line
  const changeCart = (p, size, color, change) => setCart((c) => {
    const key = `${p.id}-${size}-${color}`
    const old = c.find((l) => l.key === key)
    const qty = Math.min((old?.qty || 0) + change, p.stock)
    if (qty < 1) return c.filter((l) => l.key !== key)
    return old ? c.map((l) => (l.key === key ? { ...l, qty } : l)) : [...c, { key, id: p.id, size, color, qty }]
  })
  const login = async (email, password) => {
    const d = await request('/auth/login', { email, password })
    await AsyncStorage.setItem('lm_token', d.token)
    setUser(d.user)
  }
  const logout = async () => { await AsyncStorage.removeItem('lm_token'); setUser(null) }

  return <Ctx.Provider value={{ products, lines, subtotal, wish, toggleWish: (id) => setWish((w) => (w.includes(id) ? w.filter((x) => x !== id) : [...w, id])), user, error, loading, load, ready, checkSession, changeCart, clearCart: () => setCart([]), login, logout }}>{children}</Ctx.Provider>
}
