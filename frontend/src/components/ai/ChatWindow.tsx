import { useEffect, useRef, useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { Flame, Send, X } from 'lucide-react'
import { sendMessageToAssistant } from '../../services/assistant'
import { getProducts } from '../../services/products'
import type { ChatMessage } from '../../types'
import { formatPrice } from '../../utils/meta'
import ItemIcon from '../ui/ItemIcon'
const SUGGESTIONS = ['Qual espada posso comprar com 500 moedas?', 'Qual armadura possui mais defesa?', 'Estou no nível 10, o que você recomenda?', 'Compare essas duas espadas']
const greeting: ChatMessage = { id: 'hi', role: 'assistant', text: 'Entre, aventureiro. Sou o Mestre Ferreiro. Diga o que procura e eu indico o aço certo.' }
export default function ChatWindow({ onClose }: { onClose: () => void }) {
  const [messages, setMessages] = useState<ChatMessage[]>([greeting])
  const [input, setInput] = useState(''); const [loading, setLoading] = useState(false); const end = useRef<HTMLDivElement>(null)
  useEffect(() => { end.current?.scrollIntoView({ behavior: 'smooth' }) }, [messages, loading])
  const send = async (text: string) => {
    const message = text.trim(); if (!message || loading) return
    const history = [...messages, { id: crypto.randomUUID(), role: 'user' as const, text: message }]
    setMessages(history); setInput(''); setLoading(true)
    try {
      const reply = await sendMessageToAssistant({ message, history })
      const all = reply.productIds.length ? await getProducts() : []
      setMessages([...history, { id: crypto.randomUUID(), role: 'assistant', text: reply.text, products: all.filter((p) => reply.productIds.includes(p.id)) }])
    } catch { setMessages([...history, { id: crypto.randomUUID(), role: 'assistant', text: 'A forja está sem fôlego agora. Tente de novo em instantes.' }]) }
    finally { setLoading(false) }
  }
  const submit = (e: FormEvent) => { e.preventDefault(); void send(input) }
  return (
    <section aria-label="Chat com o Mestre Ferreiro" className="panel fixed inset-x-3 bottom-3 z-40 flex h-[32rem] max-h-[80vh] flex-col border-gold/40 sm:left-auto sm:w-96">
      <header className="flex items-center gap-2 border-b border-plum-600 p-3"><Flame className="text-ember" /><h2 className="text-base text-gold">Mestre Ferreiro</h2>
        <button onClick={onClose} className="ml-auto rounded p-1 hover:text-ember" aria-label="Fechar chat"><X size={18} /></button></header>
      <div className="flex-1 space-y-3 overflow-y-auto p-3" aria-live="polite">
        {messages.map((m) => (
          <div key={m.id} className={m.role === 'user' ? 'text-right' : ''}>
            <p className={`inline-block max-w-[85%] rounded px-3 py-2 text-left text-base ${m.role === 'user' ? 'bg-ember/90 text-void' : 'bg-plum-700'}`}>{m.text}</p>
            {m.products?.map((p) => (
              <Link key={p.id} to={`/produtos/${p.id}`} onClick={onClose} className="mt-2 flex items-center gap-3 rounded border border-plum-600 bg-void/50 p-2 text-left hover:border-gold">
                <ItemIcon product={p} size="sm" /><span><span className="block font-display text-sm">{p.name}</span><span className="text-sm text-gold">{formatPrice(p.price)}</span></span></Link>))}
          </div>))}
        {loading && <p role="status" className="inline-block rounded bg-plum-700 px-3 py-2 text-parch/70">O ferreiro está pensando…</p>}
        {messages.length === 1 && <div className="flex flex-wrap gap-2">{SUGGESTIONS.map((s) => <button key={s} onClick={() => void send(s)} className="rounded-full border border-gold/40 px-3 py-1 text-left text-sm text-gold hover:bg-gold/10">{s}</button>)}</div>}
        <div ref={end} />
      </div>
      <form onSubmit={submit} className="flex gap-2 border-t border-plum-600 p-3">
        <label htmlFor="chat-in" className="sr-only">Mensagem</label>
        <input id="chat-in" className="input" placeholder="Pergunte ao ferreiro…" value={input} onChange={(e) => setInput(e.target.value)} />
        <button className="btn-ember !px-3" disabled={loading || !input.trim()} aria-label="Enviar"><Send size={18} /></button>
      </form>
    </section>
  )
}
