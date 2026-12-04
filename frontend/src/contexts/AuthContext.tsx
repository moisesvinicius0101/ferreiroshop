import { createContext, useContext, useState, type ReactNode } from 'react'
import type { User } from '../types'
interface AuthCtx { user: User | null; signIn: (u: User, token: string) => void; signOut: () => void }
const Ctx = createContext<AuthCtx | null>(null)
export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const signIn = (u: User, token: string) => { localStorage.setItem('ferreiro_token', token); setUser(u) }
  const signOut = () => { localStorage.removeItem('ferreiro_token'); setUser(null) }
  return <Ctx.Provider value={{ user, signIn, signOut }}>{children}</Ctx.Provider>
}
export function useAuth() { const c = useContext(Ctx); if (!c) throw new Error('useAuth fora do AuthProvider'); return c }
