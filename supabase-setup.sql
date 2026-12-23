-- STREET FLOW DATABASE SETUP
-- Replace aung.hein3@bumail.net with the email you will use to sign in.
-- Run this entire script in Supabase -> SQL Editor.
create extension if not exists pgcrypto;

create table if not exists public.articles (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  title_mm text default '',
  category text not null default 'Hip-Hop',
  excerpt text default '',
  excerpt_mm text default '',
  body_html text default '',
  body_html_mm text default '',
  cover_url text default '',
  read_time text default '5 MIN READ',
  published boolean not null default false,
  published_at date,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.articles enable row level security;

-- Public visitors can only read published stories.
drop policy if exists "Public can read published articles" on public.articles;
create policy "Public can read published articles"
on public.articles for select using (published = true);

-- Only the designated admin email can read drafts and manage articles.
drop policy if exists "Admin can manage articles" on public.articles;
create policy "Admin can manage articles"
on public.articles for all to authenticated
using ((auth.jwt() ->> 'email') = 'aung.hein3@bumail.net')
with check ((auth.jwt() ->> 'email') = 'aung.hein3@bumail.net');

-- Public cover-image bucket. Upload/change/delete restricted to admin email.
insert into storage.buckets (id, name, public)
values ('article-covers', 'article-covers', true)
on conflict (id) do nothing;

drop policy if exists "Public can view article covers" on storage.objects;
create policy "Public can view article covers"
on storage.objects for select using (bucket_id = 'article-covers');

drop policy if exists "Admin can upload article covers" on storage.objects;
create policy "Admin can upload article covers"
on storage.objects for insert to authenticated
with check (
  bucket_id = 'article-covers'
  and (auth.jwt() ->> 'email') = 'aung.hein3@bumail.net'
);

drop policy if exists "Admin can update article covers" on storage.objects;
create policy "Admin can update article covers"
on storage.objects for update to authenticated
using (
  bucket_id = 'article-covers'
  and (auth.jwt() ->> 'email') = 'aung.hein3@bumail.net'
)
with check (
  bucket_id = 'article-covers'
  and (auth.jwt() ->> 'email') = 'aung.hein3@bumail.net'
);

drop policy if exists "Admin can delete article covers" on storage.objects;
create policy "Admin can delete article covers"
on storage.objects for delete to authenticated
using (
  bucket_id = 'article-covers'
  and (auth.jwt() ->> 'email') = 'aung.hein3@bumail.net'
);

-- IMPORTANT:
-- Create your admin user in Supabase Authentication first.
-- Disable public sign-ups after creating the admin account.
-- Replace aung.hein3@bumail.net above before running this SQL.
