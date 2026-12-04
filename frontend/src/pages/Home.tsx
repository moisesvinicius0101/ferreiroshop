import { Link } from 'react-router-dom'
import { getProducts } from '../services/products'
import { useAsync } from '../hooks/useAsync'
import { CATEGORIES } from '../utils/meta'
import type { Category } from '../types'
import ProductCard from '../components/products/ProductCard'
import Sprite from '../components/ui/Sprite'
import { ErrorBox, Loading } from '../components/ui/States'
import { useChat } from '../components/layout/Layout'
export default function Home() {
  const { data, loading, error } = useAsync(() => getProducts(), [])
  const { openChat } = useChat()
  const featured = [...(data ?? [])].sort((a, b) => b.popularity - a.popularity).slice(0, 4)
  return (<>
    <section className="border-b-4 border-plum-600" style={{ background: 'linear-gradient(#150f21 0 60%, #2a1e45 60% 75%, #5a2a12 75% 90%, #ff7a1a 90%)' }}>
      <div className="mx-auto flex max-w-4xl flex-col items-center px-4 py-16 text-center">
        <Sprite category="espadas" color="#e0b04c" className="h-24 w-24" />
        <h1 className="mt-6 text-xl leading-relaxed text-parch sm:text-3xl">Equipamentos para sua aventura</h1>
        <p className="mt-4 max-w-md text-2xl text-parch/80">Compre espadas, armaduras e poções. Em dúvida? Pergunte ao Mestre Ferreiro.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-4"><Link to="/produtos" className="btn-ember">Ver loja</Link><button onClick={openChat} className="btn-ghost">Falar com o Mestre</button></div>
      </div>
    </section>
    <div className="mx-auto max-w-6xl space-y-14 px-4 pt-12">
      <section aria-labelledby="cats"><h2 id="cats" className="mb-5 text-lg text-gold">Categorias</h2>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-7">
          {(Object.keys(CATEGORIES) as Category[]).map((c) => (
            <Link key={c} to={`/produtos?categoria=${c}`} className="panel flex flex-col items-center gap-2 p-3 hover:border-ember"><Sprite category={c} color="#e0b04c" className="h-10 w-10" />{CATEGORIES[c].label}</Link>))}
        </div></section>
      {loading && <Loading />}{error && <ErrorBox message={error} />}
      {data && <section aria-labelledby="feat"><h2 id="feat" className="mb-5 text-lg text-gold">Mais vendidos</h2>
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">{featured.map((p) => <ProductCard key={p.id} product={p} />)}</div></section>}
      <section className="panel flex flex-col items-center gap-4 p-6 text-center sm:flex-row sm:text-left">
        <div className="flex-1"><h2 className="text-lg text-gold">Mestre Ferreiro</h2>
          <p className="mt-2 text-2xl text-parch/80">Nosso assistente de IA. Diga seu nível ou orçamento e ele sugere o equipamento certo.</p></div>
        <button onClick={openChat} className="btn-ember">Conversar</button></section>
    </div></>)
}
