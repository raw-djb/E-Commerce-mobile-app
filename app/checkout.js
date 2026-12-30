import { useState } from 'react'
import { Text, TextInput } from 'react-native'
import { useStore } from '../context/Store'
import { request } from '../services/api'
import { Btn, Form, Chips } from '../components/ui'
import { s, money } from '../constants/theme'

const FIELDS = { name: 'Full name', email: 'Email', phone: 'Phone', address: 'Street address', city: 'City', postal: 'Postal code' }

export default function Checkout() {
  const { lines, subtotal, user, clearCart, load, checkSession } = useStore()
  const [f, setF] = useState({ name: user?.name || '', email: user?.email || '', phone: '', address: '', city: '', postal: '' })
  const [delivery, setDelivery] = useState('standard')
  const [payment, setPayment] = useState('cod')
  const [code, setCode] = useState('')
  const [message, setMessage] = useState('')
  const [busy, setBusy] = useState(false)

  // Preview only: the server recalculates every price
  const c = code.trim().toUpperCase()
  const discount = c === 'WELCOME10' ? subtotal * 0.1 : c === 'SLEEP20' && subtotal >= 100 ? subtotal * 0.2 : 0
  const fee = delivery === 'express' ? 14 : subtotal - discount >= 80 ? 0 : 6

  const submit = async () => {
    if (Object.values(f).some((v) => !v.trim()) || !/^\S+@\S+\.\S+$/.test(f.email)) return setMessage('Fill in every field with a valid email.')
    setBusy(true)
    if (!(await checkSession())) { setBusy(false); return setMessage('Could not verify your session. Check the connection or sign in again.') }
    try {
      const order = await request('/orders', { code: c, info: { ...f, delivery, payment }, items: lines.map(({ id, size, color, qty }) => ({ id, size, color, qty })) })
      clearCart()
      load()
      setMessage(`Thank you! Order ${order.orderNumber} is confirmed. Total: ${money(order.total)}.`)
    } catch (e) { setMessage(e.message) }
    setBusy(false)
  }
  return (
    <Form>
      {Object.entries(FIELDS).map(([k, label]) => (
        <TextInput key={k} style={s.input} placeholder={label} value={f[k]} onChangeText={(v) => setF({ ...f, [k]: v })} />
      ))}
      <Text style={s.name}>Delivery</Text>
      <Chips options={['standard', 'express']} value={delivery} onChange={setDelivery} />
      <Text style={s.name}>Payment (cod = cash on delivery)</Text>
      <Chips options={['cod', 'bank']} value={payment} onChange={setPayment} />
      <TextInput style={s.input} placeholder="Discount code" autoCapitalize="characters" value={code} onChangeText={setCode} />
      <Text style={s.text}>Subtotal {money(subtotal)} · Discount {money(discount)} · Delivery {money(fee)}</Text>
      {lines.length > 0 && <Text style={s.name}>Total: {money(subtotal - discount + fee)}</Text>}
      {!!message && <Text style={s.text}>{message}</Text>}
      <Btn title="Place order" off={busy || !lines.length} onPress={submit} />
    </Form>
  )
}
