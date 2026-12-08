import { useState, type FormEvent } from 'react';
import { createFileRoute, Link } from '@tanstack/react-router';
import { supabase } from '@/lib/supabase';
import { useAuth } from '@/features/auth/auth-provider';
import { AuthScreen } from '@/features/auth/auth-screen';
import { Button } from '@/components/ui/button';
import { Notice } from '@/components/ui/card';

export const Route = createFileRoute('/recuperar-senha')({ component: Recovery });

function Recovery() {
  const auth = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmation, setConfirmation] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const resetMode = Boolean(auth.recovering && auth.session);
  const loading = auth.access === 'loading';
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!supabase || busy) return;
    setError(''); setMessage('');
    if (resetMode && (password.length < 12 || password !== confirmation)) {
      setError('Use pelo menos 12 caracteres e repita a mesma senha nos dois campos.'); return;
    }
    setBusy(true);
    try {
      if (resetMode) {
        const { error: updateError } = await supabase.auth.updateUser({ password });
        if (updateError) { setError('Não foi possível alterar a senha. Confira a política de senha ou solicite um novo link.'); return; }
        setPassword(''); setConfirmation('');
        await auth.signOut();
        auth.finishRecovery();
        setMessage('Senha alterada e sessão encerrada. Entre novamente com sua nova senha.');
      } else {
        const redirect = new URL(window.location.pathname, window.location.origin);
        redirect.searchParams.set('recovery', '1');
        const { error: resetError } = await supabase.auth.resetPasswordForEmail(email.trim(), { redirectTo: redirect.toString() });
        if (resetError) { setError('Não foi possível enviar a solicitação. Aguarde e tente novamente.'); return; }
        setMessage('Se houver uma conta elegível, você receberá as instruções por e-mail. Abra o link no mesmo navegador usado nesta solicitação.');
      }
    } catch { setError('A operação não pôde ser concluída. Se a senha já foi alterada, entre novamente; caso contrário, solicite um novo link.'); }
    finally { setBusy(false); }
  }
  return <AuthScreen title={resetMode ? 'Defina sua nova senha' : 'Recuperar acesso'} description="A recuperação é realizada pelo Supabase Auth. Não enviamos nem armazenamos senhas em tabelas próprias.">
    <form className="space-y-5" onSubmit={submit}>
      {!supabase && <Notice error>O serviço de autenticação ainda precisa ser configurado.</Notice>}
      {auth.recovering && !auth.session && !loading && <Notice error>O link não estabeleceu uma sessão válida. Solicite outro link e abra-o no mesmo navegador, antes de expirar.</Notice>}
      {error && <Notice error>{error}</Notice>}{message && <Notice>{message}</Notice>}
      {resetMode ? <><label className="block space-y-2 text-sm font-medium"><span>Nova senha</span><input type="password" className="field" autoComplete="new-password" required minLength={12} value={password} onChange={event => setPassword(event.target.value)} disabled={busy} /></label><label className="block space-y-2 text-sm font-medium"><span>Confirmar nova senha</span><input type="password" className="field" autoComplete="new-password" required minLength={12} value={confirmation} onChange={event => setConfirmation(event.target.value)} disabled={busy} /></label></> : <label className="block space-y-2 text-sm font-medium"><span>E-mail da conta</span><input type="email" className="field" autoComplete="email" required maxLength={254} value={email} onChange={event => setEmail(event.target.value)} disabled={busy || loading || !supabase} /></label>}
      <Button type="submit" className="w-full" disabled={busy || loading || !supabase}>{busy ? 'Processando…' : loading ? 'Verificando link…' : resetMode ? 'Salvar nova senha' : 'Enviar instruções'}</Button>
      {!resetMode && <Link to="/login" onClick={auth.finishRecovery} className="block rounded-lg py-2 text-center text-sm font-semibold text-complementary">Voltar ao login</Link>}
    </form>
  </AuthScreen>;
}
