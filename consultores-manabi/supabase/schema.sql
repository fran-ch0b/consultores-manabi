-- Consultores Manabí — esquema mínimo para auth + comentarios en tiempo real
-- Ejecutar en el SQL Editor de Supabase

create extension if not exists "pgcrypto";

create table if not exists public.profiles (
  id uuid primary key default gen_random_uuid(),
  email text unique not null,
  password_hash text not null,
  role text not null check (role in ('admin', 'provisional')),
  provisional_expires_at timestamptz,
  created_at timestamptz not null default now()
);

create table if not exists public.comments (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.profiles (id) on delete set null,
  display_name text not null,
  content text not null,
  created_at timestamptz not null default now()
);

create index if not exists comments_created_at_idx on public.comments (created_at desc);

alter table public.comments replica identity full;

alter publication supabase_realtime add table public.comments;

alter table public.profiles enable row level security;
alter table public.comments enable row level security;

-- Solo el servicio (service role) accede a profiles desde el backend Next.js
create policy "deny all profiles anon" on public.profiles for all using (false);

-- Lectura pública de comentarios; escritura vía API con service role (recomendado)
-- Si deseas insert directo desde el cliente autenticado con Supabase Auth, ajusta políticas aquí.
create policy "read comments" on public.comments for select using (true);
create policy "deny insert comments anon" on public.comments for insert with check (false);

-- Crear primer administrador (ejecutar una sola vez, reemplaza email y hash bcrypt real)
-- insert into public.profiles (email, password_hash, role, provisional_expires_at)
-- values ('admin@tudominio.com', '$2a$12$REEMPLAZA_CON_HASH_BCRYPT', 'admin', null);
