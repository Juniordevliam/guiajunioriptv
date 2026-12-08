import { createClient } from '@supabase/supabase-js';

const url = import.meta.env.VITE_SUPABASE_URL?.trim();
const key = import.meta.env.VITE_SUPABASE_ANON_KEY?.trim();
let validUrl = false;
try { validUrl = Boolean(url && new URL(url).protocol === 'https:'); } catch { validUrl = false; }

// A chave pública não concede privilégios administrativos. Nunca usar service_role aqui.
export const supabase = validUrl && key ? createClient(url!, key, {
  auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true, flowType: 'pkce' },
}) : null;
