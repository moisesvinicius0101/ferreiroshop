import { AlertTriangle, Flame, PackageOpen } from 'lucide-react'
import type { ReactNode } from 'react'
export const Loading = ({ label = 'Acendendo a forja…' }: { label?: string }) => (
  <div role="status" className="flex flex-col items-center gap-3 py-20 text-gold"><Flame className="h-10 w-10 animate-pulse text-ember" /><p>{label}</p></div>)
export const ErrorBox = ({ message }: { message: string }) => (
  <div role="alert" className="panel mx-auto my-10 flex max-w-md items-center gap-3 p-5 text-red-300"><AlertTriangle className="shrink-0" /><p>{message} Tente recarregar a página.</p></div>)
export const Empty = ({ title, children }: { title: string; children?: ReactNode }) => (
  <div className="flex flex-col items-center gap-3 py-16 text-center"><PackageOpen className="h-12 w-12 text-gold/60" /><h2 className="text-2xl">{title}</h2>{children}</div>)
