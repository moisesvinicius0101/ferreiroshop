import { MOCK_ORDERS } from '../data/mock'
import type { Order } from '../types'
import { ENDPOINTS, USE_MOCK, delay, request } from './http'
export async function getOrders(): Promise<Order[]> {
  if (!USE_MOCK) return request<Order[]>(ENDPOINTS.orders)
  await delay(); return MOCK_ORDERS
}
