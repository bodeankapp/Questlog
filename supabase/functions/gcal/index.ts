// Life Questlog: read-only Google Calendar for signed-in players (Supabase Edge Function "gcal").
// One file, no imports: paste it into Supabase > Edge Functions > Deploy a new function > Via Editor.
//
// The app never keeps the Google refresh token. Right after connecting it sends the token here once; this
// function stores it in public.google_tokens (no client access, see supabase/google_tokens.sql) and from then
// on gets short-lived Google access tokens itself to read the player's primary calendar.
//
//   POST /gcal/connect            body {refresh_token}  stores the token          -> {status:'ok'} or {status:'reconnect',reason}
//   GET  /gcal/events?from=&to=   ISO times                                      -> {status:'ok',events:[...]} | {status:'reconnect',reason} | {status:'none'}
//   POST /gcal/disconnect         revokes the token at Google, deletes the row   -> {status:'none'}
//   (an "action" field in a JSON body or the query works too: POST /gcal {action:'events',from,to})
//
// Every call needs the player's Supabase access token (Authorization: Bearer <jwt>). This function checks it
// itself with Supabase Auth, so "Verify JWT" must be OFF for it in the dashboard (the platform's check only
// understands the old JWT keys; the app uses the new publishable key).
// Function secrets to set: GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET (Supabase provides SUPABASE_URL and the keys).

const ORIGINS = ['https://bodeankapp.github.io', 'https://localhost', 'capacitor://localhost'];
const READ_SCOPES = [
  'https://www.googleapis.com/auth/calendar.events.readonly',
  'https://www.googleapis.com/auth/calendar.readonly',
  'https://www.googleapis.com/auth/calendar.events',
  'https://www.googleapis.com/auth/calendar',
];
const MAX_DAYS = 62;
const MAX_PAGES = 4;

type Json = Record<string, unknown>;
type Trimmed = { id: string; title: string; start: string; end: string; allDay: boolean; location: string };
type GoogleTime = { date?: string; dateTime?: string };
type GoogleItem = { id?: string; status?: string; summary?: string; location?: string; start?: GoogleTime; end?: GoogleTime };

function env(name: string): string {
  return Deno.env.get(name) ?? '';
}
/* SUPABASE_SECRET_KEYS / SUPABASE_PUBLISHABLE_KEYS are JSON dictionaries keyed by name */
function keyFrom(json: string): string {
  if (!json) return '';
  try {
    const o = JSON.parse(json) as Record<string, string>;
    return o['default'] ?? Object.values(o)[0] ?? '';
  } catch {
    return '';
  }
}
const SUPA = env('SUPABASE_URL').replace(/\/$/, '');
const SECRET = keyFrom(env('SUPABASE_SECRET_KEYS')) || env('SUPABASE_SERVICE_ROLE_KEY');
const PUBLIC = keyFrom(env('SUPABASE_PUBLISHABLE_KEYS')) || env('SUPABASE_ANON_KEY') || SECRET;

function cors(origin: string): Record<string, string> {
  const h: Record<string, string> = {
    'Access-Control-Allow-Headers': 'authorization, apikey, content-type, x-client-info',
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Max-Age': '86400',
    'Vary': 'Origin',
  };
  if (ORIGINS.includes(origin)) h['Access-Control-Allow-Origin'] = origin;
  return h;
}

/* new secret keys go on the apikey header only; a legacy service-role key is a JWT and also goes on Authorization */
function dbHeaders(extra?: Record<string, string>): Record<string, string> {
  const h: Record<string, string> = { apikey: SECRET, 'Content-Type': 'application/json' };
  if (SECRET.startsWith('eyJ')) h['Authorization'] = 'Bearer ' + SECRET;
  return Object.assign(h, extra ?? {});
}

/* the player's sign-in, checked by Supabase Auth itself (works with any JWT signing key) */
async function verifyUser(auth: string | null): Promise<string | null> {
  const m = /^Bearer\s+(.+)$/i.exec(auth ?? '');
  if (!m) return null;
  const r = await fetch(SUPA + '/auth/v1/user', { headers: { apikey: PUBLIC, Authorization: 'Bearer ' + m[1] } });
  if (!r.ok) return null;
  const u = await r.json().catch(() => null) as { id?: string } | null;
  return u && typeof u.id === 'string' && /^[0-9a-f-]{36}$/i.test(u.id) ? u.id : null;
}

