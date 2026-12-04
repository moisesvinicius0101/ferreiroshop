import { Link } from 'react-router-dom'
import { Flame, MessageCircle } from 'lucide-react'
import { getProducts } from '../services/products'
import { useAsync } from '../hooks/useAsync'
import { CATEGORIES } from '../utils/meta'
import type { Category } from '../types'
import ProductCard from '../components/products/ProductCard'
import { ErrorBox, Loading } from '../components/ui/States'
import { useChat } from '../components/layout/Layout'
const embers = [8, 18, 29, 41, 55, 66, 78, 90]
export default function Home() {
  const { data, loading, error } = useAsync(() => getProducts(), [])
  const { openChat } = useChat()
  const featured = [...(data ?? [])].sort((a, b) => b.popularity - a.popularity).slice(0, 4)
  const legendary = (data ?? []).filter((p) => p.rarity === 'lendario')
  return (<>
    <section className="relative overflow-hidden border-b border-gold/20" style={{ background: 'radial-gradient(ellipse at 50% 120%, #ff7a1a 0, #7a2a0a 22%, transparent 60%)' }}>
      {embers.map((l, i) => <span key={l} aria-hidden className="absolute bottom-0 h-1.5 w-1.5 animate-rise rounded-full bg-ember" style={{ left: `${l}%`, animationDelay: `${i * 0.5}s` }} />)}
      <div className="relative mx-auto max-w-4xl px-4 py-24 text-center sm:py-32">
        <Flame className="mx-auto mb-4 h-10 w-10 text-ember" />
        <h1 className="text-4xl font-black text-parch sm:text-6xl">Aço batido na brasa para quem enfrenta o escuro</h1>
        <p className="mx-auto mt-5 max-w-xl text-xl text-parch/75">Espadas, armaduras e poções forjadas à mão pelo Mestre Ferreiro. Escolha seu equipamento antes da próxima masmorra.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3"><Link to="/produtos" className="btn-ember">Entrar no arsenal</Link><button onClick={openChat} className="btn-ghost">Pedir conselho ao ferreiro</button></div>
      </div>
    </section>
    <div className="mx-auto max-w-7xl space-y-16 px-4 pt-14">
      <section aria-labelledby="cats"><h2 id="cats" className="mb-5 text-2xl text-gold">Categorias</h2>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
          {(Object.keys(CATEGORIES) as Category[]).map((c) => { const Icon = CATEGORIES[c].icon; return (
            <Link key={c} to={`/produtos?categoria=${c}`} className="panel flex flex-col items-center gap-2 p-4 transition hover:border-ember"><Icon className="text-ember" size={30} strokeWidth={1.5} />{CATEGORIES[c].label}</Link>) })}
        </div></section>
      {loading && <Loading />}{error && <ErrorBox message={error} />}
      {data && <>
        <section aria-labelledby="feat"><h2 id="feat" className="mb-5 text-2xl text-gold">Mais procurados da forja</h2>
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">{featured.map((p) => <ProductCard key={p.id} product={p} />)}</div></section>
        <section aria-labelledby="leg" className="rounded-md border border-gold/40 bg-gradient-to-br from-gold/10 to-plum-800 p-6"><h2 id="leg" className="mb-1 text-2xl text-gold">Equipamentos lendários</h2>
          <p className="mb-5 text-parch/70">Peças únicas, com estoque quase sempre no fim.</p>
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">{legendary.map((p) => <ProductCard key={p.id} product={p} />)}</div></section></>}
      <section className="panel flex flex-col items-center gap-4 p-8 text-center sm:flex-row sm:text-left">
        <MessageCircle className="h-16 w-16 shrink-0 text-ember" strokeWidth={1.25} />
        <div className="flex-1"><h2 className="text-2xl text-gold">Conheça o Mestre Ferreiro</h2>
          <p className="mt-1 text-parch/75">Nosso assistente de IA conhece cada peça do arsenal. Conte seu nível ou orçamento e ele indica o equipamento ideal.</p></div>
        <button onClick={openChat} className="btn-ember">Conversar agora</button></section>
    </div></>)
}
