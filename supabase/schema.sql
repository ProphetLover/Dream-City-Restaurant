-- 1. Create tables for Dream City Restaurant
create table if not exists categories (
  id text primary key,
  slug text unique not null,
  name_ar text not null,
  name_en text not null
);

create table if not exists menu_items (
  id bigint primary key,
  name_ar text not null,
  name_en text not null,
  price numeric not null,
  category text references categories(slug),
  badge text,
  desc_ar text,
  desc_en text,
  img_url text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

create table if not exists offers (
  id bigint primary key,
  discount text not null,
  title_ar text not null,
  title_en text not null,
  sub_ar text,
  sub_en text,
  img_url text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

create table if not exists gallery (
  id bigint primary key,
  src text not null,
  caption_ar text,
  caption_en text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

create table if not exists settings (
  key text primary key,
  value text not null
);

-- 2. Enable Row Level Security (RLS)
alter table categories enable row level security;
alter table menu_items enable row level security;
alter table offers enable row level security;
alter table gallery enable row level security;
alter table settings enable row level security;

-- 3. Security Policies

-- Public: SELECT only
create policy "Public read categories" on categories for select using (true);
create policy "Public read menu_items" on menu_items for select using (true);
create policy "Public read offers" on offers for select using (true);
create policy "Public read gallery" on gallery for select using (true);
create policy "Public read settings" on settings for select using (true);

-- Authenticated: INSERT, UPDATE, DELETE (and SELECT)
create policy "Authenticated insert categories" on categories for insert with check (auth.role() = 'authenticated');
create policy "Authenticated update categories" on categories for update using (auth.role() = 'authenticated');
create policy "Authenticated delete categories" on categories for delete using (auth.role() = 'authenticated');

create policy "Authenticated insert menu_items" on menu_items for insert with check (auth.role() = 'authenticated');
create policy "Authenticated update menu_items" on menu_items for update using (auth.role() = 'authenticated');
create policy "Authenticated delete menu_items" on menu_items for delete using (auth.role() = 'authenticated');

create policy "Authenticated insert offers" on offers for insert with check (auth.role() = 'authenticated');
create policy "Authenticated update offers" on offers for update using (auth.role() = 'authenticated');
create policy "Authenticated delete offers" on offers for delete using (auth.role() = 'authenticated');

create policy "Authenticated insert gallery" on gallery for insert with check (auth.role() = 'authenticated');
create policy "Authenticated update gallery" on gallery for update using (auth.role() = 'authenticated');
create policy "Authenticated delete gallery" on gallery for delete using (auth.role() = 'authenticated');

create policy "Authenticated insert settings" on settings for insert with check (auth.role() = 'authenticated');
create policy "Authenticated update settings" on settings for update using (auth.role() = 'authenticated');
create policy "Authenticated delete settings" on settings for delete using (auth.role() = 'authenticated');

-- 4. Storage Bucket Setup (restaurant-media)
-- Note: Run this in Supabase SQL editor or create bucket named 'restaurant-media' via Supabase dashboard / API.
insert into storage.buckets (id, name, public)
values ('restaurant-media', 'restaurant-media', true)
on conflict (id) do nothing;

-- Storage Policies for restaurant-media bucket
create policy "Public read restaurant-media"
  on storage.objects for select
  using (bucket_id = 'restaurant-media');

create policy "Authenticated insert restaurant-media"
  on storage.objects for insert
  with check (bucket_id = 'restaurant-media' and auth.role() = 'authenticated');

create policy "Authenticated update restaurant-media"
  on storage.objects for update
  using (bucket_id = 'restaurant-media' and auth.role() = 'authenticated');

create policy "Authenticated delete restaurant-media"
  on storage.objects for delete
  using (bucket_id = 'restaurant-media' and auth.role() = 'authenticated');

