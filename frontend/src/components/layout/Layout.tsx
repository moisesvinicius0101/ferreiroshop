import { useState } from 'react'
import { Outlet, useOutletContext } from 'react-router-dom'
import Header from './Header'
import Footer from './Footer'
import ChatWindow from '../ai/ChatWindow'
export const useChat = () => useOutletContext<{ openChat: () => void }>()
export default function Layout() {
  const [chat, setChat] = useState(false)
  return (<>
    <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-ember focus:p-2 focus:text-void">Ir para o conteúdo</a>
    <Header onOpenChat={() => setChat(true)} />
    <main id="main"><Outlet context={{ openChat: () => setChat(true) }} /></main>
    <Footer />{chat && <ChatWindow onClose={() => setChat(false)} />}
  </>)
}
