import { Link } from 'react-router-dom'
import { getOrders } from '../services/orders'
import { useAsync } from '../hooks/useAsync'
import { useAuth } from '../contexts/AuthContext'
import { formatPrice } from '../utils/meta'
import type { OrderStatus } from '../types'
import { Empty, ErrorBox, Loading } from '../components/ui/States'
const STATUS: Record<OrderStatus, string> = { pendente: 'text-parch/60', forjando: 'text-ember', enviado: 'text-sky-300', entregue: 'text-green-400' }
export default function Profile() {
  const { user, signOut } = useAuth(); const { data, loading, error } = useAsync(() => getOrders(), [])
  if (!user) return <Empty title="Você precisa entrar na guilda"><Link to="/entrar" className="btn-ember mt-2">Entrar</Link></Empty>
  return (
    <div className="mx-auto max-w-4xl space-y-8 px-4 py-10">
      <section className="panel flex flex-wrap items-center gap-4 p-5"><div className="flex-1"><h1 className="text-3xl text-gold">{user.name}</h1><p className="text-parch/70">{user.email} • Nível {user.level}</p></div>
        <button onClick={signOut} className="btn-ghost">Sair</button></section>
      <section aria-labelledby="ped"><h2 id="ped" className="mb-4 text-2xl text-gold">Histórico de pedidos</h2>
        {loading && <Loading />}{error && <ErrorBox message={error} />}
        <div className="space-y-3">{data?.map((o) => (
          <details key={o.id} className="panel p-4"><summary className="flex cursor-pointer flex-wrap items-center gap-x-4 font-display"><span>{o.id}</span><span className="text-sm text-parch/60">{new Date(o.date).toLocaleDateString('pt-BR')}</span>
            <span className={`text-sm ${STATUS[o.status]}`}>{o.status}</span><span className="ml-auto text-gold">{formatPrice(o.total)}</span></summary>
            <ul className="mt-3 space-y-1 border-t border-plum-600 pt-3 text-parch/80">{o.items.map((i) => <li key={i.productId} className="flex justify-between"><span>{i.quantity}× {i.name}</span><span>{formatPrice(i.quantity * i.unitPrice)}</span></li>)}</ul></details>))}</div></section>
    </div>)
}
