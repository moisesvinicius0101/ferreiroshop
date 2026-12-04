import { PRODUCTS } from '../data/products'
import type { Product, ProductQuery } from '../types'
import { ENDPOINTS, USE_MOCK, delay, request } from './http'
export async function getProducts(q: ProductQuery = {}): Promise<Product[]> {
  if (!USE_MOCK) return request<Product[]>(`${ENDPOINTS.products}${q.search ? `?search=${encodeURIComponent(q.search)}` : ''}`)
  await delay(); return PRODUCTS
}
export async function getProductById(id: string): Promise<Product> {
  if (!USE_MOCK) return request<Product>(ENDPOINTS.product(id))
  await delay(300); const found = PRODUCTS.find((x) => x.id === id)
  if (!found) throw new Error('Este item não existe na nossa forja.'); return found
}
