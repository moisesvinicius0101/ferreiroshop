import { PRODUCTS } from '../data/products'
import type { AssistantReply, AssistantRequest } from '../types'
import { ENDPOINTS, USE_MOCK, delay, request } from './http'
const ids = (list: { id: string }[]) => list.map((x) => x.id)
export async function sendMessageToAssistant(req: AssistantRequest): Promise<AssistantReply> {
  if (!USE_MOCK) return request<AssistantReply>(ENDPOINTS.assistant, { method: 'POST', body: JSON.stringify(req) })
  await delay(900)
  const t = req.message.toLowerCase()
  const budget = t.match(/(\d+)\s*moedas/)?.[1]
  const level = t.match(/n[ií]vel\s*(\d+)/)?.[1]
  const swords = PRODUCTS.filter((x) => x.category === 'espadas')
  if (budget) {
    const picks = swords.filter((x) => x.price <= +budget).sort((a, b) => b.price - a.price).slice(0, 2)
    return picks.length ? { text: `Com ${budget} moedas, estas lâminas servem bem. Se gostar de alguma, adicione ao carrinho pela página do item.`, productIds: ids(picks) }
      : { text: `Com ${budget} moedas ainda não há espada à altura. Que tal juntar um pouco mais?`, productIds: [] }
  }
  if (/armadura|defesa/.test(t)) { const top = [...PRODUCTS].sort((a, b) => b.stats.defesa - a.stats.defesa).slice(0, 2); return { text: 'Para defesa, nada supera estas peças:', productIds: ids(top) } }
  if (level) { const picks = PRODUCTS.filter((x) => x.stats.nivel <= +level).sort((a, b) => b.stats.nivel - a.stats.nivel).slice(0, 3); return { text: `No nível ${level}, recomendo estes equipamentos:`, productIds: ids(picks) } }
  if (/compar/.test(t)) return { text: 'Duas das minhas melhores lâminas. A do Dragão bate mais forte, a Sombria é mais veloz:', productIds: ['1', '2'] }
  return { text: 'Sou o Mestre Ferreiro. Posso sugerir equipamentos por orçamento, nível ou defesa. Eu não faço compras nem mexo na sua conta: a decisão é sua.', productIds: [] }
}
