import { createRootRoute, Link, Outlet } from '@tanstack/react-router';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export const Route = createRootRoute({
  component: () => <div className="min-h-screen bg-background text-foreground"><Outlet /></div>,
  notFoundComponent: () => <main className="flex min-h-screen items-center justify-center bg-background p-6"><Card className="max-w-md text-center"><h1 className="page-title">Página não encontrada</h1><p className="my-5 text-sm text-muted">Confira o endereço ou retorne ao início.</p><Link to="/" className="font-semibold text-complementary underline">Voltar ao início</Link></Card></main>,
  errorComponent: ({ reset }) => <main className="flex min-h-screen items-center justify-center bg-background p-6"><Card className="max-w-md text-center"><h1 className="page-title">Não foi possível abrir esta área</h1><p className="my-5 text-sm text-muted">Tente carregar a tela novamente. Nenhum detalhe sensível do erro é exibido.</p><Button onClick={reset}>Tentar novamente</Button></Card></main>,
});
