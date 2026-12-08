import { createHashHistory, createRouter } from '@tanstack/react-router';
import { routeTree } from './routeTree.gen';

// O plugin do TanStack gera routeTree.gen.ts antes de compilar os módulos.
// Hash routing mantém a página IPTV e funciona em hospedagem estática sem rewrites.
export const router = createRouter({ routeTree, history: createHashHistory() });

declare module '@tanstack/react-router' {
  interface Register { router: typeof router }
}
