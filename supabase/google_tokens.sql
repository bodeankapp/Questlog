-- Life Questlog: Google Calendar connection, one row per account.
-- Holds the Google refresh token that lets the "gcal" Edge Function read the player's calendar (read-only).
-- Only that function touches this table (with the service role). The app itself can never read or write it:
-- row level security is on with no policies, and the app's roles (anon, authenticated) have no rights at all.
-- Run it once in Supabase: SQL Editor > New query > paste all of this > Run. Running it again is safe.

create table if not exists public.google_tokens (
  user_id       uuid primary key references auth.users (id) on delete cascade,
  refresh_token text not null,
  updated_at    timestamptz not null default now()
);

alter table public.google_tokens enable row level security;

-- no policies on purpose: nobody gets through row level security except the service role, which skips it
revoke all on table public.google_tokens from public;
revoke all on table public.google_tokens from anon;
revoke all on table public.google_tokens from authenticated;
grant select, insert, update, delete on table public.google_tokens to service_role;

comment on table public.google_tokens is 'Google Calendar refresh tokens for the gcal Edge Function. No client access.';
