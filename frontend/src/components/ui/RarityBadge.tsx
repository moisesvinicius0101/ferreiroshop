import { RARITIES } from '../../utils/meta'
import type { Rarity } from '../../types'
export default function RarityBadge({ rarity }: { rarity: Rarity }) {
  const { label, color } = RARITIES[rarity]
  return <span className="border-2 px-1.5 py-0.5 font-display text-[10px]" style={{ color, borderColor: `${color}88`, background: `${color}18` }}>{label}</span>
}
