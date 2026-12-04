import { createContext, useContext, useMemo, useState, type ReactNode } from 'react'
import type { CartItem, Product } from '../types'
interface CartCtx { items: CartItem[]; count: number; subtotal: number; add: (p: Product, qty?: number) => void; setQty: (id: string, qty: number) => void; remove: (id: string) => void; clear: () => void; pulse: number }
const Ctx = createContext<CartCtx | null>(null)
export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([])
  const [pulse, setPulse] = useState(0)
  const value = useMemo<CartCtx>(() => ({
    items, pulse,
    count: items.reduce((s, i) => s + i.quantity, 0),
    subtotal: items.reduce((s, i) => s + i.quantity * i.product.price, 0),
    add: (product, qty = 1) => { setPulse((n) => n + 1); setItems((cur) => cur.some((i) => i.product.id === product.id)
      ? cur.map((i) => i.product.id === product.id ? { ...i, quantity: Math.min(product.stock, i.quantity + qty) } : i) : [...cur, { product, quantity: Math.min(product.stock, qty) }]) },
    setQty: (id, qty) => setItems((cur) => cur.map((i) => i.product.id === id ? { ...i, quantity: Math.max(1, Math.min(i.product.stock, qty)) } : i)),
    remove: (id) => setItems((cur) => cur.filter((i) => i.product.id !== id)),
    clear: () => setItems([]),
  }), [items, pulse])
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}
export function useCart() { const c = useContext(Ctx); if (!c) throw new Error('useCart fora do CartProvider'); return c }
