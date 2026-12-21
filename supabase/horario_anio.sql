-- 📅 Un horario por año (deuda OK, 2026-12-21, aprobado por el PO).
-- Suma el año a cada fila del horario (lo que existe queda como 2026) y permite el viernes. El traspaso de pendientes
-- del jueves usa el horario del año de cada fecha; un año sin semana armada usa la del último anterior que la tenga.
-- No borra ni cambia ninguna clase. Re-ejecutable.

BEGIN;

ALTER TABLE horario ADD COLUMN IF NOT EXISTS anio SMALLINT NOT NULL DEFAULT 2026;
ALTER TABLE horario ALTER COLUMN anio DROP DEFAULT;
ALTER TABLE horario DROP CONSTRAINT IF EXISTS horario_dia_semana_check;
ALTER TABLE horario ADD CONSTRAINT horario_dia_semana_check CHECK (dia_semana BETWEEN 0 AND 4);
CREATE UNIQUE INDEX IF NOT EXISTS ux_horario_anio_dia_ctx ON horario (anio, dia_semana, contexto_id);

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
        -- del Calendario (feriado y licencia) de ese curso. El administrativo NO se salta: esa clase la hace
        -- un colega con la planificación del profe (deuda KG).
        SELECT min(p_cierre + k) INTO v_fecha
          FROM generate_series(1, 42) AS k
          JOIN horario h ON h.contexto_id = r.contexto_id
                        AND h.activo
                        AND h.anio = (SELECT max(x.anio) FROM horario x
                                       WHERE x.activo AND x.anio <= extract(year FROM (p_cierre + k)))
                        AND h.dia_semana = extract(isodow FROM (p_cierre + k))::int - 1
         WHERE NOT EXISTS (
                SELECT 1 FROM calendario_eventos e
                 WHERE e.tipo IN ('feriado', 'licencia')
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

NOTIFY pgrst, 'reload schema';

COMMIT;

-- Comprobar: una fila por año, 2026 con las mismas clases de antes.
SELECT anio, count(*) AS clases FROM horario GROUP BY anio ORDER BY anio;
