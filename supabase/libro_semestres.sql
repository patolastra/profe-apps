-- 📒 Semestres del año del Libro (deuda LB, 2026-12-02): inicio y término de cada semestre.
-- Entre el término del 1er y el inicio del 2º quedan las vacaciones de invierno.
-- Una evaluación es del 1er semestre si su fecha es anterior a s2_inicio; si no, del 2º.
-- Re-ejecutable.
alter table libro_anios add column if not exists s1_inicio date;
alter table libro_anios add column if not exists s1_fin    date;
alter table libro_anios add column if not exists s2_inicio date;
alter table libro_anios add column if not exists s2_fin    date;
