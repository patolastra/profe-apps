-- Cursos, talleres y escuelas de cada año (deuda OK, etapa 2, 2026-12-21).
-- · contextos gana su nombre visible e ícono (antes vivían solo en supabase/contextos.js), su nivel
--   (PK, K, B1…B8, M1…M4) y su paralelo (A, B…). El nombre técnico (contextos.nombre) no cambia nunca.
-- · escuelas: nombre, sigla y color. escuela_anios: las escuelas de cada año.
-- · contexto_anios: los cursos y talleres de cada año, con su escuela y si es la jefatura.
-- · 2026 queda con los cursos de hoy y la escuela actual. Se puede correr más de una vez.
BEGIN;

ALTER TABLE public.contextos ADD COLUMN IF NOT EXISTS icono    text;
ALTER TABLE public.contextos ADD COLUMN IF NOT EXISTS label    text;
ALTER TABLE public.contextos ADD COLUMN IF NOT EXISTS nivel    text;
ALTER TABLE public.contextos ADD COLUMN IF NOT EXISTS paralelo text;

-- Los 15 de hoy, tal cual se ven (solo si todavía no tienen nombre visible).
UPDATE public.contextos c SET icono = v.icono, label = v.label, nivel = COALESCE(c.nivel, v.nivel)
FROM (VALUES
    ('PRIMERO', '1️⃣', 'Primero', 'B1'), ('SEGUNDO', '2️⃣', 'Segundo', 'B2'), ('TERCERO', '3️⃣', 'Tercero', 'B3'),
    ('CUARTO', '4️⃣', 'Cuarto', 'B4'), ('QUINTO', '5️⃣', 'Quinto', 'B5'), ('SEXTO', '6️⃣', 'Sexto', 'B6'),
    ('SEPTIMO', '7️⃣', 'Séptimo', 'B7'), ('OCTAVO', '8️⃣', 'Octavo', 'B8'),
    ('CUERDAS', '🎸', 'Taller de Cuerdas', NULL), ('CASTIGADAS', '🏅', 'Castigadas', NULL),
    ('KIDS CASTIGADAS', '👧', 'Kids Castigadas', NULL), ('RECREO', '🪁', 'Recreo Entretenido', NULL),
    ('ENLACE', '💻', 'Enlaces', NULL), ('ORIENTACIÓN', '🧭', 'Orientación', NULL), ('GENERAL', '💼', 'General', NULL)
) AS v(nombre, icono, label, nivel)
WHERE c.nombre = v.nombre AND c.label IS NULL;

CREATE TABLE IF NOT EXISTS public.escuelas (
    id         uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    nombre     text NOT NULL,
    sigla      text NOT NULL,
    color      text NOT NULL DEFAULT '#378ADD',
    created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.escuela_anios (
    anio       smallint NOT NULL,
    escuela_id uuid NOT NULL REFERENCES public.escuelas(id) ON DELETE CASCADE,
    PRIMARY KEY (anio, escuela_id)
);

CREATE TABLE IF NOT EXISTS public.contexto_anios (
    anio        smallint NOT NULL,
    contexto_id uuid NOT NULL REFERENCES public.contextos(id) ON DELETE CASCADE,
    escuela_id  uuid REFERENCES public.escuelas(id) ON DELETE SET NULL,
    jefatura    boolean NOT NULL DEFAULT false,
    PRIMARY KEY (anio, contexto_id)
);

-- 2026: la escuela actual y los cursos de hoy (sin General, que está siempre).
INSERT INTO public.escuelas (nombre, sigla)
SELECT 'Escuela N°325', 'E325' WHERE NOT EXISTS (SELECT 1 FROM public.escuelas);

INSERT INTO public.escuela_anios (anio, escuela_id)
SELECT 2026, id FROM public.escuelas ORDER BY created_at LIMIT 1
ON CONFLICT DO NOTHING;

INSERT INTO public.contexto_anios (anio, contexto_id, escuela_id, jefatura)
SELECT 2026, c.id, (SELECT id FROM public.escuelas ORDER BY created_at LIMIT 1), c.nombre = 'OCTAVO'
FROM public.contextos c
WHERE c.activo IS NOT FALSE AND c.nombre <> 'GENERAL'
ON CONFLICT DO NOTHING;

-- Solo con la cuenta del profe, como toda tabla.
ALTER TABLE public.escuelas       ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.escuela_anios  ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.contexto_anios ENABLE ROW LEVEL SECURITY;
DO $$ BEGIN
    CREATE POLICY profe ON public.escuelas FOR ALL TO authenticated
        USING ((SELECT public.es_profe())) WITH CHECK ((SELECT public.es_profe()));
EXCEPTION WHEN duplicate_object THEN NULL; END $$;
DO $$ BEGIN
    CREATE POLICY profe ON public.escuela_anios FOR ALL TO authenticated
        USING ((SELECT public.es_profe())) WITH CHECK ((SELECT public.es_profe()));
EXCEPTION WHEN duplicate_object THEN NULL; END $$;
DO $$ BEGIN
    CREATE POLICY profe ON public.contexto_anios FOR ALL TO authenticated
        USING ((SELECT public.es_profe())) WITH CHECK ((SELECT public.es_profe()));
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

NOTIFY pgrst, 'reload schema';
COMMIT;

-- Comprobar: 15 con nombre visible, 1 escuela, 14 cursos en 2026 (uno con jefatura).
SELECT (SELECT count(*) FROM public.contextos WHERE label IS NOT NULL) AS con_nombre,
       (SELECT count(*) FROM public.escuelas) AS escuelas,
       (SELECT count(*) FROM public.contexto_anios WHERE anio = 2026) AS cursos_2026,
       (SELECT count(*) FROM public.contexto_anios WHERE anio = 2026 AND jefatura) AS jefaturas;
