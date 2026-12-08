import { Navigate } from '@tanstack/react-router';
import { useState, type ReactNode } from 'react';
import { useAuth } from './auth-provider';
import { AuthScreen } from './auth-screen';
import { Button } from '@/components/ui/button';
import { Notice } from '@/components/ui/card';

export function AccessGate({ children }: { children: ReactNode }) {
  const auth = useAuth();
  const [error, setError] = useState('');
  const [leaving, setLeaving] = useState(false);
  if (auth.recovering) return <Navigate to="/recuperar-senha" />;
  if (auth.access === 'anonymous' || auth.access === 'unconfigured') return <Navigate to="/login" />;
  if (auth.access === 'authorized') return <>{children}</>;
  const busy = auth.access === 'loading' || auth.access === 'checking';
  return <AuthScreen title={busy ? 'Validando acesso' : 'Acesso não liberado'} description="As áreas privadas só são exibidas depois da autorização do backend.">
    {busy ? <p role="status" className="rounded-xl bg-background p-4 text-sm text-complementary">Verificando sessão e permissão administrativa…</p> : <div className="space-y-4">
      <Notice error>{auth.access === 'denied' ? 'Esta conta não está autorizada como administradora do AUTOSELL AI.' : 'Não foi possível validar a autorização. Confira a publicação e a configuração da função admin-access.'}</Notice>
      {error && <Notice error>{error}</Notice>}
      {auth.session && <Button variant="outline" className="w-full" onClick={auth.refreshAccess}>Verificar novamente</Button>}
      <Button disabled={leaving} className="w-full" onClick={async () => {
        setLeaving(true); setError('');
        try { await auth.signOut(); } catch (cause) { setError(cause instanceof Error ? cause.message : 'Falha ao sair.'); } finally { setLeaving(false); }
      }}>{leaving ? 'Saindo…' : 'Encerrar sessão'}</Button>
    </div>}
  </AuthScreen>;
}
