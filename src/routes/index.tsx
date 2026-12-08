import { useState } from 'react'
import { createFileRoute } from '@tanstack/react-router'
import { ArrowDownUp, BadgeDollarSign, Boxes, CircleDollarSign, Clock3, PackageCheck, RefreshCw, ShoppingCart, Sparkles, Workflow } from 'lucide-react'
import { useAuth } from '@/features/auth/auth-provider'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'

export const Route = createFileRoute('/')({ component: Dashboard })
const metrics = [
  { title: 'Faturamento total', icon: CircleDollarSign },
  { title: 'Lucro líquido', icon: ArrowDownUp },
  { title: 'Comissões de afiliados', icon: BadgeDollarSign },
  { title: 'Produtos monitorados', icon: Boxes },
  { title: 'Produtos ativos', icon: PackageCheck },
  { title: 'Pedidos realizados', icon: ShoppingCart },
  { title: 'Automações em execução', icon: Workflow },
  { title: 'Oportunidades identificadas', icon: Sparkles },
]
const analyses = ['Faturamento', 'Lucro líquido', 'Evolução de comissões', 'Desempenho de campanhas', 'Comparação de períodos', 'Indicadores de conversão']
const columns = ['Imagem', 'Produto', 'Marketplace', 'Preço atual', 'Preço anterior', 'Desconto', 'Comissão', 'Estoque', 'Potencial comercial', 'Status', 'Última atualização']

function Dashboard() {
  const { access, verify } = useAuth()
  const [period, setPeriod] = useState('Mensal')
  const date = new Intl.DateTimeFormat('pt-BR', { dateStyle: 'full' }).format(new Date())
  return <>
    <section className="flex flex-wrap items-start justify-between gap-5"><div><p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-accent">Visão Geral</p><h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">Olá, administrador</h1><p className="mt-2 text-sm capitalize text-muted-foreground">{date}</p></div><div className="flex flex-wrap items-center gap-3"><label className="sr-only" htmlFor="period">Período de visualização</label><select id="period" value={period} onChange={e => setPeriod(e.target.value)} className="shadow-soft"><option>Diário</option><option>Semanal</option><option>Mensal</option></select><Button variant="outline" onClick={() => void verify()}><RefreshCw size={16} /> Verificar acesso</Button></div></section>
    <div role="status" className="flex flex-wrap items-center justify-between gap-3 rounded-xl border bg-card px-5 py-4 text-sm"><span className="flex items-center gap-2 font-medium text-accent"><span className="h-2 w-2 rounded-full bg-accent" /> Autorização administrativa validada</span><span className="text-xs text-muted-foreground">{access?.checkedAt ? `Verificada às ${new Date(access.checkedAt).toLocaleTimeString('pt-BR')}` : ''} · Saúde dos demais serviços não monitorada</span></div>
    <section aria-label="Indicadores comerciais" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{metrics.map(({ title, icon: Icon }) => <article key={title} className="rounded-2xl bg-secondary p-5 text-white shadow-soft"><div className="flex items-center justify-between gap-3"><h2 className="text-sm font-medium text-white/80">{title}</h2><span className="rounded-lg bg-white/10 p-2 text-mint"><Icon size={18} /></span></div><p className="mt-5 text-3xl font-semibold text-mint" aria-label="Indicador ainda indisponível">—</p><p className="mt-3 text-xs text-white/60">Fonte de dados ainda não habilitada</p></article>)}</section>
    <div className="rounded-xl border border-accent/20 bg-mint/20 px-5 py-4 text-sm leading-6 text-accent">Os indicadores não foram consultados. Um traço significa indisponibilidade, não zero. O período {period.toLowerCase()} está selecionado apenas para a estrutura de visualização; nenhuma operação comercial foi simulada.</div>
    <section aria-labelledby="analysis-title"><div className="mb-4 flex items-center justify-between"><h2 id="analysis-title" className="text-xl font-semibold">Análises rápidas</h2><span className="text-xs text-muted-foreground">{period}</span></div><div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">{analyses.map(title => <Card key={title}><h3 className="text-sm font-semibold">{title}</h3><div className="mt-5 flex min-h-40 flex-col items-center justify-center rounded-xl border border-dashed bg-background px-4 text-center"><Clock3 size={22} className="mb-3 text-muted-foreground" /><p className="text-sm font-medium">Aguardando fonte de dados</p><p className="mt-2 max-w-xs text-xs leading-5 text-muted-foreground">A análise será exibida quando houver registros persistentes e cálculo validado.</p></div></Card>)}</div></section>
    <Card className="overflow-hidden"><div className="mb-5 flex flex-wrap items-center justify-between gap-3"><div><h2 className="text-xl font-semibold">Produtos</h2><p className="mt-1 text-sm text-muted-foreground">Estrutura do catálogo comercial</p></div><span className="rounded-full bg-muted px-3 py-1 text-xs text-muted-foreground">Consulta ainda não habilitada</span></div><div className="overflow-x-auto"><table className="w-full min-w-[1150px] border-collapse text-left text-sm"><caption className="sr-only">Catálogo de produtos: fonte de dados pendente de implementação</caption><thead className="bg-background text-xs text-muted-foreground"><tr>{columns.map(column => <th scope="col" key={column} className="whitespace-nowrap border-b px-3 py-4 font-medium">{column}</th>)}</tr></thead><tbody><tr><td colSpan={columns.length} className="px-4 py-12 text-center"><Boxes className="mx-auto mb-3 text-accent" size={26} /><p className="font-medium">Catálogo ainda não conectado</p><p className="mx-auto mt-2 max-w-lg text-sm leading-6 text-muted-foreground">Pesquisa, filtros, ordenação e paginação serão habilitados junto à fonte persistente de produtos. Não há produtos de demonstração nesta tabela.</p></td></tr></tbody></table></div></Card>
  </>
}
