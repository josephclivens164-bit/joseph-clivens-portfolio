-- Exécuter dans Supabase > SQL Editor.
-- Créer d'abord votre compte administrateur dans Supabase Authentication > Users.
create extension if not exists pgcrypto;

create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  category text not null default 'Autre',
  description text default '',
  image_url text,
  project_url text,
  published boolean not null default false,
  created_at timestamptz not null default now()
);

alter table public.projects enable row level security;

-- Lecture publique uniquement des projets publiés.
create policy "Public can read published projects"
on public.projects for select
to anon, authenticated
using (published = true);

-- Utilisateur authentifié peut gérer ses projets.
-- IMPORTANT : pour un portfolio individuel, ne créez qu'un seul compte admin.
create policy "Authenticated admin can insert projects"
on public.projects for insert to authenticated
with check (auth.uid() is not null);

create policy "Authenticated admin can update projects"
on public.projects for update to authenticated
using (auth.uid() is not null)
with check (auth.uid() is not null);

create policy "Authenticated admin can delete projects"
on public.projects for delete to authenticated
using (auth.uid() is not null);

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('portfolio-images','portfolio-images',true,5242880,array['image/jpeg','image/png','image/webp'])
on conflict (id) do nothing;

create policy "Public can view portfolio images"
on storage.objects for select
to anon, authenticated
using (bucket_id = 'portfolio-images');

create policy "Authenticated admin can upload portfolio images"
on storage.objects for insert
to authenticated
with check (bucket_id = 'portfolio-images');

create policy "Authenticated admin can delete portfolio images"
on storage.objects for delete
to authenticated
using (bucket_id = 'portfolio-images');

-- Après création du compte admin, désactivez les inscriptions publiques :
-- Supabase Dashboard > Authentication > Settings > désactiver "Allow new users to sign up".
