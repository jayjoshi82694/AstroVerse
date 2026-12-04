-- AstroVerse private user data. Run in the connected Supabase project.
create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text check (char_length(display_name) <= 80),
  avatar_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.quiz_scores (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  quiz_slug text not null,
  score integer not null check (score >= 0),
  max_score integer not null check (max_score > 0 and score <= max_score),
  completed_at timestamptz not null default now()
);

create table if not exists public.learning_progress (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  module_slug text not null,
  completed boolean not null default false,
  percent integer not null default 0 check (percent between 0 and 100),
  updated_at timestamptz not null default now(),
  unique (user_id, module_slug)
);

create table if not exists public.bookmarks (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  resource_type text not null check (resource_type in ('planet', 'mission', 'academy', 'research')),
  resource_slug text not null,
  title text not null,
  created_at timestamptz not null default now(),
  unique (user_id, resource_type, resource_slug)
);

create table if not exists public.saved_research (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  title text not null check (char_length(title) between 1 and 180),
  source_url text,
  notes text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.book_progress (
  user_id uuid primary key references public.profiles(id) on delete cascade,
  chapter_slug text not null,
  page_index integer not null default 0 check (page_index >= 0),
  completion_percent integer not null default 0 check (completion_percent between 0 and 100),
  updated_at timestamptz not null default now()
);

create table if not exists public.book_bookmarks (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  chapter_slug text not null,
  page_index integer not null check (page_index >= 0),
  created_at timestamptz not null default now(),
  unique (user_id, chapter_slug, page_index)
);

create index if not exists quiz_scores_user_completed_idx on public.quiz_scores (user_id, completed_at desc);
create index if not exists learning_progress_user_idx on public.learning_progress (user_id);
create index if not exists bookmarks_user_created_idx on public.bookmarks (user_id, created_at desc);
create index if not exists saved_research_user_updated_idx on public.saved_research (user_id, updated_at desc);
create index if not exists book_bookmarks_user_idx on public.book_bookmarks (user_id);

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = ''
as $$
begin
  insert into public.profiles (id, display_name)
  values (new.id, coalesce(new.raw_user_meta_data ->> 'display_name', split_part(new.email, '@', 1)))
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- Backfill a profile if authentication was enabled before this migration.
insert into public.profiles (id, display_name)
select id, coalesce(raw_user_meta_data ->> 'display_name', split_part(email, '@', 1))
from auth.users
on conflict (id) do nothing;

alter table public.profiles enable row level security;
alter table public.quiz_scores enable row level security;
alter table public.learning_progress enable row level security;
alter table public.bookmarks enable row level security;
alter table public.saved_research enable row level security;
alter table public.book_progress enable row level security;
alter table public.book_bookmarks enable row level security;

create policy "profiles_select_own" on public.profiles for select using ((select auth.uid()) = id);
create policy "profiles_update_own" on public.profiles for update using ((select auth.uid()) = id) with check ((select auth.uid()) = id);

create policy "quiz_scores_select_own" on public.quiz_scores for select using ((select auth.uid()) = user_id);
create policy "quiz_scores_insert_own" on public.quiz_scores for insert with check ((select auth.uid()) = user_id);
create policy "quiz_scores_update_own" on public.quiz_scores for update using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "quiz_scores_delete_own" on public.quiz_scores for delete using ((select auth.uid()) = user_id);

create policy "learning_progress_select_own" on public.learning_progress for select using ((select auth.uid()) = user_id);
create policy "learning_progress_insert_own" on public.learning_progress for insert with check ((select auth.uid()) = user_id);
create policy "learning_progress_update_own" on public.learning_progress for update using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "learning_progress_delete_own" on public.learning_progress for delete using ((select auth.uid()) = user_id);

create policy "bookmarks_select_own" on public.bookmarks for select using ((select auth.uid()) = user_id);
create policy "bookmarks_insert_own" on public.bookmarks for insert with check ((select auth.uid()) = user_id);
create policy "bookmarks_update_own" on public.bookmarks for update using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "bookmarks_delete_own" on public.bookmarks for delete using ((select auth.uid()) = user_id);

create policy "saved_research_select_own" on public.saved_research for select using ((select auth.uid()) = user_id);
create policy "saved_research_insert_own" on public.saved_research for insert with check ((select auth.uid()) = user_id);
create policy "saved_research_update_own" on public.saved_research for update using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "saved_research_delete_own" on public.saved_research for delete using ((select auth.uid()) = user_id);

create policy "book_progress_select_own" on public.book_progress for select using ((select auth.uid()) = user_id);
create policy "book_progress_insert_own" on public.book_progress for insert with check ((select auth.uid()) = user_id);
create policy "book_progress_update_own" on public.book_progress for update using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "book_progress_delete_own" on public.book_progress for delete using ((select auth.uid()) = user_id);

create policy "book_bookmarks_select_own" on public.book_bookmarks for select using ((select auth.uid()) = user_id);
create policy "book_bookmarks_insert_own" on public.book_bookmarks for insert with check ((select auth.uid()) = user_id);
create policy "book_bookmarks_delete_own" on public.book_bookmarks for delete using ((select auth.uid()) = user_id);

grant usage on schema public to authenticated;
grant select, insert, update, delete on public.profiles, public.quiz_scores, public.learning_progress,
  public.bookmarks, public.saved_research, public.book_progress, public.book_bookmarks to authenticated;
