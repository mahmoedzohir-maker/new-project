// Local mock Supabase admin client for server-side code when env vars are missing.
// This prevents the app from throwing at import time if SUPABASE_* env vars are absent.

import { createClient } from '@supabase/supabase-js';
import type { Database } from './types';

function createSupabaseAdminClient() {
  const SUPABASE_URL = process.env.SUPABASE_URL;
  const SUPABASE_SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!SUPABASE_URL || !SUPABASE_SERVICE_ROLE_KEY) {
    // In development we do not throw here; return a minimal mock that will error if used.
    if (process.env.NODE_ENV !== 'production') {
      console.warn('[Supabase] SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY missing — returning mock supabaseAdmin for local development. Server-side features that require Supabase will not work.');
    }

    const mock: any = new Proxy({}, {
      get() {
        return () => {
          throw new Error('Supabase admin client is not configured. Set SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY to use server-side Supabase features.');
        };
      }
    });

    return mock as ReturnType<typeof createClient>;
  }

  return createClient<Database>(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, {
    auth: {
      storage: undefined,
      persistSession: false,
      autoRefreshToken: false,
    }
  });
}

let _supabaseAdmin: ReturnType<typeof createSupabaseAdminClient> | undefined;

export const supabaseAdmin = new Proxy({} as ReturnType<typeof createSupabaseAdminClient>, {
  get(_, prop, receiver) {
    if (!_supabaseAdmin) _supabaseAdmin = createSupabaseAdminClient();
    return Reflect.get(_supabaseAdmin as any, prop, receiver);
  },
});
