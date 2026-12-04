import { RARITIES } from '../../utils/meta'
import type { Rarity } from '../../types'
export default function RarityBadge({ rarity }: { rarity: Rarity }) {
  const { label, color } = RARITIES[rarity]
  return <span className="rounded-sm border px-2 py-0.5 font-display text-xs font-bold" style={{ color, borderColor: `${color}88`, background: `${color}18` }}>{label}</span>
}
