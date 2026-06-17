// Local mock Supabase client for development and to remove dependency on Lovable Cloud.
// The original client threw when SUPABASE env vars were missing. This mock provides
// the small subset of the API used by the frontend (getSession, onAuthStateChange).

interface MockSession { user: { id: string; email?: string | null; user_metadata?: Record<string, unknown> } | null }

interface MockSupabaseClient {
  auth: {
    getSession: () => Promise<{ data: { session: MockSession | null } }>;
    onAuthStateChange: (callback: (event: string, session: MockSession | null) => void) => { data: { subscription: { unsubscribe: () => void } } };
  };
}

function createSupabaseClient(): MockSupabaseClient {
  // Minimal mock that makes the app work locally without a Supabase project.
  return {
    auth: {
      getSession: async () => ({ data: { session: null } }),
      onAuthStateChange: () => ({ data: { subscription: { unsubscribe: () => {} } } }),
    },
  };
}

let _supabase: MockSupabaseClient | undefined;
export const supabase = new Proxy({} as MockSupabaseClient, {
  get(_, prop, receiver) {
    if (!_supabase) _supabase = createSupabaseClient();
    return Reflect.get(_supabase as any, prop, receiver);
  },
});
