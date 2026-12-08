import { Link } from '@tanstack/react-router';
import { useState, type ReactNode } from 'react';
import { modules } from '@/lib/modules';
import { useAuth } from '@/features/auth/auth-provider';
import { Button } from '@/components/ui/button';
import { Notice } from '@/components/ui/card';

export function AppShell({ children }: { children: ReactNode }) {
  const { session, signOut } = useAuth();
  const [search, setSearch] = useState('');
  const [error, setError] = useState('');
  const [leaving, setLeaving] = useState(false);
  const normalized = search.trim().toLocaleLowerCase('pt-BR');
  const results = modules.filter(item => `${item.name} ${item.description}`.toLocaleLowerCase('pt-BR').includes(normalized));
  return <div className="min-h-screen bg-background text-foreground">
    <a href="#main-content" className="sr-only z-50 rounded-lg bg-accent p-3 text-primary focus:not-sr-only focus:fixed focus:left-4 focus:top-4">Ir para o conteúdo</a>
    <header className="bg-primary text-white">
      <div className="mx-auto flex max-w-[1600px] flex-wrap items-center justify-between gap-5 px-5 py-5 sm:px-8">
        <Link to="/" className="flex items-center gap-3 rounded-lg"><span className="flex size-10 items-center justify-center rounded-xl bg-accent font-bold text-primary">A</span><span className="text-lg font-bold tracking-tight">AUTOSELL <span className="text-accent">AI</span></span></Link>
        <div className="flex flex-wrap items-center gap-3">
          <span className="rounded-full border border-complementary px-3 py-1 text-xs text-accent">Ambiente privado</span>
          <details className="relative"><summary className="cursor-pointer rounded-lg px-2 py-2 text-sm">Notificações</summary><div className="absolute right-0 z-30 mt-3 w-64 rounded-xl border bg-card p-4 text-sm text-foreground shadow-panel"><h2 className="font-semibold">Central de notificações</h2><p className="mt-2 leading-relaxed text-muted">A leitura dos registros de notificações será habilitada na etapa de persistência. Nenhum histórico foi consultado.</p></div></details>
          <details className="relative"><summary className="cursor-pointer rounded-lg px-2 py-2 text-sm">Administrador</summary><div className="absolute right-0 z-30 mt-3 w-64 space-y-3 rounded-xl border bg-card p-4 text-foreground shadow-panel"><p className="break-all text-sm">{session?.user.email}</p><Button className="w-full" variant="outline" disabled={leaving} onClick={async () => {
            setLeaving(true); setError('');
            try { await signOut(); } catch (cause) { setError(cause instanceof Error ? cause.message : 'Falha ao sair.'); } finally { setLeaving(false); }
          }}>{leaving ? 'Saindo…' : 'Sair da plataforma'}</Button></div></details>
        </div>
      </div>
      <div className="border-t border-complementary"><div className="mx-auto flex max-w-[1600px] flex-wrap items-center justify-between gap-4 px-5 py-3 sm:px-8">
        <nav aria-label="Navegação principal" className="flex flex-wrap items-center gap-2 text-sm">
          <Link to="/" activeOptions={{ exact: true }} activeProps={{ className: 'bg-accent text-primary' }} className="rounded-lg px-3 py-2 font-medium hover:bg-secondary">Visão Geral</Link>
          {['Operação', 'Crescimento', 'Inteligência', 'Gestão'].map(group => <details key={group} className="relative"><summary className="cursor-pointer rounded-lg px-3 py-2 hover:bg-secondary">{group}</summary><div className="absolute left-0 z-20 mt-3 w-60 rounded-xl border bg-card p-2 text-foreground shadow-panel">{modules.filter(item => item.group === group).map(item => <Link key={item.slug} to="/$module" params={{ module: item.slug }} activeProps={{ className: 'bg-background text-complementary' }} className="block rounded-lg px-3 py-2.5 hover:bg-background" onClick={event => { event.currentTarget.closest('details')?.removeAttribute('open'); }}>{item.name}</Link>)}</div></details>)}
        </nav>
        <div className="relative w-full sm:w-72"><label className="sr-only" htmlFor="global-search">Pesquisar áreas da plataforma</label><input id="global-search" className="field border-complementary bg-secondary text-white placeholder:text-slate-300" placeholder="Pesquisar áreas da plataforma…" value={search} onChange={event => setSearch(event.target.value)} onKeyDown={event => { if (event.key === 'Escape') setSearch(''); }} />
          {normalized && <div className="absolute right-0 z-30 mt-2 max-h-80 w-full overflow-y-auto rounded-xl border bg-card p-2 text-foreground shadow-panel"><p className="px-3 py-2 text-xs text-muted">Pesquisa de navegação • {results.length} resultados</p>{results.length ? results.map(item => <Link key={item.slug} to="/$module" params={{ module: item.slug }} onClick={() => setSearch('')} className="block rounded-lg px-3 py-2 text-sm hover:bg-background">{item.name}</Link>) : <p className="p-3 text-sm">Nenhuma área encontrada.</p>}</div>}
        </div>
      </div></div>
    </header>
    <main id="main-content" className="mx-auto max-w-[1600px] space-y-6 px-5 py-7 sm:px-8 sm:py-9">{error && <Notice error>{error}</Notice>}{children}</main>
    <footer className="mx-auto flex max-w-[1600px] flex-wrap justify-between gap-2 px-5 py-6 text-xs text-muted sm:px-8"><span>AUTOSELL AI • Fundação administrativa</span><span>Dados comerciais e conectores ainda não habilitados</span></footer>
  </div>;
}
