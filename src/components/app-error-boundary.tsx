import { Component, type ReactNode } from 'react'
import { Button } from '@/components/ui/button'

export class AppErrorBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() { return { failed: true } }
  render() {
    if (!this.state.failed) return this.props.children
    return <main className="flex min-h-screen items-center justify-center bg-background p-6 text-foreground"><section role="alert" className="max-w-md rounded-2xl border bg-card p-8 shadow-soft"><h1 className="text-2xl font-semibold">Não foi possível abrir esta tela</h1><p className="my-4 text-sm text-muted-foreground">Recarregue a aplicação. Nenhuma operação comercial é executada automaticamente ao abrir as páginas.</p><Button onClick={() => window.location.reload()}>Recarregar aplicação</Button></section></main>
  }
}
