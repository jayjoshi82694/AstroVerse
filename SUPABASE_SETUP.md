# AstroVerse Supabase setup

1. In the connected Supabase project, open **SQL Editor → New query**.
2. Paste and run `supabase/migrations/20260301000000_astroverse_user_data.sql`.
   Then run `supabase/migrations/20260302000000_astroverse_ai_chat.sql` for private AI chat history.
3. Open **Authentication → URL Configuration**:
   - Set the production Site URL.
   - Add the local/Make preview URL and production URLs as Redirect URLs.
   - Password recovery redirects to `/reset-password`.
4. Open **Authentication → Providers → Email** and choose whether new users must confirm email. For production, keep confirmation enabled and configure an SMTP provider.
5. Verify that all seven public tables show RLS as enabled. Do not add a service-role key to frontend code or any `VITE_` variable.

The browser client uses only the generated project ID and public anonymous key in `utils/supabase/info.tsx`. The anonymous key is designed for client use; table access is constrained by the authenticated JWT and the migration’s RLS policies. The service-role key remains server-only in Supabase.

## RLS verification

Create two test accounts. Add progress/bookmarks while signed in as account A, then sign in as account B and confirm A’s rows are not returned. In SQL Editor, policies can also be reviewed under **Database → Tables → Policies**.

No Storage bucket is created because AstroVerse currently does not upload user files. If uploads are added later, use a private bucket and ownership-based `storage.objects` policies.

## AstroVerse AI

`APP_OPENAI_API_KEY` is stored as a Supabase Edge Function secret and is read only by `supabase/functions/server/index.tsx`. After changing the server function, deploy it again from **Make settings**. The AI endpoint will return 404 until that deployment completes. Never place this key in `VITE_` variables or frontend source.

After deployment, verify:

1. `/make-server-e09e5f70/health` returns `{"status":"ok"}`.
2. Open AstroVerse AI, ask a question, and confirm a real model response appears.
3. Sign in, send a second follow-up, refresh, and confirm both messages restore.
4. Clear the chat and confirm the session and its messages are deleted.
5. Sign in as a different test user and confirm the first user’s sessions are not visible.
