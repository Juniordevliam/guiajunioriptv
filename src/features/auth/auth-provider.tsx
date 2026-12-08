import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import type { Session } from '@supabase/supabase-js'
import { supabase } from '@/lib/supabase'

type Access = { token: string; status: 'checking' | 'allowed' | 'denied' | 'error'; checkedAt?: string }
type AuthContextValue = {
  session: Session | null
  ready: boolean
  sessionError: boolean
  access: Access | null
  recovery: boolean
  finishRecovery: () => void
  verify: () => Promise<void>
  signOut: () => Promise<boolean>
}
const AuthContext = createContext<AuthContextValue | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null)
  const [ready, setReady] = useState(false)
  const [sessionError, setSessionError] = useState(false)
  const [access, setAccess] = useState<Access | null>(null)
  const [recovery, setRecovery] = useState(new URLSearchParams(window.location.search).get('recovery') === '1')
  const request = useRef(0)

  useEffect(() => {
    const client = supabase
    if (!client) { setReady(true); return }
    let live = true
    let receivedEvent = false
    const { data: { subscription } } = client.auth.onAuthStateChange((event, next) => {
      if (!live) return
      receivedEvent = true
      setSession(next)
      setSessionError(false)
      setReady(true)
      if (event === 'PASSWORD_RECOVERY') setRecovery(true)
      if (event === 'SIGNED_OUT') { setAccess(null); setRecovery(false) }
    })
    void client.auth.getSession().then(({ data, error }) => {
      if (!live || receivedEvent) return
      setSession(data.session)
      setSessionError(Boolean(error))
      setReady(true)
    }).catch(() => {
      if (live && !receivedEvent) { setSessionError(true); setReady(true) }
    })
    return () => { live = false; subscription.unsubscribe() }
  }, [])

  const token = session?.access_token
  const verify = useCallback(async () => {
    const current = ++request.current
    if (!token || !supabase) { setAccess(null); return }
    setAccess({ token, status: 'checking' })
    try {
      const { data, error } = await supabase.functions.invoke('admin-access', {
        headers: { Authorization: `Bearer ${token}` },
      })
      if (current !== request.current) return
      if (error) {
        const status = (error as { context?: { status?: number } }).context?.status
        setAccess({ token, status: status === 401 || status === 403 ? 'denied' : 'error' })
        return
      }
      setAccess(data?.authorized === true
        ? { token, status: 'allowed', checkedAt: new Date().toISOString() }
        : { token, status: 'denied' })
    } catch {
      if (current === request.current) setAccess({ token, status: 'error' })
    }
  }, [token])

  useEffect(() => {
    void verify()
    return () => { request.current += 1 }
  }, [verify])

  const signOut = useCallback(async () => {
    if (!supabase) return false
    try {
      const { error } = await supabase.auth.signOut()
      if (error) return false
      setSession(null)
      setAccess(null)
      return true
    } catch { return false }
  }, [])

  const finishRecovery = useCallback(() => {
    setRecovery(false)
    const clean = new URL(window.location.href)
    clean.searchParams.delete('recovery')
    clean.searchParams.delete('code')
    window.history.replaceState(window.history.state, '', clean)
  }, [])

  const value = useMemo(() => ({ session, ready, sessionError, access, recovery, finishRecovery, verify, signOut }), [session, ready, sessionError, access, recovery, finishRecovery, verify, signOut])
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) throw new Error('AuthProvider ausente')
  return context
}
