import { StyleSheet, Platform } from 'react-native'
export const C = { cream: '#FBF6F0', ivory: '#FFFDF9', blush: '#EBD3CF', rose: '#B0666F', sand: '#E9DCCB', cocoa: '#4E3A34', mocha: '#8A6F64' }
export const serif = Platform.OS === 'ios' ? 'Georgia' : 'serif'
export const money = (n) => `$${n.toFixed(2)}`
export const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: C.cream },
  pad: { padding: 14, gap: 10 },
  card: { backgroundColor: C.ivory, borderRadius: 16, padding: 10, gap: 6, elevation: 1 },
  title: { fontFamily: serif, fontSize: 24, color: C.cocoa },
  name: { fontFamily: serif, fontSize: 16, fontWeight: '600', color: C.cocoa },
  text: { color: C.cocoa, fontSize: 14, lineHeight: 20 },
  muted: { color: C.mocha, fontSize: 12, lineHeight: 17 },
  input: { borderWidth: 1, borderColor: C.sand, borderRadius: 12, paddingHorizontal: 12, minHeight: 46, backgroundColor: C.ivory, color: C.cocoa },
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, alignItems: 'center' },
})
