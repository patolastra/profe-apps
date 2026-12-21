// ═══════════════════════════════════════════════════════════════════════
// ⚙️ Configuración · Escuela (deuda OK, etapa 2, 2026-12-21): la escuela (o las escuelas) de un año: nombre, sigla y
// color. Un año sin escuelas parte con las del último año que las tenga, como propuesta: no se guarda hasta
// "Guardar y seguir". Tablas `escuelas` y `escuela_anios` (supabase/cursos_anio.sql).
//
//   Escuela.iniciar(sb, { caja, alCambiar })
//   await Escuela.cargar(anio, editable)   → lanza si no se pudo leer
//   await Escuela.guardar(usadas)          → usadas = ids de escuela con cursos ese año (no se pueden quitar)
//   Escuela.lista() → [{ id, nombre, sigla, color }] · Escuela.sucio() · Escuela.guardada() · Escuela.falta()
// ═══════════════════════════════════════════════════════════════════════
(function () {
    const COLORES = ['#378ADD', '#1D9E75', '#D85A30', '#7F77DD', '#D4537E', '#BA7517'];
    let sb = null, caja = {}, anio = 0, editable = false, sucio = false, guardada = false, falta = false;
    let todas = [], lista = [], pedido = 0, nuevo = 0;

    function iniciar(cliente, opciones) { sb = cliente; caja = opciones; }

    async function cargar(a, puede) {
        const n = ++pedido;
        const [es, ea] = await Promise.all([
            sb.from('escuelas').select('id, nombre, sigla, color').order('created_at'),
            sb.from('escuela_anios').select('anio, escuela_id'),
        ]);
        if (n !== pedido) return;
        anio = a; editable = puede; sucio = false;
        falta = !!(es.error || ea.error);
        if (falta) { todas = []; lista = []; guardada = false; pintar(); return; }
        todas = es.data || [];
        const filas = ea.data || [];
        guardada = filas.some(f => Number(f.anio) === a);
        const antes = filas.map(f => Number(f.anio)).filter(x => x <= a);
        const rige = guardada ? a : (antes.length ? Math.max(...antes) : null);
        const ids = filas.filter(f => Number(f.anio) === rige).map(f => f.escuela_id);
        lista = todas.filter(e => ids.includes(e.id)).map(e => ({ ...e }));
        if (!lista.length) lista = [{ id: 'nueva-' + (++nuevo), nueva: true, nombre: '', sigla: '', color: COLORES[0] }];
        pintar();
    }

    function cambio() { sucio = true; if (caja.alCambiar) caja.alCambiar(); }

    function pintar() {
        const c = caja.caja;
        c.replaceChildren();
        if (falta) {
            const p = document.createElement('p');
            p.className = 'esc-nota';
            p.textContent = 'Falta preparar la base: corre supabase/cursos_anio.sql en Supabase.';
            c.appendChild(p); return;
        }
        lista.forEach((e, i) => {
            const f = document.createElement('div');
            f.className = 'esc-fila';
            const campo = (k, cls, ph, max) => {
                const w = document.createElement('label');
                w.className = cls;
                const t = document.createElement('span'); t.textContent = ph;
                const inp = document.createElement('input');
                inp.value = e[k] || ''; inp.disabled = !editable; if (max) inp.maxLength = max;
                inp.addEventListener('input', () => { e[k] = inp.value; cambio(); });
                w.append(t, inp);
                return w;
            };
            f.append(campo('nombre', 'esc-nombre', 'Nombre'), campo('sigla', 'esc-sigla', 'Sigla', 6));
            const col = document.createElement('div');
            col.className = 'esc-color';
            const t = document.createElement('span'); t.textContent = 'Color';
            const puntos = document.createElement('div');
            COLORES.forEach(k => {
                const b = document.createElement('button');
                b.type = 'button'; b.className = 'esc-punto' + (e.color === k ? ' activo' : '');
                b.style.background = k; b.title = 'Color de la escuela'; b.disabled = !editable;
                b.onclick = () => { e.color = k; cambio(); pintar(); };
                puntos.appendChild(b);
            });
            col.append(t, puntos);
            f.appendChild(col);
            if (editable && lista.length > 1) {
                const x = document.createElement('button');
                x.type = 'button'; x.className = 'esc-quitar'; x.textContent = '✕'; x.title = 'Quitar del año';
                x.onclick = () => { lista.splice(i, 1); cambio(); pintar(); };
                f.appendChild(x);
            }
            c.appendChild(f);
        });
        if (editable) {
            const mas = document.createElement('button');
            mas.type = 'button'; mas.className = 'esc-mas'; mas.textContent = '＋ Otra escuela';
            mas.onclick = () => {
                const libre = COLORES.find(k => !lista.some(e => e.color === k)) || COLORES[0];
                lista.push({ id: 'nueva-' + (++nuevo), nueva: true, nombre: '', sigla: '', color: libre });
                cambio(); pintar();
                c.querySelector('.esc-fila:last-of-type input')?.focus();
            };
            c.appendChild(mas);
        }
    }

    function validar(usadas) {
        if (falta) return 'Falta preparar la base: corre supabase/cursos_anio.sql en Supabase.';
        if (lista.some(e => !e.nombre.trim() || !e.sigla.trim())) return 'A cada escuela le falta el nombre o la sigla.';
        const s = lista.map(e => e.sigla.trim().toUpperCase());
        if (new Set(s).size < s.length) return 'Dos escuelas tienen la misma sigla.';
        const quita = (usadas || []).filter(id => !lista.some(e => e.id === id));
        if (quita.length) return 'Una escuela que sale del año tiene cursos: primero cámbialos de escuela en el paso Cursos.';
        return '';
    }

    async function guardar(usadas) {
        const motivo = validar(usadas);
        if (motivo) throw new Error(motivo);
        const revisar = r => { if (r.error) throw r.error; return r.data; };
        for (const e of lista) {
            const v = { nombre: e.nombre.trim(), sigla: e.sigla.trim().toUpperCase(), color: e.color };
            if (e.nueva) {
                const d = revisar(await sb.from('escuelas').insert(v).select('id').single());
                e.id = d.id; e.nueva = false;
            } else {
                const t = todas.find(x => x.id === e.id);
                if (!t || t.nombre !== v.nombre || t.sigla !== v.sigla || t.color !== v.color)
                    revisar(await sb.from('escuelas').update(v).eq('id', e.id));
            }
            Object.assign(e, v);
        }
        revisar(await sb.from('escuela_anios').upsert(lista.map(e => ({ anio, escuela_id: e.id })), { onConflict: 'anio,escuela_id' }));
        const sale = (await sb.from('escuela_anios').select('escuela_id').eq('anio', anio)).data || [];
        const sobran = sale.map(f => f.escuela_id).filter(id => !lista.some(e => e.id === id));
        if (sobran.length) revisar(await sb.from('escuela_anios').delete().eq('anio', anio).in('escuela_id', sobran));
        todas = [...todas.filter(t => !lista.some(e => e.id === t.id)), ...lista.map(e => ({ ...e }))];
        guardada = true; sucio = false;
        if (typeof CtxDatos !== 'undefined') CtxDatos.cargar();   // la copia del equipo, con la sigla y el color nuevos
        pintar();
    }

    window.Escuela = {
        iniciar, cargar, guardar, validar,
        lista: () => lista.filter(e => !e.nueva).map(e => ({ ...e })),
        sucio: () => sucio, guardada: () => guardada, falta: () => falta,
    };
})();
