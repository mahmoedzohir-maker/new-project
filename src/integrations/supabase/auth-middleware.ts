// Auth middleware made resilient to missing Supabase env vars so it won't break dev.
// If SUPABASE_* env vars are missing in development, the middleware will NOT throw
// during import; instead it returns a context with a mock `supabase` that will error
// if its methods are invoked. This keeps the dev server running while preventing
// accidental exposure of unprotected endpoints.

import { createMiddleware } from '@tanstack/react-start'
import { getRequest } from '@tanstack/react-start/server'
import { createClient } from '@supabase/supabase-js'
import type { Database } from './types'

export const requireSupabaseAuth = createMiddleware({ type: 'function' }).server(
  async ({ next }) => {
    const SUPABASE_URL = process.env.SUPABASE_URL;
    const SUPABASE_PUBLISHABLE_KEY = process.env.SUPABASE_PUBLISHABLE_KEY;

    if (!SUPABASE_URL || !SUPABASE_PUBLISHABLE_KEY) {
      if (process.env.NODE_ENV !== 'production') {
        console.warn('[Supabase] Missing SUPABASE env vars — running middleware in mock mode for local development. Requests will not be authenticated.');
        // Provide a mock supabase that will throw when used to avoid silent failures.
        const mock = new Proxy({}, {
          get() {
            return () => {
              throw new Error('Supabase client is not configured. Set SUPABASE_URL and SUPABASE_PUBLISHABLE_KEY to enable auth.');
            };
          }
        }) as unknown as ReturnType<typeof createClient>;

        return next({
          context: {
            supabase: mock,
            userId: null,
            claims: null,
          },
        });
      }

      // In production we still enforce configuration
      const missing = [
        ...(!SUPABASE_URL ? ['SUPABASE_URL'] : []),
        ...(!SUPABASE_PUBLISHABLE_KEY ? ['SUPABASE_PUBLISHABLE_KEY'] : []),
      ];
      const message = `Missing Supabase environment variable(s): ${missing.join(', ')}. Connect Supabase in your environment.`;
      console.error(`[Supabase] ${message}`);
      throw new Error(message);
    }

    const request = getRequest();

    if (!request?.headers) {
      throw new Error('Unauthorized: No request headers available');
    }

    const authHeader = request.headers.get('authorization');

    if (!authHeader) {
      throw new Error('Unauthorized: No authorization header provided');
    }

    if (!authHeader.startsWith('Bearer ')) {
      throw new Error('Unauthorized: Only Bearer tokens are supported');
    }

    const token = authHeader.replace('Bearer ', '');
    if (!token) {
      throw new Error('Unauthorized: No token provided');
    }

    const supabase = createClient<Database>(
      SUPABASE_URL!,
      SUPABASE_PUBLISHABLE_KEY!,
      {
        global: {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
        auth: {
          storage: undefined,
          persistSession: false,
          autoRefreshToken: false,
        },
      }
    );

    const { data, error } = await supabase.auth.getClaims(token as any);
    if (error || !data?.claims) {
      throw new Error('Unauthorized: Invalid token');
    }

    if (!data.claims.sub) {
      throw new Error('Unauthorized: No user ID found in token');
    }

    return next({
      context: {
        supabase,
        userId: data.claims.sub,
        claims: data.claims,
      },
    });
  },
);
