import { createFileRoute, Link } from '@tanstack/react-router'
import { ArrowUpRight, Layers3, LockKeyhole } from 'lucide-react'
import { modules } from '@/features/modules/catalog'
import { Card } from '@/components/ui/card'

export const Route = createFileRoute('/$module')({ component: ModulePage })

function ModulePage() {
  const { module: slug } = Route.useParams()
  const module = modules.find(item => item.slug === slug)
  if (!module) return <Card className="py-16 text-center"><h1 className="text-2xl font-semibold">Módulo não encontrado</h1><Link to="/" className="mt-5 inline-block rounded-xl bg-primary px-5 py-3 text-white">Voltar à visão geral</Link></Card>
  return <>
    <section className="flex flex-wrap items-start justify-between gap-4"><div><p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-accent">{module.group}</p><h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">{module.name}</h1><p className="mt-3 max-w-3xl text-sm leading-6 text-muted-foreground">{module.description}</p></div><span className="rounded-full border bg-card px-4 py-2 text-xs font-medium text-accent">Estrutura inicial</span></section>
    <Card><div className="flex items-start gap-4"><span className="rounded-xl bg-mint/40 p-3 text-accent"><LockKeyhole size={23} /></span><div><h2 className="text-lg font-semibold">Área reservada para implementação</h2><p className="mt-2 max-w-3xl text-sm leading-7 text-muted-foreground">A rota e a organização deste módulo estão preparadas. As operações abaixo ainda não estão disponíveis. Esta página não consulta registros, não salva configurações, não inicia tarefas e não declara conexões ativas.</p></div></div></Card>
    <section aria-label="Escopo previsto" className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">{module.capabilities.map(capability => <Card key={capability}><Layers3 size={20} className="mb-5 text-accent" /><h2 className="text-base font-semibold leading-6">{capability}</h2><p className="mt-3 text-xs text-muted-foreground">Disponível após implementação e validação.</p></Card>)}</section>
    <div className="flex flex-wrap gap-3"><Link to="/" className="inline-flex min-h-11 items-center gap-2 rounded-xl border bg-card px-4 py-2 text-sm font-medium hover:bg-muted">Voltar à visão geral<ArrowUpRight size={16} /></Link>{slug !== 'integracoes' && <Link to="/$module" params={{ module: 'integracoes' }} className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-primary px-4 py-2 text-sm font-medium text-white hover:bg-accent">Ver estrutura de integrações<ArrowUpRight size={16} /></Link>}</div>
  </>
}
