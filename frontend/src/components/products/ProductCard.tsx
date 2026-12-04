import { Link } from 'react-router-dom'
import { ShoppingBag } from 'lucide-react'
import type { Product } from '../../types'
import { CATEGORIES, formatPrice } from '../../utils/meta'
import { useCart } from '../../contexts/CartContext'
import ItemIcon from '../ui/ItemIcon'
import RarityBadge from '../ui/RarityBadge'
export default function ProductCard({ product }: { product: Product }) {
  const { add } = useCart()
  return (
    <article className="panel group flex flex-col gap-3 p-3 transition hover:border-gold">
      <Link to={`/produtos/${product.id}`} aria-label={`Ver ${product.name}`}><ItemIcon product={product} /></Link>
      <div className="flex items-start justify-between gap-2"><h3 className="text-[10px] leading-snug">{product.name}</h3><RarityBadge rarity={product.rarity} /></div>
      <p className="text-sm text-parch/60">{CATEGORIES[product.category].label}</p>
      <div className="mt-auto flex items-center justify-between gap-2">
        <span className="font-display font-bold text-gold">{formatPrice(product.price)}</span>
        <button className="btn-ember !px-3 !py-2" onClick={() => add(product)} aria-label={`Adicionar ${product.name} ao carrinho`}><ShoppingBag size={16} /></button>
      </div>
    </article>
  )
}
