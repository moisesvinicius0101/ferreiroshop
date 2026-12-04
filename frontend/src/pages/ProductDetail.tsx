import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Check, ShoppingBag } from 'lucide-react'
import { getProductById, getProducts } from '../services/products'
import { useAsync } from '../hooks/useAsync'
import { useCart } from '../contexts/CartContext'
import { CATEGORIES, formatPrice } from '../utils/meta'
import ItemIcon from '../components/ui/ItemIcon'
import RarityBadge from '../components/ui/RarityBadge'
import ProductCard from '../components/products/ProductCard'
import { ErrorBox, Loading } from '../components/ui/States'
const STATS = [['ataque', 'Ataque'], ['defesa', 'Defesa'], ['velocidade', 'Velocidade'], ['magia', 'Magia']] as const
export default function ProductDetail() {
  const { id = '' } = useParams()
  const { data: p, loading, error } = useAsync(() => getProductById(id), [id])
  const { data: all } = useAsync(() => getProducts(), [])
  const { add } = useCart(); const [qty, setQty] = useState(1); const [added, setAdded] = useState(false)
  if (loading) return <Loading />
  if (error || !p) return <ErrorBox message={error ?? 'Item não encontrado.'} />
  const related = (all ?? []).filter((x) => x.category === p.category && x.id !== p.id).slice(0, 4)
  const onAdd = () => { add(p, qty); setAdded(true); setTimeout(() => setAdded(false), 1800) }
  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <Link to="/produtos" className="text-gold hover:underline">Voltar à loja</Link>
      <div className="mt-6 grid gap-8 md:grid-cols-2">
        <ItemIcon product={p} size="lg" />
        <div className="space-y-5">
          <div className="flex flex-wrap items-center gap-3"><RarityBadge rarity={p.rarity} /><span className="text-parch/60">{CATEGORIES[p.category].label}</span></div>
          <h1 className="text-2xl text-parch">{p.name}</h1>
          <p className="font-display text-xl font-bold text-gold">{formatPrice(p.price)}</p>
          <p className="text-parch/80">{p.description}</p>
          <dl className="panel space-y-3 p-4">
            {STATS.map(([k, label]) => (<div key={k}><div className="flex justify-between text-sm"><dt>{label}</dt><dd>{p.stats[k]}</dd></div>
              <div className="mt-1 flex gap-1" aria-hidden>{Array.from({ length: 10 }, (_, i) => <span key={i} className={`h-3 flex-1 ${i < Math.round(p.stats[k] / 10) ? "bg-ember" : "bg-void"}`} />)}</div></div>))}
            <div className="flex justify-between border-t border-plum-600 pt-3 text-sm"><dt>Nível recomendado</dt><dd>{p.stats.nivel}</dd></div>
          </dl>
          <p className={p.stock <= 3 ? 'text-ember' : 'text-parch/60'}>{p.stock} em estoque</p>
          <div className="flex items-center gap-3">
            <label htmlFor="qty" className="sr-only">Quantidade</label>
            <input id="qty" type="number" min={1} max={p.stock} value={qty} onChange={(e) => setQty(Math.max(1, Math.min(p.stock, +e.target.value || 1)))} className="input !w-20" />
            <button onClick={onAdd} className="btn-ember flex-1">{added ? <><Check size={16} />Adicionado!</> : <><ShoppingBag size={16} />Adicionar ao carrinho</>}</button>
          </div>
        </div>
      </div>
      {related.length > 0 && <section className="mt-16"><h2 className="mb-5 text-lg text-gold">Produtos parecidos</h2><div className="grid grid-cols-2 gap-4 lg:grid-cols-4">{related.map((r) => <ProductCard key={r.id} product={r} />)}</div></section>}
    </div>)
}
