// ═══════════════════════════════════════════════════════════════════════
// HORARIO POR AÑO (deuda OK, 2026-12-21)
// Cada año tiene su semana (tabla horario, columna anio; supabase/horario_anio.sql). Nadie "activa" un año:
// el horario de una fecha es el de su año, así 2026 se sigue viendo como fue. Un año sin semana armada no tiene
// clases (parte en blanco); con `heredar` usa la del último año anterior: la propuesta de ⚙️ Configuración y "la próxima
// clase" de los pendientes, que sigue como el traspaso del jueves (supabase/horario_anio.sql). dia_semana: 0 = lunes … 4 = viernes.
//
//   await Horario.leer(sb, 'contextos(nombre)')  → { data, error }  todas las filas activas de todos los años, en orden
//   Horario.vigentes(filas, iso)                 → las del año que rige en esa fecha
//   Horario.delDia(filas, iso)                   → las clases de esa fecha, en orden
//   Horario.avisar() / Horario.escuchar(fn)      → otra pestaña guardó la semana (⚙️ Configuración)
// ═══════════════════════════════════════════════════════════════════════
(function () {
    const PRIMERO = 2026;                                  // las filas de antes de tener año
    const anioDe = h => Number(h.anio) || PRIMERO;
    const diaDe = iso => (new Date(iso + 'T12:00:00').getDay() + 6) % 7;

    // Siempre todas las filas: con las de un solo curso no se sabría si el año ya tiene su semana armada.
    function leer(sb, extra) {
        return sb.from('horario').select('*' + (extra ? ', ' + extra : '')).eq('activo', true).order('orden');
    }
    function vigentes(filas, iso, heredar) {
        const y = Number(String(iso).slice(0, 4));
        const anios = (filas || []).map(anioDe);
        const antes = anios.filter(a => heredar ? a <= y : a === y);
        if (!antes.length) return [];
        const rige = Math.max(...antes);
        return filas.filter(h => anioDe(h) === rige);
    }
    function delDia(filas, iso, heredar) {
        const d = diaDe(iso);
        return vigentes(filas, iso, heredar).filter(h => Number(h.dia_semana) === d).sort((a, b) => (a.orden ?? 0) - (b.orden ?? 0));
    }
    function avisar() { try { const c = new BroadcastChannel('profe-horario'); c.postMessage(1); c.close(); } catch (_) {} }
    function escuchar(fn) { try { new BroadcastChannel('profe-horario').onmessage = () => fn(); } catch (_) {} }

    window.Horario = { leer, vigentes, delDia, diaDe, anioDe, avisar, escuchar };
})();
