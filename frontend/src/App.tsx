import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { AuthProvider } from './contexts/AuthContext'
import { CartProvider } from './contexts/CartContext'
import Layout from './components/layout/Layout'
import Home from './pages/Home'
import Products from './pages/Products'
import ProductDetail from './pages/ProductDetail'
import Cart from './pages/Cart'
import Auth from './pages/Auth'
import Profile from './pages/Profile'
import { Empty } from './components/ui/States'
export default function App() {
  return (<AuthProvider><CartProvider><BrowserRouter><Routes><Route element={<Layout />}>
    <Route index element={<Home />} /><Route path="produtos" element={<Products />} /><Route path="produtos/:id" element={<ProductDetail />} />
    <Route path="carrinho" element={<Cart />} /><Route path="entrar" element={<Auth />} /><Route path="perfil" element={<Profile />} />
    <Route path="*" element={<Empty title="Esta passagem leva a lugar nenhum" />} />
  </Route></Routes></BrowserRouter></CartProvider></AuthProvider>)
}
