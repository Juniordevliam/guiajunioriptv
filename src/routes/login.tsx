import { useState, type FormEvent } from 'react'
import { createFileRoute, Navigate } from '@tanstack/react-router'
import { ArrowRight, LockKeyhole, ShieldCheck, Sparkles } from 'lucide-react'
import { supabase, passwordRecoveryRedirect } from '@/lib/supabase'
import { useAuth } from '@/features/auth/auth-provider'
import { Button } from '@/components/ui/button'

export const Route = createFileRoute('/login')({ component: Login })

function Login() {
  const { session, ready, recovery, finishRecovery, sessionError } = useAuth()
  const [mode, setMode] = useState<'login' | 'reset'>('login')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmation, setConfirmation] = useState('')
  const [busy, setBusy] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const updating = recovery && Boolean(session)
  if (ready && session && !recovery) return <Navigate to="/" replace />

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!supabase || busy) return
    setError(''); setMessage('')
    if (updating && (password.length < 12 || password !== confirmation)) {
      setError('Use ao menos 12 caracteres e confirme a mesma senha.')
      return
    }
    setBusy(true)
    try {
      if (updating) {
        const result = await supabase.auth.updateUser({ password })
        if (result.error) { setError('Não foi possível alterar a senha. Verifique os requisitos de segurança ou solicite um novo link.'); return }
        setPassword(''); setConfirmation(''); finishRecovery()
      } else if (mode === 'reset') {
        const result = await supabase.auth.resetPasswordForEmail(email.trim(), { redirectTo: passwordRecoveryRedirect() })
        if (result.error) { setError('Não foi possível solicitar a recuperação. Aguarde e tente novamente.'); return }
        setMessage('Se a conta estiver apta à recuperação, você receberá um link. Abra-o neste mesmo navegador.')
      } else {
        const result = await supabase.auth.signInWithPassword({ email: email.trim(), password })
        if (result.error) { setError('Não foi possível entrar. Verifique e-mail e senha ou tente novamente mais tarde.'); return }
        setPassword('')
      }
    } catch { setError('Não foi possível concluir a solicitação. Verifique sua conexão e tente novamente.') }
    finally { setBusy(false) }
  }

  const title = updating ? 'Defina uma nova senha' : mode === 'reset' ? 'Recuperar acesso' : 'Bem-vindo de volta'
  return <main className="grid min-h-screen bg-background text-foreground lg:grid-cols-2">
    <aside className="relative flex flex-col justify-between overflow-hidden bg-primary p-8 text-white sm:p-12 lg:p-16">
      <div className="flex items-center gap-3"><span className="flex h-11 w-11 items-center justify-center rounded-xl bg-mint text-primary"><Sparkles size={23} /></span><p className="text-xl font-bold tracking-tight">AUTOSELL <span className="text-mint">AI</span></p></div>
      <div className="max-w-lg py-12 lg:py-20"><span className="text-xs font-semibold uppercase tracking-[0.22em] text-mint">Central privada de operações</span><h1 className="mt-5 text-4xl font-semibold leading-tight sm:text-5xl">Inteligência para suas próximas decisões.</h1><p className="mt-6 text-base leading-7 text-white/70">Uma base organizada para produtos, canais, integrações e operações comerciais. Acesso exclusivo ao administrador.</p></div>
      <p className="flex items-center gap-2 text-sm text-mint"><ShieldCheck size={18} /> Autenticação e autorização são verificadas separadamente.</p>
    </aside>
    <section className="flex items-center justify-center p-6 sm:p-12">
      <div className="w-full max-w-md rounded-2xl border bg-card p-6 shadow-soft sm:p-8">
        <LockKeyhole className="mb-6 text-accent" size={28} />
        <h2 className="text-2xl font-semibold tracking-tight">{title}</h2>
        <p className="mb-7 mt-2 text-sm leading-6 text-muted-foreground">{updating ? 'Escolha uma senha exclusiva para sua conta.' : 'Utilize a conta provisionada para administrar o AUTOSELL AI. Não há cadastro público.'}</p>
        {!supabase ? <div role="status" className="rounded-xl border bg-background p-4 text-sm leading-6"><h3 className="font-semibold">Configuração inicial necessária</h3><p className="mt-2 text-muted-foreground">Configure a URL e a chave pública do Supabase para habilitar o acesso. A função de autorização também precisa ser publicada. Consulte o procedimento de implantação em docs/AUTOSELL-ENTREGA-01.md.</p></div> : !ready ? <p role="status" className="text-sm text-muted-foreground">Restaurando sessão…</p> : <form onSubmit={submit} className="space-y-5">
          {!updating && <label className="block text-sm font-medium" htmlFor="email">E-mail<input id="email" name="email" type="email" autoComplete="username" required maxLength={254} value={email} onChange={e => setEmail(e.target.value)} className="mt-2 w-full" disabled={busy} /></label>}
          {(updating || mode === 'login') && <label className="block text-sm font-medium" htmlFor="password">{updating ? 'Nova senha' : 'Senha'}<input id="password" name="password" type="password" autoComplete={updating ? 'new-password' : 'current-password'} required minLength={updating ? 12 : 1} maxLength={128} value={password} onChange={e => setPassword(e.target.value)} className="mt-2 w-full" disabled={busy} /></label>}
          {updating && <label className="block text-sm font-medium" htmlFor="confirmation">Confirme a senha<input id="confirmation" type="password" autoComplete="new-password" required minLength={12} maxLength={128} value={confirmation} onChange={e => setConfirmation(e.target.value)} className="mt-2 w-full" disabled={busy} /></label>}
          {sessionError && <p role="alert" className="text-sm text-red-700">A sessão anterior não pôde ser restaurada. Entre novamente.</p>}
          {recovery && !session && <p className="rounded-xl bg-background p-3 text-sm text-muted-foreground">Se o link expirou, solicite uma nova recuperação. Links PKCE devem ser abertos no navegador em que foram solicitados.</p>}
          {error && <p role="alert" className="rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-800">{error}</p>}
          {message && <p role="status" className="rounded-xl bg-mint/40 p-3 text-sm text-primary">{message}</p>}
          <Button type="submit" disabled={busy} className="w-full">{busy ? 'Aguarde…' : updating ? 'Salvar nova senha' : mode === 'reset' ? 'Enviar link de recuperação' : 'Entrar na plataforma'}{!busy && <ArrowRight size={17} />}</Button>
          {!updating && <button type="button" disabled={busy} onClick={() => { setMode(mode === 'login' ? 'reset' : 'login'); setPassword(''); setMessage(''); setError(''); if (recovery) finishRecovery() }} className="w-full rounded-lg py-2 text-sm font-medium text-accent hover:underline">{mode === 'login' ? 'Esqueci minha senha' : 'Voltar ao login'}</button>}
        </form>}
        <p className="mt-7 border-t pt-5 text-xs leading-5 text-muted-foreground">Credenciais de marketplaces, mensageria e IA nunca devem ser inseridas nesta tela.</p>
      </div>
    </section>
  </main>
}
