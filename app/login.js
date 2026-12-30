import { useState } from 'react'
import { Text, TextInput } from 'react-native'
import { Redirect } from 'expo-router'
import { useStore } from '../context/Store'
import { request } from '../services/api'
import { Btn, Form } from '../components/ui'
import { s } from '../constants/theme'

export default function Login() {
  const { user, login } = useStore()
  const [isNew, setIsNew] = useState(false)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  if (user) return <Redirect href="/" />

  const submit = async () => {
    const mail = email.trim()
    if (!/^\S+@\S+\.\S+$/.test(mail)) return setError('Enter a valid email address.')
    if (!password) return setError('Enter your password.')
    if (isNew && (name.trim().length < 2 || password.length < 8)) return setError('Enter your name and at least 8 password characters.')
    setBusy(true)
    setError('')
    try {
      if (isNew) await request('/auth/register', { name: name.trim(), email: mail, password })
      await login(mail, password)
    } catch (e) {
      setError(e.message)
      setBusy(false)
    }
  }
  return (
    <Form>
      <Text style={s.title}>Lumière</Text>
      <Text style={s.name}>{isNew ? 'Create account' : 'Sign in'}</Text>
      {isNew && <TextInput style={s.input} placeholder="Name" value={name} onChangeText={setName} />}
      <TextInput style={s.input} placeholder="Email" autoCapitalize="none" keyboardType="email-address" value={email} onChangeText={setEmail} />
      <TextInput style={s.input} placeholder="Password" secureTextEntry value={password} onChangeText={setPassword} />
      {!!error && <Text style={s.text}>{error}</Text>}
      <Btn title={busy ? 'Please wait…' : isNew ? 'Create account' : 'Sign in'} off={busy} onPress={submit} />
      <Btn light title={isNew ? 'Already registered? Sign in' : 'New here? Create an account'} onPress={() => setIsNew(!isNew)} />
    </Form>
  )
}
