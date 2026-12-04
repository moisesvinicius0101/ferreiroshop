// Camada HTTP central. Para integrar com o FastAPI: defina VITE_API_URL e VITE_USE_MOCK=false.
export const API_URL: string = import.meta.env.VITE_API_URL ?? 'http://localhost:8000'
export const USE_MOCK: boolean = import.meta.env.VITE_USE_MOCK !== 'false'
export class ApiError extends Error { constructor(public status: number, message: string) { super(message) } }
export const delay = (ms = 450) => new Promise<void>((r) => setTimeout(r, ms))
export async function request<T>(path: string, init: RequestInit = {}): Promise<T> {
  const token = localStorage.getItem('ferreiro_token')
  const res = await fetch(API_URL + path, { ...init, headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}), ...init.headers } })
  if (!res.ok) throw new ApiError(res.status, (await res.text()) || 'Falha na requisição')
  return (await res.json()) as T
}
// Caminhos provisórios: ajuste quando definir as rotas do backend.
export const ENDPOINTS = { products: '/products', product: (id: string) => `/products/${id}`, login: '/auth/login', register: '/auth/register', orders: '/orders', assistant: '/assistant/chat' }
