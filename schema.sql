-- Esquema inicial de referencia para backend. No ejecutar en producción sin revisión.
-- Los registros se desactivan (soft delete) para conservar actas y votos históricos.
create table if not exists public.parties (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  code text not null unique,
  active boolean not null default true,
  created_at timestamptz not null default now()
);
create table if not exists public.deputies (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  deputy_number text not null unique,
  party_id uuid references public.parties(id),
  pin_hash text not null,
  active boolean not null default true,
  created_at timestamptz not null default now()
);
-- Recomendación: autenticar al administrador en el servidor y validar sus permisos
-- antes de permitir INSERT/UPDATE/soft-delete. Nunca guardar PIN en texto plano
-- ni exponer claves service_role en el navegador.
