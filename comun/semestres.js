// ═══════════════════════════════════════════════════════════════════════
// SEMESTRES del año del Libro (deuda LB, 2026-12-02)
// Las fechas viven en libro_anios (s1_inicio, s1_fin, s2_inicio, s2_fin; supabase/libro_semestres.sql).
// Una fecha es del 1er semestre si es anterior al inicio del 2º; si no, del 2º. Entre el término
// del 1er y el inicio del 2º están las vacaciones de invierno, que se anotan en el Calendario como
// un Feriado de todo el colegio ("Vacaciones de invierno"): así se tachan las clases y los
// pendientes las saltan, como cualquier feriado.
// Promedios (DECISIÓN del PO): simple, un decimal aproximado (6,45 → 6,5); el final = promedio de
// los dos semestres; una nota pendiente no cuenta, pero se avisa.
//
//   await Semestres.cargar(sb, anioId?)   → { anioId, anio, s1_inicio, s1_fin, s2_inicio, s2_fin } | null (sin fechas)
//   Semestres.de(fecha, sem)              → 1 | 2 | 0 (sin fechas)
//   Semestres.nombre(1|2)                 → '1er semestre' | '2º semestre'
//   Semestres.promedio([notas])           → número | null
//   Semestres.resumen(filas, sem)         → { s1: { prom, n, faltan }, s2: {…}, final }   filas: [{ nota, estado_eval, fecha }]
//   Semestres.fmt(x)                      → '6,5'
//   Semestres.validar(f)                  → '' | motivo          f: { s1_inicio, s1_fin, s2_inicio, s2_fin }
//   await Semestres.guardar(sb, anioId, f) → guarda, anota las vacaciones en el Calendario y avisa a las pestañas
//   await Semestres.leerVacaciones(sb, anio, titulo) / ponerVacaciones(sb, anio, titulo, desde|null, hasta) → un período (LD)
//   Semestres.escuchar(fn)                → fn({ anioId }) cuando otra pestaña guardó (⚙️ Configuración; deuda LC)
// ═══════════════════════════════════════════════════════════════════════
(function () {
    const CLAVE = 'profe_semestres_';
    const VACACIONES = 'Vacaciones de invierno';
    let actual = null;

    const leer = k => { try { return JSON.parse(localStorage.getItem(k)); } catch (_) { return null; } };
    const escribir = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (_) {} };
    const completo = s => !!(s && s.s1_inicio && s.s1_fin && s.s2_inicio && s.s2_fin);

    async function cargar(sb, anioId) {
        try {
            let q = sb.from('libro_anios').select('*');
            if (anioId) q = q.eq('id', anioId);
            const { data, error } = await q;
            if (error) throw error;
            // Sin año pedido: el que rige hoy (pasa solo al nuevo el primer día de clases; deuda OK)
            const a = anioId ? data && data[0] : (typeof libroAnioDe === 'function' ? libroAnioDe(data) : (data || []).find(x => x.activo));
            if (!a) return null;
            const s = { anioId: a.id, anio: a.anio, s1_inicio: a.s1_inicio || null, s1_fin: a.s1_fin || null,
                        s2_inicio: a.s2_inicio || null, s2_fin: a.s2_fin || null };
            escribir(CLAVE + a.id, s);
            actual = s;
        } catch (_) {
            actual = anioId ? leer(CLAVE + anioId) : null;   // sin señal: la última copia
        }
        return completo(actual) ? actual : (actual ? { ...actual, incompleto: true } : null);
    }

    function de(fecha, sem) {
        sem = sem || actual;
        if (!completo(sem) || !fecha) return 0;
        return String(fecha).slice(0, 10) < sem.s2_inicio ? 1 : 2;
    }
    const nombre = n => n === 1 ? '1er semestre' : n === 2 ? '2º semestre' : 'Sin semestre';
    // Un decimal, la centésima 5–9 sube (como el Libro: half-up robusto ante errores de coma flotante)
    const redondear = x => Math.round((x + 1e-9) * 10) / 10;
    function promedio(notas) {
        const v = (notas || []).map(Number).filter(x => !isNaN(x));
        return v.length ? redondear(v.reduce((a, b) => a + b, 0) / v.length) : null;
    }
    function resumen(filas, sem) {
        const r = { s1: { notas: [], faltan: 0 }, s2: { notas: [], faltan: 0 } };
        (filas || []).forEach(f => {
            const s = de(f.fecha, sem);
            if (!s || f.estado_eval === 'no_aplica') return;
            const k = 's' + s;
            if (f.nota != null && f.nota !== '') r[k].notas.push(parseFloat(f.nota));
            else r[k].faltan++;
        });
        for (const k of ['s1', 's2']) { r[k].prom = promedio(r[k].notas); r[k].n = r[k].notas.length; }
        r.final = r.s1.prom != null && r.s2.prom != null ? redondear((r.s1.prom + r.s2.prom) / 2) : null;
        return r;
    }
    const fmt = x => x == null || isNaN(x) ? '' : Number(x).toFixed(1).replace('.', ',');

    // ── Escribir las fechas (⚙️ Configuración, deuda LC) ──
    const sumarDias = (iso, d) => { const t = new Date(iso + 'T12:00:00'); t.setDate(t.getDate() + d); return t.toLocaleDateString('sv'); };
    async function guardar(sb, anioId, f) {
        const { error } = await sb.from('libro_anios').update(f).eq('id', anioId);
        if (error) throw error;
        actual = { ...(actual || {}), anioId, ...f };
        escribir(CLAVE + anioId, actual);
        // Vacaciones de invierno en el Calendario: un Feriado de todo el colegio entre los dos semestres.
        const desde = sumarDias(f.s1_fin, 1), hasta = sumarDias(f.s2_inicio, -1);
        await ponerVacaciones(sb, String(f.s1_inicio).slice(0, 4), VACACIONES, desde <= hasta ? desde : null, hasta);
        avisar(anioId);
    }

    // Un período de vacaciones del año en el Calendario (Feriado de todo el colegio con ese título; LD).
    // Sin `desde` lo quita. Lee las del año con: await Semestres.leerVacaciones(sb, anio, titulo) → { desde, hasta } | null
    async function filasVacaciones(sb, anio, titulo) {
        const { data, error } = await sb.from('calendario_eventos').select('id,fecha,fecha_fin').eq('tipo', 'feriado').eq('titulo', titulo)
            .is('contexto_id', null).gte('fecha', anio + '-01-01').lte('fecha', anio + '-12-31').order('fecha');
        if (error) throw error;
        return data || [];
    }
    async function leerVacaciones(sb, anio, titulo) {
        const f = (await filasVacaciones(sb, anio, titulo))[0];
        return f ? { desde: f.fecha, hasta: f.fecha_fin || f.fecha } : null;
    }
    async function ponerVacaciones(sb, anio, titulo, desde, hasta) {
        const ids = (await filasVacaciones(sb, anio, titulo)).map(x => x.id);
        if (!desde) {
            if (ids.length) await sb.from('calendario_eventos').delete().in('id', ids);
            return;
        }
        const fila = { tipo: 'feriado', titulo, fecha: desde, fecha_fin: hasta > desde ? hasta : null, contexto_id: null };
        if (ids.length) {
            await sb.from('calendario_eventos').update({ ...fila, updated_at: new Date().toISOString() }).eq('id', ids[0]);
            if (ids.length > 1) await sb.from('calendario_eventos').delete().in('id', ids.slice(1));
        } else await sb.from('calendario_eventos').insert(fila);
    }

    // Revisa las fechas antes de guardar: '' si están bien, o el motivo.
    function validar(f) {
        if (!completo(f)) return 'Faltan fechas.';
        if (!(f.s1_inicio <= f.s1_fin && f.s1_fin < f.s2_inicio && f.s2_inicio <= f.s2_fin))
            return 'Las fechas deben ir en orden: el 1er semestre termina antes de que empiece el 2º.';
        return '';
    }
    // Avisa a las otras pestañas de este equipo (el Libro se pone al día solo; deuda LC).
    function avisar(anioId) { try { const c = new BroadcastChannel('profe-semestres'); c.postMessage({ anioId }); c.close(); } catch (_) {} }
    function escuchar(fn) { try { new BroadcastChannel('profe-semestres').onmessage = e => fn(e.data || {}); } catch (_) {} }

    window.Semestres = { cargar, de, nombre, promedio, resumen, fmt, validar, guardar, escuchar, leerVacaciones, ponerVacaciones, redondear, get: () => actual };
})();
