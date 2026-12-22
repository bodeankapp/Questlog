# Google Calendar: the last setup steps

Do these after the Google OAuth client and the Google provider in Supabase are set up. It takes about 10 minutes.
Afterwards, players tap **Connect Google Calendar**, pick their Google account, tap **Allow**, and their events show up in the app and stay up to date on their own.

You need two browser tabs:

- **Supabase**: https://supabase.com/dashboard/project/ukwxqihiqmypoqsurgzc
- **Google Cloud**: https://console.cloud.google.com (the project with your OAuth client)

---

## Step 0. Quick check of what you already did (2 minutes)

In **Google Cloud**:

1. Search bar at the top: type **Google Calendar API** and open it. If you see a blue **Enable** button, click it. If you see **Manage** or **API Enabled**, it's already on.
2. Left menu: **Google Auth Platform** › **Clients** › your web client. Under **Authorized redirect URIs** this must be listed exactly:
   `https://ukwxqihiqmypoqsurgzc.supabase.co/auth/v1/callback`
3. Left menu: **Data Access**. The list of scopes must include **`.../auth/calendar.events.readonly`**. If it's missing: **Add or remove scopes**, search for `calendar.events.readonly`, tick it, click **Update**, then **Save**.
4. Left menu: **Audience**. While the app is in **Testing**, only the Google accounts listed under **Test users** can connect. Add your own account and every tester's account (**+ Add users**).

In **Supabase**:

5. Left menu: **Authentication** › **Sign In / Providers**. **Google** must be switched on, with your Client ID and Client Secret filled in.
6. On the same page, under the sign-up settings, **Allow manual linking** must be on. This lets players who signed up with email add Google to the same account, so their progress stays where it is.

---

## Step 1. Allow the app's return addresses

After signing in with Google, Supabase sends the player back to the app. It only does that for addresses on this list.

1. **Supabase** › left menu **Authentication** › **URL Configuration**.
2. Under **Redirect URLs**, click **Add URL**, paste the line below and click **Save URLs**:
   `https://bodeankapp.github.io/Questlog/**`
3. Click **Add URL** again, paste the line below and click **Save URLs**:
   `app.lifequestlog://auth-callback`
   (This one is for the Android app. It comes back from the phone's browser through this link.)

---

## Step 2. Make the table that holds the Google connection

1. **Supabase** › left menu **SQL Editor** › **+ New query**.
2. Open `supabase/google_tokens.sql` from this repository on GitHub, click the **Copy raw file** button, and paste everything into the editor.
3. Click **Run** (bottom right). You should see **Success. No rows returned**.

Running it again later is safe. The table is closed to the app: only the function from step 3 can read it.

---

## Step 3. Create the function

1. **Supabase** › left menu **Edge Functions** › **Deploy a new function** › **Via Editor**.
2. Name it exactly: `gcal` (lowercase, nothing else).
3. Delete the example code in the editor.
4. Open `supabase/functions/gcal/index.ts` on GitHub, click **Copy raw file**, and paste it into the editor.
5. Click **Deploy function** and wait for it to finish.
6. **Turn OFF "Verify JWT".** Open the **gcal** function › **Details** (or **Settings**) › find the switch called **Verify JWT with legacy secret** (on some screens: **Enforce JWT verification**) › switch it **off** › **Save changes**.

   Why off: the function checks the player's sign-in itself, on every call, with Supabase Auth. The platform's own check only understands the old key type, and this app uses the new publishable key, so leaving it on would block every player.

---

## Step 4. Give the function the Google keys

1. In **Google Cloud** › **Google Auth Platform** › **Clients** › your web client, copy the **Client ID**. Copy the **Client secret** too (if it's hidden, use the copy icon next to it).
2. **Supabase** › left menu **Edge Functions** › **Secrets**.
3. Add two secrets. For each one: type the **Name**, paste the **Value**, and click **Save** (or **Add another**, then **Save**):

   | Name | Value |
   |---|---|
   | `GOOGLE_CLIENT_ID` | the Client ID (ends in `.apps.googleusercontent.com`) |
   | `GOOGLE_CLIENT_SECRET` | the Client secret (starts with `GOCSPX-`) |

These are the same two values you entered in the Google provider in step 0.5. They live only in Supabase, never in the app or on GitHub.

---

## Step 5. Try it

**On the web:**

1. Open https://bodeankapp.github.io/Questlog/ and sign in as usual.
2. Home › **Events today** › **Connect Google Calendar**.
3. Pick your Google account. While the app is in Testing, Google shows "Google hasn't verified this app": click **Continue**.
4. On the permission screen, **tick the box for seeing your calendar events**, then click **Continue** or **Allow**.
5. You're back in the app. Your Google events show with a small **Google** tag. **More › Settings › Account** now says **Google Calendar: Connected as you@gmail.com · Disconnect**.

**On Android:** the app needs the new APK once, because it now uses the phone's browser for Google sign-in. After this change is pushed, wait for the **Build Android APK** run to finish on GitHub. Open the app, tap **New version ready**, and install it over the old one (your progress stays). Then do steps 2 to 5 above inside the app. Google opens in the phone's browser and sends you back to the app by itself.

**Optional check:** on GitHub › **Actions** › **Check online accounts** › **Run workflow**. In the run, look for three green "OK" notes: Google sign-in is on, google_tokens is closed to the app, and the gcal function is deployed.

---

## If something goes wrong

| What you see | What to do |
|---|---|
| Google says **Error 400: redirect_uri_mismatch** | Step 0.2: the callback address in the Google client must match exactly. |
| You land back on the app, but it isn't connected, or it opens the GitHub page without the app | Step 1: a return address is missing or has a typo. |
| "Linking Google is not switched on for this app yet" | Step 0.6: turn on **Allow manual linking**. |
| "Google Calendar is not connected: tick the box…" | On Google's permission screen, the calendar box was left unticked. Connect again and tick it. |
| Settings › Account shows **Google sign-in expired · Reconnect** about once a week | This is expected while the Google app is in **Testing**: Google ends the access after 7 days. Tap **Reconnect** (one tap, then Allow). It stops once the app is published in Google (**Audience** › **Publish app**). Calendar access counts as a sensitive scope, so Google will ask to verify the app first. |
| "Install the newest version of the app first" (Android) | Install the new APK (see step 5, Android). |
| Connect does nothing on the web, or shows "not reachable" | Edge Functions › **gcal** › **Logs** shows the reason. "GOOGLE_CLIENT_ID or GOOGLE_CLIENT_SECRET is wrong" means step 4. "Google Calendar API is not enabled" means step 0.1. A 401 on every call means step 3.6 (Verify JWT is still on). |

**What the app can and can't see:** only the titles, times and locations of events in the player's main Google calendar, from yesterday to two weeks ahead. It can't see descriptions or guests, and it can never change anything in Google Calendar. **Disconnect** (Settings › Account) removes Google's access and the events.
