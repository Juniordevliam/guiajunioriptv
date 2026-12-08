import { useState, type FormEvent } from 'react';
import { createFileRoute, Link, Navigate } from '@tanstack/react-router';
import { supabase } from '@/lib/supabase';
import { useAuth } from '@/features/auth/auth-provider';
import { AuthScreen } from '@/features/auth/auth-screen';
import { Button } from '@/components/ui/button';
import { Notice } from '@/components/ui/card';

export const Route = createFileRoute('/login')({ component: Login });

function Login() {
  const auth = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  if (auth.recovering) return <Navigate to="/recuperar-senha" />;
  if (auth.session) return <Navigate to="/" />;
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!supabase || busy) return;
    setBusy(true); setError('');
    try {
      const { error: loginError } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
      if (loginError) setError('Não foi possível entrar. Confira suas credenciais e tente novamente.');
    } catch { setError('Não foi possível comunicar com o serviço de autenticação. Tente novamente.'); }
    finally { setBusy(false); }
  }
  const loading = auth.access === 'loading';
  return <AuthScreen title="Bem-vindo de volta" description="Entre com a conta provisionada para administrar sua operação.">
    <form onSubmit={submit} className="space-y-5">
      {!supabase && <Notice error>Configure a URL e a chave pública do Supabase para habilitar o acesso. Nenhuma sessão de demonstração será criada.</Notice>}
      {error && <Notice error>{error}</Notice>}
      {auth.access === 'error' && <Notice error>Não foi possível recuperar a sessão anterior. Você pode tentar entrar novamente.</Notice>}
      <label className="block space-y-2 text-sm font-medium"><span>E-mail</span><input type="email" autoComplete="username" required maxLength={254} className="field" value={email} onChange={event => setEmail(event.target.value)} disabled={busy || loading || !supabase} /></label>
      <label className="block space-y-2 text-sm font-medium"><span>Senha</span><input type="password" autoComplete="current-password" required className="field" value={password} onChange={event => setPassword(event.target.value)} disabled={busy || loading || !supabase} /></label>
      <Button type="submit" className="w-full" disabled={busy || loading || !supabase}>{busy ? 'Entrando…' : loading ? 'Verificando sessão…' : 'Entrar na plataforma'}</Button>
      <Link to="/recuperar-senha" className="block rounded-lg py-2 text-center text-sm font-semibold text-complementary">Esqueci minha senha</Link>
      <p className="text-center text-xs leading-relaxed text-muted">Não há cadastro público nesta interface. Uma conta autenticada só acessa as áreas internas após autorização administrativa.</p>
    </form>
  </AuthScreen>;
}
