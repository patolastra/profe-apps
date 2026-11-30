-- 📅 Calendario del Dashboard (deuda JZ, 2026-11-30): eventos con fecha.
--   tipo: evaluacion · actividad · feriado · licencia · administrativo · otro
--   feriado, licencia y administrativo = días sin clases (todo el colegio, sin curso).
--   contexto_id null = todo el colegio. fecha_fin null = un solo día.
-- Las evaluaciones del Libro NO se copian aquí: el calendario las lee de libro_evaluaciones.
create table if not exists calendario_eventos (
  id uuid primary key default gen_random_uuid(),
  tipo text not null default 'actividad'
    check (tipo in ('evaluacion', 'actividad', 'feriado', 'licencia', 'administrativo', 'otro')),
  titulo text not null default '',
  fecha date not null,
  fecha_fin date,
  contexto_id uuid references contextos(id),
  nota text not null default '',
  created_at timestamptz default now(),
  updated_at timestamptz default now(),
  check (fecha_fin is null or fecha_fin >= fecha)
);
create index if not exists idx_calendario_eventos_fecha on calendario_eventos (fecha);
alter table calendario_eventos enable row level security;
create policy "acceso_total" on calendario_eventos for all using (true) with check (true);

-- Al instante en los equipos abiertos (si falla porque ya está, no importa).
alter publication supabase_realtime add table calendario_eventos;
