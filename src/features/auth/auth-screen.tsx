import type { ReactNode } from 'react';
import { Card } from '@/components/ui/card';

export function AuthScreen({ title, description, children }: { title: string; description: string; children: ReactNode }) {
  return <main className="grid min-h-screen bg-background text-foreground lg:grid-cols-2">
    <section className="flex flex-col justify-between bg-primary p-8 text-white sm:p-12 lg:p-16">
      <div className="flex items-center gap-3"><span className="flex size-11 items-center justify-center rounded-xl bg-accent text-lg font-bold text-primary">A</span><span className="text-xl font-bold tracking-tight">AUTOSELL <span className="text-accent">AI</span></span></div>
      <div className="my-12 max-w-lg lg:my-24"><p className="text-xs font-semibold uppercase tracking-[0.24em] text-accent">Central privada de operações</p><h1 className="mt-5 text-3xl font-semibold leading-tight sm:text-5xl">Inteligência para suas próximas decisões.</h1><p className="mt-6 text-base leading-relaxed text-slate-200">Um ambiente centralizado para organizar sua operação comercial. Acesso exclusivo ao administrador autorizado.</p></div>
      <p className="text-xs text-slate-300">Acesso autenticado • Autorização no backend • Sem cadastro público na interface</p>
    </section>
    <section className="flex items-center justify-center p-6 sm:p-12"><Card className="w-full max-w-md"><p className="eyebrow">Acesso administrativo</p><h2 className="mt-3 text-2xl font-semibold">{title}</h2><p className="mb-7 mt-2 text-sm leading-relaxed text-muted">{description}</p>{children}</Card></section>
  </main>;
}
