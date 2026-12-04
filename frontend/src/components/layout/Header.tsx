import { useState, type FormEvent } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { Menu, MessageCircle, ShoppingCart, User, X } from 'lucide-react'
import { useCart } from '../../contexts/CartContext'
import Sprite from '../ui/Sprite'
const links = [{ to: '/', label: 'Início' }, { to: '/produtos', label: 'Loja' }, { to: '/perfil', label: 'Pedidos' }]
export default function Header({ onOpenChat }: { onOpenChat: () => void }) {
  const { count, pulse } = useCart(); const nav = useNavigate()
  const [open, setOpen] = useState(false); const [q, setQ] = useState('')
  const submit = (e: FormEvent) => { e.preventDefault(); nav(`/produtos${q.trim() ? `?q=${encodeURIComponent(q.trim())}` : ''}`); setOpen(false) }
  const cls = ({ isActive }: { isActive: boolean }) => `px-2 py-1 hover:text-gold ${isActive ? 'text-gold' : ''}`
  return (
    <header className="sticky top-0 z-30 border-b-4 border-plum-600 bg-void">
      <div className="mx-auto flex max-w-6xl items-center gap-4 px-4 py-3">
        <Link to="/" className="flex items-center gap-2 font-display text-sm text-gold"><Sprite category="espadas" color="#e0b04c" className="h-7 w-7" />FerreiroShop</Link>
        <nav aria-label="Principal" className="ml-4 hidden gap-2 md:flex">{links.map((l) => <NavLink key={l.to} to={l.to} end={l.to === '/'} className={cls}>{l.label}</NavLink>)}</nav>
        <form onSubmit={submit} role="search" className="ml-auto hidden max-w-xs flex-1 md:block">
          <label htmlFor="busca" className="sr-only">Buscar produtos</label>
          <input id="busca" className="input" placeholder="Buscar..." value={q} onChange={(e) => setQ(e.target.value)} />
        </form>
        <div className="ml-auto flex items-center gap-1 md:ml-0">
          <button onClick={onOpenChat} className="p-2 hover:text-ember" aria-label="Falar com o Mestre Ferreiro"><MessageCircle /></button>
          <Link to="/entrar" className="p-2 hover:text-ember" aria-label="Entrar"><User /></Link>
          <Link to="/carrinho" className="relative p-2 hover:text-ember" aria-label={`Carrinho, ${count} itens`}><ShoppingCart />
            {count > 0 && <span key={pulse} className="absolute -right-1 -top-1 grid h-6 min-w-6 animate-pop place-items-center border-2 border-black bg-ember px-1 text-base text-black">{count}</span>}</Link>
          <button className="p-2 md:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Menu">{open ? <X /> : <Menu />}</button>
        </div>
      </div>
      {open && <div className="space-y-3 border-t-4 border-plum-600 p-4 md:hidden">
        <form onSubmit={submit} role="search"><input aria-label="Buscar produtos" className="input" placeholder="Buscar..." value={q} onChange={(e) => setQ(e.target.value)} /></form>
        <nav className="flex flex-col" onClick={() => setOpen(false)}>{links.map((l) => <NavLink key={l.to} to={l.to} end={l.to === '/'} className={cls}>{l.label}</NavLink>)}</nav></div>}
    </header>
  )
}
