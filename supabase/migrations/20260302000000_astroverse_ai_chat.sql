-- Private AstroVerse AI conversation history.
create table if not exists public.ai_chat_sessions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  title text not null default 'New cosmic conversation' check (char_length(title) between 1 and 120),
  page_context text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (id, user_id)
);

create table if not exists public.ai_chat_messages (
  id uuid primary key default gen_random_uuid(),
  conversation_id uuid not null,
  user_id uuid not null,
  role text not null check (role in ('user', 'assistant')),
  content text not null check (char_length(content) between 1 and 12000),
  created_at timestamptz not null default now(),
  constraint ai_chat_messages_session_owner_fk
    foreign key (conversation_id, user_id)
    references public.ai_chat_sessions(id, user_id)
    on delete cascade
);

create index if not exists ai_chat_sessions_user_updated_idx
  on public.ai_chat_sessions (user_id, updated_at desc);
create index if not exists ai_chat_messages_conversation_created_idx
  on public.ai_chat_messages (conversation_id, created_at);
create index if not exists ai_chat_messages_user_idx
  on public.ai_chat_messages (user_id);

alter table public.ai_chat_sessions enable row level security;
alter table public.ai_chat_messages enable row level security;

create policy "ai_chat_sessions_select_own" on public.ai_chat_sessions
  for select using ((select auth.uid()) = user_id);
create policy "ai_chat_sessions_insert_own" on public.ai_chat_sessions
  for insert with check ((select auth.uid()) = user_id);
create policy "ai_chat_sessions_update_own" on public.ai_chat_sessions
  for update using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "ai_chat_sessions_delete_own" on public.ai_chat_sessions
  for delete using ((select auth.uid()) = user_id);

create policy "ai_chat_messages_select_own" on public.ai_chat_messages
  for select using ((select auth.uid()) = user_id);
create policy "ai_chat_messages_insert_own" on public.ai_chat_messages
  for insert with check ((select auth.uid()) = user_id);
create policy "ai_chat_messages_delete_own" on public.ai_chat_messages
  for delete using ((select auth.uid()) = user_id);

grant select, insert, update, delete on public.ai_chat_sessions, public.ai_chat_messages to authenticated;
