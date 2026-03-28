-- Ejecuta esto en el SQL Editor de Supabase o con la CLI.
create table if not exists public.contact_submissions (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null,
  email text not null,
  company text,
  phone text,
  budget text,
  message text not null
);

alter table public.contact_submissions enable row level security;

-- Sin políticas públicas: solo el service role (server) inserta y lee.

create index if not exists contact_submissions_created_at_idx
  on public.contact_submissions (created_at desc);
