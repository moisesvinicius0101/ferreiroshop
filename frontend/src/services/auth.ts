import { MOCK_USER } from '../data/mock'
import type { AuthResponse, Credentials, RegisterPayload } from '../types'
import { ENDPOINTS, USE_MOCK, delay, request } from './http'
export async function login(c: Credentials): Promise<AuthResponse> {
  if (!USE_MOCK) return request<AuthResponse>(ENDPOINTS.login, { method: 'POST', body: JSON.stringify(c) })
  await delay(); return { user: { ...MOCK_USER, email: c.email }, token: 'mock-token' }
}
export async function register(p: RegisterPayload): Promise<AuthResponse> {
  if (!USE_MOCK) return request<AuthResponse>(ENDPOINTS.register, { method: 'POST', body: JSON.stringify(p) })
  await delay(); return { user: { ...MOCK_USER, name: p.name, email: p.email }, token: 'mock-token' }
}
