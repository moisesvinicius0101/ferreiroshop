import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Minus, Plus, Trash2 } from 'lucide-react'
import { useCart } from '../contexts/CartContext'
import { formatPrice } from '../utils/meta'
import ItemIcon from '../components/ui/ItemIcon'
import { Empty } from '../components/ui/States'
export default function Cart() {
  const { items, subtotal, setQty, remove, clear } = useCart(); const [done, setDone] = useState(false)
  if (done) return <Empty title="Pedido enviado à forja!"><p className="text-parch/60">Isto é uma simulação: nenhum pagamento foi processado.</p><Link to="/produtos" className="btn-ember mt-2">Voltar ao arsenal</Link></Empty>
  if (!items.length) return <Empty title="Sua bolsa está vazia"><Link to="/produtos" className="btn-ember mt-2">Escolher equipamentos</Link></Empty>
  return (
    <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 lg:grid-cols-[1fr_20rem]">
      <section aria-label="Itens do carrinho"><h1 className="mb-5 text-3xl text-gold">Carrinho</h1>
        <ul className="space-y-3">{items.map(({ product: p, quantity }) => (
          <li key={p.id} className="panel flex items-center gap-4 p-3"><ItemIcon product={p} size="sm" />
            <div className="flex-1"><Link to={`/produtos/${p.id}`} className="font-display hover:text-gold">{p.name}</Link><p className="text-sm text-gold">{formatPrice(p.price)}</p></div>
            <div className="flex items-center gap-2"><button className="rounded border border-plum-600 p-1 hover:border-ember" onClick={() => setQty(p.id, quantity - 1)} aria-label="Diminuir"><Minus size={14} /></button>
              <span aria-live="polite" className="w-6 text-center">{quantity}</span>
              <button className="rounded border border-plum-600 p-1 hover:border-ember" onClick={() => setQty(p.id, quantity + 1)} aria-label="Aumentar"><Plus size={14} /></button></div>
            <button onClick={() => remove(p.id)} className="p-2 text-red-300 hover:text-red-200" aria-label={`Remover ${p.name}`}><Trash2 size={18} /></button></li>))}</ul></section>
      <aside className="panel h-fit space-y-3 p-5"><h2 className="text-xl text-gold">Resumo</h2>
        <p className="flex justify-between"><span>Subtotal</span><span>{formatPrice(subtotal)}</span></p>
        <p className="flex justify-between text-sm text-parch/60"><span>Frete da guilda</span><span>Grátis</span></p>
        <p className="flex justify-between border-t border-plum-600 pt-3 font-display text-xl text-gold"><span>Total</span><span>{formatPrice(subtotal)}</span></p>
        <button className="btn-ember w-full" onClick={() => { clear(); setDone(true) }}>Finalizar compra</button></aside>
    </div>)
}
