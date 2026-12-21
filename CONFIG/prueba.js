// ═══════════════════════════════════════════════════════════════════════
// ⚙️ Configuración · Marcha blanca (deuda OK, etapa 3, 2026-12-21): un año es de prueba hasta su primer día de
// clases. "Borrar lo de prueba" lo deja en blanco: escuela, cursos, fechas, semana y listas de ese año, y los
// estudiantes escritos solo para él. Nunca toca un año que ya empezó.
//
//   Prueba.es(anio, filas)                 → true si ese año aún no empieza
//   await Prueba.borrar(sb, anio, filas)   → lanza si no se pudo; lo que alcanzó a borrar queda borrado
// ═══════════════════════════════════════════════════════════════════════
(function () {
    function es(anio, filas) {
        const v = libroAnioDe(filas);
        return !v || Number(anio) > Number(v.anio);
    }
    const ok = r => { if (r.error) throw r.error; return r.data || []; };

    async function borrar(sb, anio, filasViejas) {
        const filas = ok(await sb.from('libro_anios').select('*'));   // se vuelve a mirar: nunca un año que ya empezó
        if (!es(anio, filas) || !(Number(anio) > new Date().getFullYear() - 1)) throw new Error(`${anio} ya empezó: no se borra.`);
        const fila = filas.find(f => Number(f.anio) === Number(anio));
        // Primero la semana. Las clases ya planificadas de ese año se quedan con su plan: solo se sueltan de la semana
        // (sesiones.horario_id, que ninguna pantalla usa) para poder borrarla.
        const hs = ok(await sb.from('horario').select('id').eq('anio', Number(anio))).map(x => x.id);
        if (hs.length) {
            ok(await sb.from('sesiones').update({ horario_id: null }).in('horario_id', hs));
            ok(await sb.from('horario').delete().in('id', hs));
        }
        if (fila) {
            // Listas: las matrículas del año y los estudiantes que solo existían para él
            const ids = [...new Set(ok(await sb.from('libro_matriculas').select('estudiante_id').eq('anio_id', fila.id)).map(m => m.estudiante_id))];
            ok(await sb.from('libro_matriculas').delete().eq('anio_id', fila.id));
            ok(await sb.from('libro_pertenencias_taller').delete().eq('anio_id', fila.id));
            ok(await sb.from('libro_contexto_poblacion').delete().eq('anio_id', fila.id));
            for (let i = 0; i < ids.length; i += 100) {
                const parte = ids.slice(i, i + 100);
                const [m, p] = await Promise.all([
                    sb.from('libro_matriculas').select('estudiante_id').in('estudiante_id', parte),
                    sb.from('libro_pertenencias_taller').select('estudiante_id').in('estudiante_id', parte),
                ]);
                const usados = new Set([...ok(m), ...ok(p)].map(x => x.estudiante_id));
                const solos = parte.filter(id => !usados.has(id));
                if (solos.length && (await sb.from('libro_estudiantes').delete().in('id', solos)).error)
                    for (const id of solos) await sb.from('libro_estudiantes').delete().eq('id', id);   // uno con historia en otra parte se queda
            }
        }
        // Cursos y escuela del año
        ok(await sb.from('contexto_anios').delete().eq('anio', Number(anio)));
        ok(await sb.from('escuela_anios').delete().eq('anio', Number(anio)));
        // Fechas y vacaciones en el Calendario (la fila del año se queda, en blanco)
        await Semestres.ponerVacaciones(sb, anio, 'Vacaciones de invierno', null);
        await Semestres.ponerVacaciones(sb, anio, 'Vacaciones de septiembre', null);
        if (fila) ok(await sb.from('libro_anios').update({ s1_inicio: null, s1_fin: null, s2_inicio: null, s2_fin: null }).eq('id', fila.id));
        // Un curso que pasó a ser "A" por un paralelo de prueba vuelve a su nombre si quedó solo en su nivel
        const [cx, ca] = await Promise.all([sb.from('contextos').select('id, nivel, paralelo'), sb.from('contexto_anios').select('contexto_id')]);
        const enAlgun = new Set(ok(ca).map(f => f.contexto_id));
        const niveles = (window.Cursos && Cursos.niveles) || [];
        for (const n of niveles) {
            const quedan = ok(cx).filter(c => c.nivel === n.k && enAlgun.has(c.id));
            if (quedan.length === 1 && quedan[0].paralelo)
                ok(await sb.from('contextos').update({ paralelo: null, label: n.label }).eq('id', quedan[0].id));
        }
        if (typeof CtxDatos !== 'undefined') await CtxDatos.cargar();
        if (window.Horario) Horario.avisar();
    }

    window.Prueba = { es, borrar };
})();
