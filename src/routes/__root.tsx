import { createRootRoute, HeadContent, Link, Outlet, useRouterState } from '@tanstack/react-router'
import { AccessGate } from '@/features/auth/access-gate'
import { AppShell } from '@/components/app-shell'

export const Route = createRootRoute({
  head: () => ({ meta: [{ title: 'AUTOSELL AI — Central privada' }] }),
  component: Root,
  notFoundComponent: () => <section className="rounded-2xl border bg-card p-8 text-center text-foreground"><h1 className="text-2xl font-semibold">Página não encontrada</h1><Link to="/" className="mt-5 inline-block rounded-xl bg-primary px-5 py-3 text-white">Voltar à visão geral</Link></section>,
  errorComponent: () => <section role="alert" className="m-6 rounded-2xl border bg-card p-8 text-center text-foreground"><h1 className="text-xl font-semibold">Não foi possível carregar a página</h1><a href="autosell.html" className="mt-4 inline-block rounded-xl bg-primary px-5 py-3 text-white">Reabrir aplicação</a></section>,
})

function Root() {
  const pathname = useRouterState({ select: state => state.location.pathname })
  return <><HeadContent />{pathname === '/login' ? <Outlet /> : <AccessGate><AppShell><Outlet /></AppShell></AccessGate>}</>
}
