import { RARITIES } from '../../utils/meta'
import type { Product } from '../../types'
import Sprite from './Sprite'
export default function ItemIcon({ product, size = 'md' }: { product: Product; size?: 'sm' | 'md' | 'lg' }) {
  const color = RARITIES[product.rarity].color
  return (
    <div role="img" aria-label={product.name} className={`${size === 'sm' ? 'h-14 w-14 shrink-0' : 'aspect-square w-full'} grid place-items-center overflow-hidden border-4 bg-void`}
      style={{ borderColor: color, boxShadow: 'inset 0 0 0 4px #000, 4px 4px 0 #000' }}>
      {product.image ? <img src={product.image} alt="" className="h-full w-full object-cover" /> : <Sprite category={product.category} color={color} className={size === 'sm' ? 'h-9 w-9' : 'w-3/5'} />}
    </div>
  )
}
