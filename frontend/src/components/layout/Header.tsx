import { useState, type FormEvent } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { Anvil, Menu, MessageCircle, Search, ShoppingCart, User, X } from 'lucide-react'
import { useCart } from '../../contexts/CartContext'
const links = [{ to: '/', label: 'Início' }, { to: '/produtos', label: 'Arsenal' }, { to: '/perfil', label: 'Meus pedidos' }]
export default function Header({ onOpenChat }: { onOpenChat: () => void }) {
  const { count, pulse } = useCart(); const nav = useNavigate()
  const [open, setOpen] = useState(false); const [q, setQ] = useState('')
  const submit = (e: FormEvent) => { e.preventDefault(); nav(`/produtos${q.trim() ? `?q=${encodeURIComponent(q.trim())}` : ''}`); setOpen(false) }
  const cls = ({ isActive }: { isActive: boolean }) => `px-2 py-1 transition hover:text-gold ${isActive ? 'text-gold' : ''}`
  return (
    <header className="sticky top-0 z-30 border-b border-gold/20 bg-void/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-3">
        <Link to="/" className="flex items-center gap-2 font-display text-xl font-black text-gold"><Anvil className="text-ember" />FerreiroShop</Link>
        <nav aria-label="Principal" className="ml-6 hidden gap-2 md:flex">{links.map((l) => <NavLink key={l.to} to={l.to} end={l.to === '/'} className={cls}>{l.label}</NavLink>)}</nav>
        <form onSubmit={submit} role="search" className="relative ml-auto hidden max-w-xs flex-1 md:block">
          <label htmlFor="busca" className="sr-only">Buscar equipamentos</label>
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-parch/40" />
          <input id="busca" className="input !pl-9" placeholder="Buscar espadas, elmos…" value={q} onChange={(e) => setQ(e.target.value)} />
        </form>
        <div className="ml-auto flex items-center gap-1 md:ml-0">
          <button onClick={onOpenChat} className="rounded p-2 hover:text-ember" aria-label="Falar com o Mestre Ferreiro"><MessageCircle /></button>
          <Link to="/entrar" className="rounded p-2 hover:text-ember" aria-label="Entrar"><User /></Link>
          <Link to="/carrinho" className="relative rounded p-2 hover:text-ember" aria-label={`Carrinho, ${count} itens`}><ShoppingCart />
            {count > 0 && <span key={pulse} className="absolute -right-1 -top-1 grid h-5 min-w-5 animate-pop place-items-center rounded-full bg-ember px-1 text-xs font-bold text-void">{count}</span>}</Link>
          <button className="rounded p-2 md:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Menu">{open ? <X /> : <Menu />}</button>
        </div>
      </div>
      {open && <div className="space-y-3 border-t border-plum-700 p-4 md:hidden">
        <form onSubmit={submit} role="search"><input aria-label="Buscar equipamentos" className="input" placeholder="Buscar…" value={q} onChange={(e) => setQ(e.target.value)} /></form>
        <nav className="flex flex-col" onClick={() => setOpen(false)}>{links.map((l) => <NavLink key={l.to} to={l.to} end={l.to === '/'} className={cls}>{l.label}</NavLink>)}</nav></div>}
    </header>
  )
}
