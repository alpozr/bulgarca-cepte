import { createClient } from '@supabase/supabase-js';

const url = import.meta.env.VITE_SUPABASE_URL;
const key = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;
export const authRedirect = new URL('./', document.baseURI).href;
export const supabase = url && key?.startsWith('sb_publishable_')
  ? createClient(url, key, { auth:{ flowType:'pkce' } })
  : null;
