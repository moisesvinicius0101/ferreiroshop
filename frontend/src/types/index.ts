export type Category = 'espadas' | 'machados' | 'arcos' | 'armaduras' | 'capacetes' | 'escudos' | 'pocoes'
export type Rarity = 'comum' | 'incomum' | 'raro' | 'epico' | 'lendario'
export interface Stats { ataque: number; defesa: number; velocidade: number; magia: number; nivel: number }
export interface Product { id: string; name: string; description: string; price: number; category: Category; rarity: Rarity; image: string; stock: number; popularity: number; stats: Stats }
export interface CartItem { product: Product; quantity: number }
export type OrderStatus = 'pendente' | 'forjando' | 'enviado' | 'entregue'
export interface OrderItem { productId: string; name: string; quantity: number; unitPrice: number }
export interface Order { id: string; date: string; status: OrderStatus; items: OrderItem[]; total: number }
export interface User { id: string; name: string; email: string; level: number }
export interface Credentials { email: string; password: string }
export interface RegisterPayload extends Credentials { name: string }
export interface AuthResponse { user: User; token: string }
export interface ChatMessage { id: string; role: 'user' | 'assistant'; text: string; products?: Product[] }
export interface AssistantRequest { message: string; history: ChatMessage[] }
export interface AssistantReply { text: string; productIds: string[] }
export interface ProductQuery { search?: string }
