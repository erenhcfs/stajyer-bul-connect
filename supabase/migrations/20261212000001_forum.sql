-- Public, moderated discussion forum with profile-backed authors.
create table if not exists public.forum_categories (
  slug text primary key,
  name text not null,
  description text not null,
  created_at timestamptz not null default now()
);

insert into public.forum_categories (slug, name, description) values
  ('mesem', 'MESEM', 'Maaş, devamsızlık, izin ve mesleki eğitim soruları'),
  ('staj-surecleri', 'Staj Süreçleri', 'Başvuru, evrak, okul ve işletme deneyimleri'),
  ('kariyer', 'Kariyer ve CV', 'CV, mülakat, bölüm ve kariyer önerileri'),
  ('isletmeler', 'İşletmeler', 'İşletmelerin stajyer arama ve çalışma soruları')
on conflict (slug) do update set name = excluded.name, description = excluded.description;

create table if not exists public.forum_topics (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  category_slug text not null references public.forum_categories(slug),
  title text not null check (char_length(trim(title)) between 10 and 140),
  body text not null check (char_length(trim(body)) between 20 and 10000),
  author_id uuid not null references auth.users(id) on delete cascade,
  author_name text not null,
  author_avatar_url text,
  status text not null default 'pending' check (status in ('pending', 'published', 'rejected')),
  view_count bigint not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.forum_replies (
  id uuid primary key default gen_random_uuid(),
  topic_id uuid not null references public.forum_topics(id) on delete cascade,
  body text not null check (char_length(trim(body)) between 2 and 5000),
  author_id uuid not null references auth.users(id) on delete cascade,
  author_name text not null,
  author_avatar_url text,
  status text not null default 'pending' check (status in ('pending', 'published', 'rejected')),
  created_at timestamptz not null default now()
);

create index if not exists forum_topics_public_idx on public.forum_topics (status, created_at desc);
create index if not exists forum_topics_category_idx on public.forum_topics (category_slug, created_at desc);
create index if not exists forum_replies_topic_idx on public.forum_replies (topic_id, created_at);

alter table public.forum_categories enable row level security;
alter table public.forum_topics enable row level security;
alter table public.forum_replies enable row level security;

drop policy if exists forum_categories_public_read on public.forum_categories;
create policy forum_categories_public_read on public.forum_categories for select using (true);
drop policy if exists forum_topics_public_read on public.forum_topics;
create policy forum_topics_public_read on public.forum_topics for select using (status = 'published');
drop policy if exists forum_topics_auth_insert on public.forum_topics;
create policy forum_topics_auth_insert on public.forum_topics for insert to authenticated
with check (author_id = auth.uid() and status = 'pending');
drop policy if exists forum_replies_public_read on public.forum_replies;
create policy forum_replies_public_read on public.forum_replies for select using (status = 'published');
drop policy if exists forum_replies_auth_insert on public.forum_replies;
create policy forum_replies_auth_insert on public.forum_replies for insert to authenticated
with check (author_id = auth.uid() and status = 'pending');

revoke all on public.forum_categories, public.forum_topics, public.forum_replies from anon, authenticated;
grant select on public.forum_categories, public.forum_topics, public.forum_replies to anon, authenticated;
grant insert on public.forum_topics, public.forum_replies to authenticated;
