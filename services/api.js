import AsyncStorage from '@react-native-async-storage/async-storage'
import { API } from '../constants/config'

export async function request(path, body) {
  const token = await AsyncStorage.getItem('lm_token')
  const url = API + path
  console.log('REQUEST URL:', url) // temporary: remove once login works
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), 15000)
  let res
  try {
    res = await fetch(url, {
      method: body ? 'POST' : 'GET',
      headers: { 'Content-Type': 'application/json', ...(token && { Authorization: `Bearer ${token}` }) },
      body: body && JSON.stringify(body),
      signal: controller.signal,
    })
  } catch (e) {
    console.warn(e)
    throw new Error(`Cannot reach ${url}\n${e.message}`)
  } finally {
    clearTimeout(timer)
  }
  const data = await res.json().catch(() => ({}))
  if (!res.ok) throw Object.assign(new Error(data.message || 'Request failed'), { status: res.status })
  return data
}