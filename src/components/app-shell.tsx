import { useState, type ReactNode } from 'react'
import { Link } from '@tanstack/react-router'
import { Bell, ChevronDown, LogOut, Search, ShieldCheck, Sparkles } from 'lucide-react'
import { groups, modules } from '@/features/modules/catalog'
import { useAuth } from '@/features/auth/auth-provider'
import { Button } from '@/components/ui/button'
import { Modal } from '@/components/ui/modal'

export function AppShell({ children }: { children: ReactNode }) {
  const { session, signOut } = useAuth()
  const [query, setQuery] = useState('')
  const [notifications, setNotifications] = useState(false)
  const [logout, setLogout] = useState(false)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const normalize = (value: string) => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
  const results = query.trim() ? modules.filter(item => normalize(`${item.name} ${item.description}`).includes(normalize(query.trim()))) : []
  return <div className="min-h-screen bg-background text-foreground">
    <a href="#main-content" onClick={event => { event.preventDefault(); document.getElementById('main-content')?.focus() }} className="sr-only fixed left-4 top-4 z-50 rounded-xl bg-mint p-3 text-primary focus:not-sr-only">Pular para o conteúdo</a>
    <header className="bg-primary text-white">
      <div className="mx-auto flex max-w-[1600px] flex-wrap items-center justify-between gap-5 px-5 py-6 sm:px-8">
        <Link to="/" className="flex items-center gap-3 rounded-lg"><span className="flex h-10 w-10 items-center justify-center rounded-xl bg-mint text-primary"><Sparkles size={22} /></span><span className="text-xl font-bold tracking-tight">AUTOSELL <span className="text-mint">AI</span></span></Link>
        <div className="relative order-3 w-full md:order-none md:max-w-sm">
          <label className="sr-only" htmlFor="module-search">Pesquisar módulos</label><Search aria-hidden="true" size={18} className="pointer-events-none absolute left-3 top-3 text-white/60" /><input id="module-search" type="search" autoComplete="off" placeholder="Pesquisar módulos…" value={query} onChange={e => setQuery(e.target.value)} onKeyDown={e => { if (e.key === 'Escape') setQuery('') }} className="w-full border-white/15 bg-white/10 pl-10 text-white placeholder:text-white/50" />
          {query.trim() && <div className="absolute z-30 mt-2 max-h-72 w-full overflow-auto rounded-xl border bg-card p-2 text-foreground shadow-soft"><p className="px-3 py-2 text-xs text-muted-foreground">Pesquisa de navegação · não consulta dados comerciais</p>{results.length ? results.map(item => <Link key={item.slug} to="/$module" params={{ module: item.slug }} onClick={() => setQuery('')} className="block rounded-lg px-3 py-3 text-sm hover:bg-muted">{item.name}</Link>) : <p role="status" className="p-3 text-sm text-muted-foreground">Nenhum módulo encontrado.</p>}</div>}
        </div>
        <div className="flex items-center gap-3"><button aria-label="Abrir central de notificações" onClick={() => setNotifications(true)} className="rounded-xl border border-white/15 p-3 hover:bg-white/10"><Bell size={18} /></button><details className="relative"><summary className="flex cursor-pointer items-center gap-2 rounded-xl p-2 hover:bg-white/10"><span className="flex h-9 w-9 items-center justify-center rounded-full bg-mint text-sm font-bold text-primary">AD</span><span className="hidden text-sm sm:block">Administrador</span><ChevronDown size={14} /></summary><div className="absolute right-0 z-30 mt-3 w-72 rounded-xl border bg-card p-4 text-foreground shadow-soft"><p className="break-all text-sm font-medium">{session?.user.email}</p><p className="mt-1 text-xs text-muted-foreground">Conta autenticada pelo Supabase</p><button onClick={() => { setError(''); setLogout(true) }} className="mt-4 flex w-full items-center gap-2 rounded-lg bg-muted p-3 text-sm hover:bg-mint"><LogOut size={16} /> Encerrar sessão</button></div></details></div>
      </div>
      <nav aria-label="Navegação principal" className="border-t border-white/10"><div className="mx-auto flex max-w-[1600px] flex-wrap items-center gap-1 px-4 py-2 sm:px-7"><Link to="/" activeOptions={{ exact: true }} activeProps={{ className: 'bg-white/10 text-mint' }} className="rounded-xl px-4 py-3 text-sm font-medium hover:bg-white/10">Visão Geral</Link>{groups.map(group => <details key={group} className="relative"><summary className="flex cursor-pointer items-center gap-2 rounded-xl px-4 py-3 text-sm text-white/80 hover:bg-white/10">{group}<ChevronDown size={14} /></summary><div className="absolute left-0 z-20 mt-2 w-56 max-w-[80vw] rounded-xl border bg-card p-2 text-foreground shadow-soft">{modules.filter(item => item.group === group).map(item => <Link key={item.slug} to="/$module" params={{ module: item.slug }} activeProps={{ className: 'bg-mint/50 font-semibold' }} onClick={event => { event.currentTarget.closest('details')?.removeAttribute('open') }} className="block rounded-lg px-3 py-3 text-sm hover:bg-muted">{item.name}</Link>)}</div></details>)}<span className="ml-auto hidden items-center gap-2 px-4 text-xs text-mint xl:flex"><ShieldCheck size={15} /> Ambiente privado</span></div></nav>
    </header>
    <main id="main-content" tabIndex={-1} className="mx-auto max-w-[1600px] space-y-7 px-5 py-8 focus:outline-none sm:px-8">{children}</main>
    <footer className="mx-auto flex max-w-[1600px] flex-wrap justify-between gap-3 px-5 pb-8 text-xs text-muted-foreground sm:px-8"><span>AUTOSELL AI · Fundação administrativa</span><span>Conexões e métricas comerciais ainda não habilitadas</span></footer>
    <Modal open={notifications} onClose={() => setNotifications(false)} title="Central de notificações"><div className="rounded-xl border border-dashed bg-background p-6 text-center"><Bell aria-hidden="true" className="mx-auto mb-3 text-accent" /><p className="font-medium">Histórico ainda não habilitado</p><p className="mt-2 text-sm leading-6 text-muted-foreground">Os alertas dependerão dos registros persistentes de notificações. Esta tela não representa uma consulta ao banco e não indica ausência de falhas.</p></div></Modal>
    <Modal open={logout} onClose={() => { if (!busy) setLogout(false) }} title="Encerrar sessão?"><p className="text-sm leading-6 text-muted-foreground">Será necessário autenticar novamente para acessar as áreas internas.</p>{error && <p role="alert" className="mt-4 text-sm text-red-700">{error}</p>}<div className="mt-6 flex justify-end gap-3"><Button variant="outline" disabled={busy} onClick={() => setLogout(false)}>Cancelar</Button><Button disabled={busy} onClick={async () => { setBusy(true); const ok = await signOut(); if (!ok) setError('Não foi possível sair. Tente novamente.'); setBusy(false) }}>{busy ? 'Saindo…' : 'Sair'}</Button></div></Modal>
  </div>
}