async function getToken(uid: string): Promise<string | null> {
  const r = await fetch(SUPA + '/rest/v1/google_tokens?select=refresh_token&user_id=eq.' + uid, { headers: dbHeaders() });
  if (!r.ok) throw new Error('db_read_' + r.status);
  const rows = await r.json() as { refresh_token: string }[];
  return rows.length ? rows[0].refresh_token : null;
}
async function putToken(uid: string, token: string): Promise<void> {
  const r = await fetch(SUPA + '/rest/v1/google_tokens', {
    method: 'POST',
    headers: dbHeaders({ Prefer: 'resolution=merge-duplicates,return=minimal' }),
    body: JSON.stringify({ user_id: uid, refresh_token: token, updated_at: new Date().toISOString() }),
  });
  if (!r.ok) throw new Error('db_write_' + r.status);
}
async function dropToken(uid: string): Promise<void> {
  const r = await fetch(SUPA + '/rest/v1/google_tokens?user_id=eq.' + uid, { method: 'DELETE', headers: dbHeaders({ Prefer: 'return=minimal' }) });
  if (!r.ok) throw new Error('db_delete_' + r.status);
}

class Reconnect {
  constructor(public reason: string) {}
}

/* a fresh Google access token; invalid_grant = expired or revoked (in testing mode Google ends them after 7 days) */
async function googleAccess(refresh: string): Promise<{ token: string; scope: string } | Reconnect> {
  const r = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      client_id: env('GOOGLE_CLIENT_ID'),
      client_secret: env('GOOGLE_CLIENT_SECRET'),
      refresh_token: refresh,
      grant_type: 'refresh_token',
    }),
  });
  const j = await r.json().catch(() => ({})) as { access_token?: string; scope?: string; error?: string };
  if (r.ok && j.access_token) return { token: j.access_token, scope: j.scope ?? '' };
  if (j.error === 'invalid_grant') return new Reconnect('expired');
  if (j.error === 'invalid_client' || j.error === 'unauthorized_client') throw new Error('google_client_config');
  throw new Error('google_token_' + (j.error ?? r.status));
}
function canRead(scope: string): boolean {
  const s = scope.split(/\s+/);
  return READ_SCOPES.some((x) => s.includes(x));
}

function isoOr(v: string | null | undefined, fallback: Date): Date {
  const d = v ? new Date(v) : null;
  return d && !isNaN(d.getTime()) ? d : fallback;
}
function trim(it: GoogleItem): Trimmed | null {
  const s = it.start ?? {}, e = it.end ?? {};
  const start = s.dateTime ?? s.date, end = e.dateTime ?? e.date ?? start;
  if (!it.id || !start || !end || it.status === 'cancelled') return null;
  return {
    id: String(it.id).slice(0, 200),
    title: String(it.summary ?? '(No title)').slice(0, 200),
    start, end,
    allDay: !s.dateTime,
    location: String(it.location ?? '').slice(0, 200),
  };
}

async function listEvents(token: string, from: Date, to: Date): Promise<Trimmed[] | Reconnect> {
  const out: Trimmed[] = [];
  let page = '';
  for (let i = 0; i < MAX_PAGES; i++) {
    const q = new URLSearchParams({
      singleEvents: 'true',
      orderBy: 'startTime',
      timeMin: from.toISOString(),
      timeMax: to.toISOString(),
      maxResults: '250',
      // only these fields leave Google: no descriptions, attendees or links
      fields: 'items(id,status,summary,location,start,end),nextPageToken',
    });
    if (page) q.set('pageToken', page);
    const r = await fetch('https://www.googleapis.com/calendar/v3/calendars/primary/events?' + q, { headers: { Authorization: 'Bearer ' + token } });
    const j = await r.json().catch(() => ({})) as { items?: GoogleItem[]; nextPageToken?: string; error?: { errors?: { reason?: string }[]; status?: string } };
    if (!r.ok) {
      const why = (j.error?.errors?.[0]?.reason ?? '') + ' ' + (j.error?.status ?? '');
      if (/accessNotConfigured|SERVICE_DISABLED/i.test(why)) throw new Error('calendar_api_disabled');
      if (r.status === 401) return new Reconnect('expired');
      if (r.status === 403 && /insufficient|PERMISSION_DENIED|forbidden/i.test(why)) return new Reconnect('scope');
      throw new Error('google_calendar_' + r.status);
    }
    for (const it of j.items ?? []) {
      const t = trim(it);
      if (t) out.push(t);
    }
    if (!j.nextPageToken) break;
    page = j.nextPageToken;
  }
  return out;
}

