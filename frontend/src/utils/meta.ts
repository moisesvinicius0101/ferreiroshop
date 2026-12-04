import { Sword, Axe, Crosshair, Shield, ShieldHalf, HardHat, FlaskRound, type LucideIcon } from 'lucide-react'
import type { Category, Rarity } from '../types'
export const CATEGORIES: Record<Category, { label: string; icon: LucideIcon }> = {
  espadas: { label: 'Espadas', icon: Sword }, machados: { label: 'Machados', icon: Axe }, arcos: { label: 'Arcos', icon: Crosshair },
  armaduras: { label: 'Armaduras', icon: ShieldHalf }, capacetes: { label: 'Capacetes', icon: HardHat }, escudos: { label: 'Escudos', icon: Shield }, pocoes: { label: 'Poções', icon: FlaskRound },
}
export const RARITIES: Record<Rarity, { label: string; color: string }> = {
  comum: { label: 'Comum', color: '#9ca3af' }, incomum: { label: 'Incomum', color: '#4ade80' }, raro: { label: 'Raro', color: '#60a5fa' },
  epico: { label: 'Épico', color: '#b66dff' }, lendario: { label: 'Lendário', color: '#f5b942' },
}
export const formatPrice = (n: number) => `${n.toLocaleString('pt-BR')} moedas`
