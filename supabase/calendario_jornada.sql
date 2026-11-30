-- 📅 Calendario, mejoras del PO (deuda KB, 2026-11-30): media jornada.
--   jornada: 'completa' | 'manana' | 'tarde' (licencia y día administrativo)
--   clases:  los cursos que no tienen clase ese día (null = todos). Con media jornada se marcan a mano
--            (el horario aún no tiene horas; cuando el horario anual sea configurable, se calculará solo).
-- Re-ejecutable. Requiere supabase/calendario_eventos.sql y supabase/calendario_cierre.sql (ya corridos).
alter table calendario_eventos add column if not exists jornada text not null default 'completa';
alter table calendario_eventos add column if not exists clases uuid[];
do $$ begin
  alter table calendario_eventos add constraint calendario_eventos_jornada_chk check (jornada in ('completa', 'manana', 'tarde'));
exception when duplicate_object then null; end $$;

-- Traspaso del jueves: un día sin clases cuenta solo para los cursos que no tienen clase ese día.
CREATE OR REPLACE FUNCTION public.pendientes_cierre_aplicar(p_cierre DATE, p_ids UUID[] DEFAULT NULL)
RETURNS JSONB LANGUAGE plpgsql AS $$
DECLARE
    r        RECORD;
    v_fecha  DATE;
    v_sid    UUID;
    v_mov    INTEGER := 0;
    v_sinh   INTEGER := 0;
BEGIN
    IF p_ids IS NULL THEN
        INSERT INTO pendientes_cierres (fecha) VALUES (p_cierre)
        ON CONFLICT (fecha) DO NOTHING;
        IF NOT FOUND THEN
            RETURN jsonb_build_object('cierre', p_cierre, 'ya_ejecutado', true);
        END IF;
    END IF;

    FOR r IN
        SELECT p.id, p.contexto_id
          FROM pendientes p
          JOIN sesiones s ON s.id = p.sesion_id
         WHERE p.categoria = 'tarea_proxima'
           AND p.estado    = 'activo'
           AND p.padre_id IS NULL
           AND btrim(p.texto) <> ''
           AND s.fecha    <= p_cierre
           AND (p.ultimo_cierre IS NULL OR p.ultimo_cierre < p_cierre)
           AND (p_ids IS NULL OR p.id = ANY (p_ids))
         ORDER BY p.created_at
           FOR UPDATE OF p
    LOOP
        -- La primera clase real después del jueves: hasta 6 semanas, saltando los días sin clases
        -- del Calendario (feriado, licencia, administrativo) de ese curso.
        SELECT min(p_cierre + k) INTO v_fecha
          FROM generate_series(1, 42) AS k
          JOIN horario h ON h.contexto_id = r.contexto_id
                        AND h.activo
                        AND h.dia_semana = extract(isodow FROM (p_cierre + k))::int - 1
         WHERE NOT EXISTS (
                SELECT 1 FROM calendario_eventos e
                 WHERE e.tipo IN ('feriado', 'licencia', 'administrativo')
                   AND (p_cierre + k) BETWEEN e.fecha AND COALESCE(e.fecha_fin, e.fecha)
                   AND (e.clases IS NULL OR r.contexto_id = ANY (e.clases)));

        IF v_fecha IS NULL THEN
            v_sinh := v_sinh + 1;
            CONTINUE;
        END IF;

        INSERT INTO sesiones (contexto_id, fecha) VALUES (r.contexto_id, v_fecha)
        ON CONFLICT (contexto_id, fecha) DO NOTHING;
        SELECT id INTO v_sid FROM sesiones
         WHERE contexto_id = r.contexto_id AND fecha = v_fecha;

        UPDATE pendientes
           SET sesion_id         = v_sid,
               semanas_pendiente = semanas_pendiente + 1,
               ultimo_cierre     = p_cierre
         WHERE id = r.id AND estado = 'activo';
        IF FOUND THEN
            v_mov := v_mov + 1;
            UPDATE pendientes SET sesion_id = v_sid WHERE padre_id = r.id;
        END IF;
    END LOOP;

    IF p_ids IS NULL THEN
        UPDATE pendientes_cierres SET movidos = v_mov, sin_horario = v_sinh
         WHERE fecha = p_cierre;
    END IF;
    RETURN jsonb_build_object('cierre', p_cierre, 'movidos', v_mov, 'sin_horario', v_sinh);
END $$;
