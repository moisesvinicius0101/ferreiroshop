import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { login, register } from '../services/auth'
import { useAuth } from '../contexts/AuthContext'
export default function Auth() {
  const [mode, setMode] = useState<'login' | 'register'>('login')
  const [f, setF] = useState({ name: '', email: '', password: '' }); const [errs, setErrs] = useState<Record<string, string>>({}); const [busy, setBusy] = useState(false); const [fail, setFail] = useState('')
  const { signIn } = useAuth(); const nav = useNavigate()
  const submit = async (e: FormEvent) => {
    e.preventDefault(); const er: Record<string, string> = {}
    if (mode === 'register' && f.name.trim().length < 2) er.name = 'Informe seu nome de aventureiro.'
    if (!/^\S+@\S+\.\S+$/.test(f.email)) er.email = 'Digite um e-mail válido.'
    if (f.password.length < 6) er.password = 'A senha precisa ter ao menos 6 caracteres.'
    setErrs(er); if (Object.keys(er).length) return
    setBusy(true); setFail('')
    try { const r = mode === 'login' ? await login(f) : await register(f); signIn(r.user, r.token); nav('/perfil') }
    catch (x) { setFail(x instanceof Error ? x.message : 'Não foi possível entrar.') } finally { setBusy(false) }
  }
  const field = (k: 'name' | 'email' | 'password', label: string, type = 'text') => (
    <div><label htmlFor={k} className="mb-1 block text-sm text-gold">{label}</label>
      <input id={k} type={type} className="input" value={f[k]} aria-invalid={!!errs[k]} aria-describedby={errs[k] ? `${k}-e` : undefined} onChange={(e) => setF({ ...f, [k]: e.target.value })} />
      {errs[k] && <p id={`${k}-e`} className="mt-1 text-sm text-red-300">{errs[k]}</p>}</div>)
  return (
    <div className="mx-auto max-w-md px-4 py-14"><form onSubmit={(e) => void submit(e)} noValidate className="panel space-y-4 p-6">
      <h1 className="text-center text-3xl text-gold">{mode === 'login' ? 'Entrar na guilda' : 'Criar conta'}</h1>
      {mode === 'register' && field('name', 'Nome')}{field('email', 'E-mail', 'email')}{field('password', 'Senha', 'password')}
      {fail && <p role="alert" className="text-red-300">{fail}</p>}
      <button className="btn-ember w-full" disabled={busy}>{busy ? 'Abrindo os portões…' : mode === 'login' ? 'Entrar' : 'Criar conta'}</button>
      <button type="button" className="w-full text-sm text-gold hover:underline" onClick={() => { setMode(mode === 'login' ? 'register' : 'login'); setErrs({}) }}>
        {mode === 'login' ? 'Ainda não tem conta? Cadastre-se' : 'Já tem conta? Entre'}</button></form></div>)
}
