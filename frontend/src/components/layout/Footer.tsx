import { Link } from 'react-router-dom'
import { Anvil } from 'lucide-react'
export default function Footer() {
  return (
    <footer className="mt-24 border-t border-gold/20 bg-void/80">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 md:grid-cols-3">
        <div><p className="flex items-center gap-2 font-display text-lg font-black text-gold"><Anvil className="text-ember" />FerreiroShop</p>
          <p className="mt-2 max-w-xs text-parch/60">Equipamentos de RPG forjados à mão, com garantia do Mestre Ferreiro.</p></div>
        <nav aria-label="Loja" className="flex flex-col gap-1 text-parch/70"><Link to="/produtos" className="hover:text-gold">Arsenal completo</Link><Link to="/carrinho" className="hover:text-gold">Carrinho</Link><Link to="/perfil" className="hover:text-gold">Meus pedidos</Link></nav>
        <p className="text-sm text-parch/50">Projeto de portfólio. Todos os produtos e preços são fictícios.</p>
      </div>
      <p className="border-t border-plum-700 py-4 text-center text-sm text-parch/40">© 2026 FerreiroShop. Forjado com React e TypeScript.</p>
    </footer>
  )
}
