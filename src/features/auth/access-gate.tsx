import { useState, type ReactNode } from 'react'
import { Navigate } from '@tanstack/react-router'
import { LoaderCircle, ShieldCheck } from 'lucide-react'
import { useAuth } from './auth-provider'
import { Button } from '@/components/ui/button'
import { supabase } from '@/lib/supabase'

export function AccessGate({ children }: { children: ReactNode }) {
  const { ready, session, sessionError, access, recovery, verify, signOut } = useAuth()
  const [error, setError] = useState('')
  const [leaving, setLeaving] = useState(false)
  if (!supabase) return <Navigate to="/login" replace />
  if (!ready) return <AccessMessage title="Restaurando sessão" loading />
  if (sessionError) return <AccessMessage title="Não foi possível restaurar a sessão"><Button onClick={() => window.location.reload()}>Tentar novamente</Button></AccessMessage>
  if (!session || recovery) return <Navigate to="/login" replace />
  if (!access || access.token !== session.access_token || access.status === 'checking') return <AccessMessage title="Validando acesso administrativo" loading />
  if (access.status !== 'allowed') return <AccessMessage title={access.status === 'denied' ? 'Acesso não autorizado' : 'Validação indisponível'}>
    <p className="text-sm text-muted-foreground">{access.status === 'denied' ? 'Esta conta não foi reconhecida como administradora pelo backend.' : 'A função de autorização precisa estar publicada e corretamente configurada. Nenhum conteúdo privado foi liberado.'}</p>
    {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
    <div className="flex flex-wrap justify-center gap-3"><Button onClick={() => void verify()}>Validar novamente</Button><Button variant="outline" disabled={leaving} onClick={async () => { setLeaving(true); const ok = await signOut(); if (!ok) setError('Não foi possível encerrar a sessão. Tente novamente.'); setLeaving(false) }}>Sair da conta</Button></div>
  </AccessMessage>
  return children
}

function AccessMessage({ title, loading = false, children }: { title: string; loading?: boolean; children?: ReactNode }) {
  return <main className="flex min-h-screen items-center justify-center bg-background p-6 text-foreground"><section className="w-full max-w-lg space-y-5 rounded-2xl border bg-card p-8 text-center shadow-soft">{loading ? <LoaderCircle aria-hidden="true" className="mx-auto text-accent motion-safe:animate-spin" /> : <ShieldCheck aria-hidden="true" className="mx-auto text-accent" />}<h1 role={loading ? 'status' : undefined} className="text-2xl font-semibold">{title}</h1>{children}</section></main>
}
