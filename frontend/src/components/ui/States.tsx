import type { ReactNode } from 'react'
export const Loading = ({ label = 'Carregando...' }: { label?: string }) => (
  <div role="status" className="py-20 text-center font-display text-xs text-gold"><span className="animate-pulse">{label}</span></div>)
export const ErrorBox = ({ message }: { message: string }) => (
  <div role="alert" className="panel mx-auto my-10 max-w-md p-5 text-red-300"><p>{message} Tente recarregar a página.</p></div>)
export const Empty = ({ title, children }: { title: string; children?: ReactNode }) => (
  <div className="flex flex-col items-center gap-4 px-4 py-20 text-center"><h2 className="text-lg text-gold">{title}</h2>{children}</div>)
