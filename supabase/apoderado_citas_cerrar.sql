-- Citas a apoderados: cerrar y archivar (mejora 81d067dd, deuda LH, 2026-12-02).
-- Una cita se cierra sin atender (ya no hace falta) o después de atenderla; al cerrarla sale de la lista
-- y queda en el Archivo. cerrada_en = cuándo se cerró (null = abierta). El estado dice si se atendió.
alter table apoderado_citas add column if not exists cerrada_en timestamptz;

-- Las atendidas de hace más de 30 días ya no se veían: quedan cerradas (en el Archivo).
update apoderado_citas set cerrada_en = atendido_en
 where estado = 'atendido' and cerrada_en is null and atendido_en < now() - interval '30 days';
