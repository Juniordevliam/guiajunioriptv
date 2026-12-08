import { createClient } from 'npm:@supabase/supabase-js@2.49.8';

// Esta função não consulta tabelas. O UUID autorizado é definido somente no backend.
// Endpoints futuros precisam repetir a autorização e aplicar RLS nas tabelas privadas.
Deno.serve(async (request: Request) => {
  const allowedOrigin = Deno.env.get('AUTOSELL_APP_ORIGIN');
  const adminId = Deno.env.get('AUTOSELL_ADMIN_USER_ID');
  const supabaseUrl = Deno.env.get('SUPABASE_URL');
  const publicKey = Deno.env.get('SUPABASE_ANON_KEY');
  const origin = request.headers.get('origin');
  const headers = new Headers({
    'Content-Type': 'application/json',
    'Cache-Control': 'no-store',
    'Vary': 'Origin',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'authorization, apikey, content-type, x-client-info',
  });
  if (allowedOrigin && origin === allowedOrigin) headers.set('Access-Control-Allow-Origin', allowedOrigin);
  const respond = (status: number, body: Record<string, unknown>) => new Response(JSON.stringify(body), { status, headers });
  if (!allowedOrigin || !adminId || !supabaseUrl || !publicKey) return respond(503, { error: 'authorization_not_configured' });
  if (origin && origin !== allowedOrigin) return respond(403, { error: 'origin_not_allowed' });
  if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers });
  if (request.method !== 'POST') return respond(405, { error: 'method_not_allowed' });
  const authorization = request.headers.get('authorization');
  if (!authorization?.startsWith('Bearer ')) return respond(401, { error: 'authentication_required' });
  const token = authorization.slice(7).trim();
  if (!token) return respond(401, { error: 'authentication_required' });
  try {
    const client = createClient(supabaseUrl, publicKey, { auth: { persistSession: false, autoRefreshToken: false } });
    const { data, error } = await client.auth.getUser(token);
    if (error || !data.user) return respond(401, { error: 'invalid_session' });
    return respond(200, { authorized: data.user.id === adminId });
  } catch {
    // Não registrar JWT, corpo da requisição ou detalhes de credenciais.
    return respond(503, { error: 'authorization_unavailable' });
  }
});
