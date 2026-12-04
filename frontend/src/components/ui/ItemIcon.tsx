import { CATEGORIES, RARITIES } from '../../utils/meta'
import type { Product } from '../../types'
export default function ItemIcon({ product, size = 'md' }: { product: Product; size?: 'sm' | 'md' | 'lg' }) {
  const color = RARITIES[product.rarity].color
  const Icon = CATEGORIES[product.category].icon
  const dim = { sm: 'h-14 w-14', md: 'aspect-square w-full', lg: 'aspect-square w-full' }[size]
  const glow = product.rarity === 'lendario' || product.rarity === 'epico' ? `0 0 28px ${color}55` : 'none'
  return (
    <div role="img" aria-label={product.name} className={`${dim} relative grid place-items-center overflow-hidden rounded border-2`}
      style={{ borderColor: color, boxShadow: `inset 0 0 30px ${color}33, ${glow}`, background: `radial-gradient(circle at 50% 40%, ${color}40, #0b0812 70%)` }}>
      {product.image ? <img src={product.image} alt="" className="h-full w-full object-cover" /> : <Icon style={{ color }} className={size === 'sm' ? 'h-7 w-7' : 'h-1/2 w-1/2'} strokeWidth={1.25} />}
    </div>
  )
}
