-- 🌱 Evaluación docente (deuda NZ, 2026-12-17).
-- Lo que el profe escribe para su Portafolio y su prueba. Hoy: reflexiones. `tipo` y `datos` dejan listo
-- el lugar para los temas y los problemas de la prueba, sin tener que cambiar la tabla después.
-- El contenido es TEXTO del editor por bloques (comun/editor-bloques.js).
-- Solo con la cuenta del profe (deuda NT). Aditiva y se puede correr dos veces.
create table if not exists public.evaluacion_docente (
  id          uuid primary key default gen_random_uuid(),
  tipo        text not null default 'reflexion',
  fecha       date not null default current_date,
  titulo      text not null default '',
  contenido   text not null default '',
  partes      text[] not null default '{}',      -- partes del Portafolio a las que sirve
  datos       jsonb not null default '{}',
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);
create index if not exists evaluacion_docente_fecha on public.evaluacion_docente (tipo, fecha desc, created_at desc);

alter table public.evaluacion_docente enable row level security;
do $$ begin
  create policy profe on public.evaluacion_docente for all to authenticated
    using ((select public.es_profe())) with check ((select public.es_profe()));
exception when duplicate_object then null;
end $$;

-- Al instante entre equipos.
do $$ begin
  alter publication supabase_realtime add table public.evaluacion_docente;
exception when duplicate_object then null;
end $$;
