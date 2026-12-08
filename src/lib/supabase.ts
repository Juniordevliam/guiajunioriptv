import { createClient } from '@supabase/supabase-js'

const url = import.meta.env.VITE_SUPABASE_URL?.trim() ?? ''
const publicKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY?.trim() ?? ''

function isPublicKey(value: string) {
  if (value.startsWith('sb_publishable_')) return true
  try {
    const encoded = value.split('.')[1].replace(/-/g, '+').replace(/_/g, '/')
    const payload = JSON.parse(atob(encoded)) as { role?: string }
    return payload.role === 'anon'
  } catch { return false }
}

function isValidUrl(value: string) {
  try {
    const parsed = new URL(value)
    return parsed.protocol === 'https:' || (parsed.protocol === 'http:' && ['localhost', '127.0.0.1'].includes(parsed.hostname))
  } catch { return false }
}

export const supabase = isValidUrl(url) && isPublicKey(publicKey)
  ? createClient(url, publicKey, {
      auth: {
        flowType: 'pkce',
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true,
        storage: window.sessionStorage,
      },
    })
  : null

export function passwordRecoveryRedirect() {
  return `${window.location.origin}${window.location.pathname}?recovery=1#/login`
}