async function revoke(token: string): Promise<void> {
  try {
    await fetch('https://oauth2.googleapis.com/revoke', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({ token }),
    });
  } catch {
    // Google unreachable: the row is still deleted, so the token is never used again
  }
}

Deno.serve(async (req: Request): Promise<Response> => {
  const h = cors(req.headers.get('origin') ?? '');
  const json = (body: Json, status = 200) =>
    new Response(JSON.stringify(body), { status, headers: Object.assign({ 'Content-Type': 'application/json', 'Cache-Control': 'no-store' }, h) });
  if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: h });
  if (req.method !== 'GET' && req.method !== 'POST') return json({ error: 'method_not_allowed' }, 405);
  if (!SUPA || !SECRET) return json({ error: 'server_not_configured', message: 'Supabase keys are missing in this function.' }, 500);
  if (!env('GOOGLE_CLIENT_ID') || !env('GOOGLE_CLIENT_SECRET')) {
    return json({ error: 'server_not_configured', message: 'Set GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET in the function secrets.' }, 500);
  }
  try {
    const uid = await verifyUser(req.headers.get('authorization'));
    if (!uid) return json({ error: 'not_signed_in', message: 'Sign in again.' }, 401);

    const url = new URL(req.url);
    let body: Json = {};
    if (req.method === 'POST') body = await req.json().catch(() => ({})) as Json;
    const last = url.pathname.split('/').filter(Boolean).pop() ?? '';
    const action = ['connect', 'events', 'disconnect'].includes(last) ? last : String(body.action ?? url.searchParams.get('action') ?? '');
    const arg = (k: string) => url.searchParams.get(k) ?? (typeof body[k] === 'string' ? body[k] as string : null);

    if (action === 'connect') {
      if (req.method !== 'POST') return json({ error: 'method_not_allowed' }, 405);
      const token = body.refresh_token;
      if (typeof token !== 'string' || token.length < 10 || token.length > 2048) return json({ error: 'bad_request', message: 'refresh_token missing' }, 400);
      const g = await googleAccess(token);
      if (g instanceof Reconnect) return json({ status: 'reconnect', reason: g.reason });
      if (!canRead(g.scope)) return json({ status: 'reconnect', reason: 'scope' }); // the calendar box was not ticked
      await putToken(uid, token);
      return json({ status: 'ok' });
    }

    if (action === 'events') {
      const now = new Date();
      const from = isoOr(arg('from'), new Date(now.getTime() - 864e5));
      let to = isoOr(arg('to'), new Date(now.getTime() + 15 * 864e5));
      if (to <= from) return json({ error: 'bad_request', message: 'to must be after from' }, 400);
      if (to.getTime() - from.getTime() > MAX_DAYS * 864e5) to = new Date(from.getTime() + MAX_DAYS * 864e5);
      const token = await getToken(uid);
      if (!token) return json({ status: 'none' });
      const g = await googleAccess(token);
      if (g instanceof Reconnect) return json({ status: 'reconnect', reason: g.reason });
      const events = await listEvents(g.token, from, to);
      if (events instanceof Reconnect) return json({ status: 'reconnect', reason: events.reason });
      return json({ status: 'ok', from: from.toISOString(), to: to.toISOString(), events });
    }

    if (action === 'disconnect') {
      if (req.method !== 'POST') return json({ error: 'method_not_allowed' }, 405);
      const token = await getToken(uid);
      if (token) await revoke(token);
      await dropToken(uid);
      return json({ status: 'none' });
    }

    return json({ error: 'unknown_action', message: 'Use connect, events or disconnect.' }, 404);
  } catch (e) {
    const msg = e instanceof Error ? e.message : String(e);
    const human: Record<string, string> = {
      google_client_config: 'GOOGLE_CLIENT_ID or GOOGLE_CLIENT_SECRET is wrong.',
      calendar_api_disabled: 'The Google Calendar API is not enabled in the Google Cloud project.',
    };
    console.error('gcal error', msg);
    return json({ error: msg, message: human[msg] ?? 'Google Calendar is not reachable right now.' }, msg in human ? 500 : 502);
  }
});
