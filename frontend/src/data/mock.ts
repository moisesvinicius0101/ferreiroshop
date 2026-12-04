import type { Order, User } from '../types'
export const MOCK_USER: User = { id: 'u1', name: 'Aventureiro Anônimo', email: 'heroi@ferreiroshop.dev', level: 12 }
export const MOCK_ORDERS: Order[] = [
  { id: 'FS-1042', date: '2026-11-20', status: 'forjando', total: 985, items: [{ productId: '2', name: 'Lâmina Sombria', quantity: 1, unitPrice: 950 }, { productId: '6', name: 'Poção de Vida', quantity: 1, unitPrice: 35 }] },
  { id: 'FS-0987', date: '2026-10-02', status: 'entregue', total: 420, items: [{ productId: '3', name: 'Machado do Bárbaro', quantity: 1, unitPrice: 420 }] },
  { id: 'FS-0911', date: '2026-08-14', status: 'enviado', total: 600, items: [{ productId: '8', name: 'Arco Élfico', quantity: 2, unitPrice: 300 }] },
]
