import { createClient } from '@supabase/supabase-js';
import { productionOrigin, productionSupabase } from './supabase-public';

const deployed = window.location.origin === productionOrigin;
const url = import.meta.env.VITE_SUPABASE_URL || (deployed ? productionSupabase.url : '');
const key = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY || (deployed ? productionSupabase.publishableKey : '');
const returnParameters = new URLSearchParams(window.location.search);
export const isAuthReturn = returnParameters.has('code') || returnParameters.has('error_code') || returnParameters.has('error');
export const authRedirect = new URL('./', document.baseURI).href;
export const supabase = url && key?.startsWith('sb_publishable_')
  ? createClient(url, key, { auth:{ flowType:'pkce' } })
  : null;

export function clearAuthReturn() {
  const page = new URL(window.location.href);
  for (const name of ['code', 'error', 'error_code', 'error_description']) page.searchParams.delete(name);
  if (page.href !== window.location.href) window.history.replaceState(window.history.state, '', page);
}

export async function googleAvailable(signal: AbortSignal) {
  if (!supabase) return false;
  const response = await fetch(new URL('/auth/v1/settings', url), {
    headers:{ apikey:key }, signal,
  });
  if (!response.ok) throw new Error('Authentication settings unavailable');
  const settings = await response.json() as { external?: { google?: boolean } };
  return settings.external?.google === true;
}
