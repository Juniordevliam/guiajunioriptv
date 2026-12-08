import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';
import type { Session } from '@supabase/supabase-js';
import { supabase } from '@/lib/supabase';

type Access = 'loading' | 'anonymous' | 'checking' | 'authorized' | 'denied' | 'error' | 'unconfigured';
type AuthContextValue = {
  session: Session | null | undefined;
  access: Access;
  recovering: boolean;
  lastChecked: Date | null;
  refreshAccess: () => void;
  signOut: () => Promise<void>;
  finishRecovery: () => void;
};
const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>();
  const [access, setAccess] = useState<Access>(supabase ? 'loading' : 'unconfigured');
  const [recovering, setRecovering] = useState(() => new URLSearchParams(window.location.search).get('recovery') === '1');
  const [revision, setRevision] = useState(0);
  const [lastChecked, setLastChecked] = useState<Date | null>(null);

  useEffect(() => {
    if (!supabase) return;
    let active = true;
    const { data } = supabase.auth.onAuthStateChange((event, nextSession) => {
      if (!active) return;
      setSession(nextSession);
      if (event === 'PASSWORD_RECOVERY') setRecovering(true);
    });
    supabase.auth.getSession().then(({ data: initial, error }) => {
      if (!active) return;
      if (error) { setAccess('error'); return; }
      setSession(initial.session);
    }).catch(() => { if (active) setAccess('error'); });
    return () => { active = false; data.subscription.unsubscribe(); };
  }, []);

  useEffect(() => {
    if (!supabase || session === undefined) return;
    if (!session) { setAccess('anonymous'); setLastChecked(null); return; }
    let active = true;
    setAccess('checking');
    // A função valida o JWT no Supabase Auth e compara o usuário com o administrador do backend.
    supabase.functions.invoke('admin-access', {
      method: 'POST', headers: { Authorization: `Bearer ${session.access_token}` },
    }).then(({ data, error }) => {
      if (!active) return;
      if (error) { setAccess('error'); return; }
      if (typeof data?.authorized !== 'boolean') { setAccess('error'); return; }
      setLastChecked(new Date());
      setAccess(data.authorized ? 'authorized' : 'denied');
    }).catch(() => { if (active) setAccess('error'); });
    return () => { active = false; };
  }, [session?.access_token, revision]);

  const refreshAccess = useCallback(() => {
    setAccess('checking');
    setRevision(value => value + 1);
  }, []);

  const signOut = useCallback(async () => {
    if (!supabase) return;
    const { error } = await supabase.auth.signOut();
    if (error) throw new Error('Não foi possível encerrar a sessão. Tente novamente.');
    setSession(null);
    setAccess('anonymous');
  }, []);

  const finishRecovery = useCallback(() => {
    setRecovering(false);
    const url = new URL(window.location.href);
    url.searchParams.delete('recovery');
    window.history.replaceState(window.history.state, '', url);
  }, []);

  return <AuthContext.Provider value={{ session, access, recovering, lastChecked, refreshAccess, signOut, finishRecovery }}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const value = useContext(AuthContext);
  if (!value) throw new Error('AuthProvider não configurado.');
  return value;
}
