import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.49.1'

// Nenhum segredo ou token é incluído nas respostas ou em logs.
Deno.serve(async (request: Request) => {
  const allowedOrigin = Deno.env.get('AUTOSELL_ALLOWED_ORIGIN') ?? ''
  const origin = request.headers.get('origin') ?? ''
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    'Cache-Control': 'no-store',
    'Vary': 'Origin',
    'Access-Control-Allow-Headers': 'authorization, apikey, content-type, x-client-info',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
  }
  if (origin && origin === allowedOrigin) headers['Access-Control-Allow-Origin'] = allowedOrigin
  const respond = (body: unknown, status: number) => new Response(JSON.stringify(body), { status, headers })
  if (!allowedOrigin) return respond({ error: 'authorization_not_configured' }, 503)
  if (origin && origin !== allowedOrigin) return respond({ error: 'origin_not_allowed' }, 403)
  if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers })
  if (request.method !== 'POST') return respond({ error: 'method_not_allowed' }, 405)

  const url = Deno.env.get('SUPABASE_URL')
  const key = Deno.env.get('SUPABASE_ANON_KEY')
  const adminId = Deno.env.get('AUTOSELL_ADMIN_USER_ID')
  if (!url || !key || !adminId) return respond({ error: 'authorization_not_configured' }, 503)
  const authorization = request.headers.get('authorization') ?? ''
  if (!authorization.startsWith('Bearer ')) return respond({ error: 'unauthorized' }, 401)

  try {
    const client = createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } })
    const { data: { user }, error } = await client.auth.getUser(authorization.slice(7))
    if (error || !user) return respond({ error: 'unauthorized' }, 401)
    if (user.id !== adminId || !user.email_confirmed_at) return respond({ error: 'forbidden' }, 403)
    return respond({ authorized: true }, 200)
  } catch {
    return respond({ error: 'authorization_unavailable' }, 503)
  }
})
