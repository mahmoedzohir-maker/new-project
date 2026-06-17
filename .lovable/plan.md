## Plan: Import fursat_aleumr + Google Auth

### Phase 1 — Import the repo

Waiting on you to upload the zip of `fursat_aleumr` in the next message.

Once uploaded I will:
1. Extract to `/tmp`, strip any `.git/` metadata (never copied into the project).
2. Inspect `package.json` to confirm React + Vite stack and list dependencies.
3. Compatibility check vs this template:
   - This template is **TanStack Start** (file-based routing in `src/routes/`, SSR-capable). If your repo uses **React Router DOM** + a plain Vite SPA, both can coexist but the cleanest path is to keep your app mounted as-is under a single TanStack route that renders your existing `<App />`. This preserves your routing logic unchanged.
   - Tailwind v4 is already wired via `src/styles.css`. If your repo uses Tailwind v3 with `tailwind.config.js`, I'll merge your theme tokens into `src/styles.css` without rewriting components.
4. Copy your `src/` contents into the project, install missing dependencies with `bun add`, and keep the existing `src/routes/__root.tsx` shell intact.
5. Replace `src/routes/index.tsx` with a route that mounts your existing app entry (e.g. your `App.tsx`), so your routes/components/logic run unchanged.

If your repo turns out to be Next.js or another framework, I will stop and flag it — it cannot run in this template without a rewrite.

### Phase 2 — Enable Lovable Cloud

Provision the backend (Supabase under the hood). This adds `src/integrations/supabase/client.ts` and the env vars.

### Phase 3 — Database: profiles table

Migration creating:
- `public.profiles` (`id uuid PK references auth.users on delete cascade`, `email text`, `full_name text`, `avatar_url text`, `created_at`, `updated_at`)
- GRANTs to `authenticated` and `service_role`
- RLS enabled; policies: users can `select`/`update` their own row
- Trigger `handle_new_user()` on `auth.users` insert that populates `profiles` from `raw_user_meta_data` (name, picture, email) returned by Google

### Phase 4 — Google provider

Call `supabase--configure_social_auth` for Google so the provider is enabled in Supabase Auth.

### Phase 5 — Auth UI (additive only)

New files, no edits to your business logic:
- `src/hooks/use-auth.ts` — exposes `{ user, loading, signInWithGoogle, signOut }` using `supabase.auth.onAuthStateChange` + `getUser()`.
- `src/routes/auth.tsx` — minimal page with a "Continue with Google" button using the Lovable broker (`lovable.auth.signInWithOAuth('google', { redirect_uri: window.location.origin })`).
- A small `<AuthButton />` component you can drop into your existing header if/when you want; not auto-injected.

No route guards added unless you ask — your existing pages keep working exactly as today; sign-in is opt-in via `/auth`.

### What I will NOT change
- Your existing components, hooks, styles, routes, state management, API calls.
- No edits inside files you authored beyond what's required to mount your app under the TanStack root route.

### Technical notes
- Google OAuth goes through Lovable's broker, not raw `signInWithOAuth`, per platform requirements.
- Session listener wired once in `__root.tsx` (filtered to SIGNED_IN/OUT/USER_UPDATED) to avoid refresh storms.
- Service role key is never imported on the client.

### Open item
After you upload the zip I may come back with 1–2 follow-up questions if the stack differs from "React Router + Vite + Tailwind" (e.g. custom build config, monorepo layout, Next.js).
