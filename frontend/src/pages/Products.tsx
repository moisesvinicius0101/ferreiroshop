import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { getProducts } from '../services/products'
import { useAsync } from '../hooks/useAsync'
import { CATEGORIES, RARITIES, formatPrice } from '../utils/meta'
import type { Category, Rarity } from '../types'
import ProductCard from '../components/products/ProductCard'
import { Empty, ErrorBox, Loading } from '../components/ui/States'
type Sort = 'popular' | 'asc' | 'desc'
export default function Products() {
  const [params, setParams] = useSearchParams()
  const { data, loading, error } = useAsync(() => getProducts(), [])
  const [rarity, setRarity] = useState<Rarity | ''>(''); const [max, setMax] = useState(2000); const [sort, setSort] = useState<Sort>('popular')
  const q = params.get('q') ?? ''; const cat = (params.get('categoria') ?? '') as Category | ''
  const setParam = (k: string, v: string) => { const n = new URLSearchParams(params); v ? n.set(k, v) : n.delete(k); setParams(n) }
  const list = useMemo(() => (data ?? []).filter((p) => (!cat || p.category === cat) && (!rarity || p.rarity === rarity) && p.price <= max && p.name.toLowerCase().includes(q.toLowerCase()))
    .sort((a, b) => sort === 'asc' ? a.price - b.price : sort === 'desc' ? b.price - a.price : b.popularity - a.popularity), [data, cat, rarity, max, q, sort])
  return (
    <div className="mx-auto max-w-7xl px-4 py-10">
      <h1 className="text-3xl text-gold">Arsenal</h1>
      <div className="mt-6 grid gap-6 lg:grid-cols-[16rem_1fr]">
        <aside aria-label="Filtros" className="panel h-fit space-y-4 p-4">
          <div><label htmlFor="f-q" className="mb-1 block text-sm text-gold">Buscar</label><input id="f-q" className="input" value={q} onChange={(e) => setParam('q', e.target.value)} /></div>
          <div><label htmlFor="f-c" className="mb-1 block text-sm text-gold">Categoria</label>
            <select id="f-c" className="input" value={cat} onChange={(e) => setParam('categoria', e.target.value)}><option value="">Todas</option>{(Object.keys(CATEGORIES) as Category[]).map((c) => <option key={c} value={c}>{CATEGORIES[c].label}</option>)}</select></div>
          <div><label htmlFor="f-r" className="mb-1 block text-sm text-gold">Raridade</label>
            <select id="f-r" className="input" value={rarity} onChange={(e) => setRarity(e.target.value as Rarity | '')}><option value="">Todas</option>{(Object.keys(RARITIES) as Rarity[]).map((r) => <option key={r} value={r}>{RARITIES[r].label}</option>)}</select></div>
          <div><label htmlFor="f-p" className="mb-1 block text-sm text-gold">Preço até {formatPrice(max)}</label><input id="f-p" type="range" min={0} max={2000} step={50} value={max} onChange={(e) => setMax(+e.target.value)} className="w-full accent-orange-500" /></div>
          <div><label htmlFor="f-s" className="mb-1 block text-sm text-gold">Ordenar por</label>
            <select id="f-s" className="input" value={sort} onChange={(e) => setSort(e.target.value as Sort)}><option value="popular">Popularidade</option><option value="asc">Menor preço</option><option value="desc">Maior preço</option></select></div>
        </aside>
        <div>{loading && <Loading />}{error && <ErrorBox message={error} />}
          {data && (list.length ? <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-4">{list.map((p) => <ProductCard key={p.id} product={p} />)}</div>
            : <Empty title="Nenhum item encontrado"><p className="text-parch/60">Ajuste os filtros ou busque por outro nome.</p></Empty>)}</div>
      </div>
    </div>)
}
