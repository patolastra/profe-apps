// ═══════════════════════════════════════════════════════════════════════
// ⚙️ Configuración · Tu semana (deuda OK, 2026-12-21): los cursos de cada día en el horario de un año.
// Se arrastran a los días (lunes a viernes); importan el día y el orden, sin horas. Un año sin semana parte con la del
// último año que la tenga, como propuesta: no se guarda hasta "Guardar y seguir".
//
//   Semana.iniciar(sb, { bandeja, dias, alCambiar })
//   await Semana.cargar(anio, editable, delAnio)   → lanza si no se pudo leer; delAnio = los cursos del año (paso Cursos):
//     [{ id, nombre, sigla?, color? }]; sin ellos, todos los activos. Con sigla, cada curso la muestra (dos escuelas).
//   await Semana.guardar()                → lanza si no se pudo guardar
//   Semana.pintarResumen(caja) · Semana.sucio() · Semana.sinHorario() · Semana.guardada() · Semana.base() · Semana.clases()
// ═══════════════════════════════════════════════════════════════════════
(function () {
    const DIAS = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes'];
    const lugar = n => ctxOrden(n);
    let sb = null, caja = {}, anio = 0, editable = false, sucio = false, base = true;
    let cursos = [], filas = [], semana = DIAS.map(() => []), llevando = null, pedido = 0;

    const nombre = id => ctxDisplay((cursos.find(c => c.id === id) || {}).nombre || '');
    const enSemana = id => semana.some(d => d.includes(id));

    function iniciar(cliente, opciones) { sb = cliente; caja = opciones; }

    async function cargar(a, puede, delAnio) {
        const n = ++pedido;
        const [cx, ho] = await Promise.all([sb.from('contextos').select('id, nombre, activo'), Horario.leer(sb)]);
        if (n !== pedido) return;
        if (cx.error || ho.error) throw (cx.error || ho.error);
        anio = a; editable = puede; filas = ho.data || [];
        const delAno = (delAnio || []).length ? delAnio : null;
        cursos = (cx.data || []).filter(c => delAno ? delAno.some(d => d.id === c.id) : c.activo !== false && c.nombre !== 'GENERAL')
            .map(c => ({ ...c, ...((delAno || []).find(d => d.id === c.id) || {}), nombre: c.nombre }))
            .sort((x, y) => lugar(x.nombre) - lugar(y.nombre) || x.nombre.localeCompare(y.nombre));
        base = !filas.length || filas.every(h => h.anio != null);   // la base ya guarda el año de cada fila
        const rigen = Horario.vigentes(filas, a + '-12-31', true);
        semana = DIAS.map((_, d) => rigen.filter(h => Number(h.dia_semana) === d && cursos.some(c => c.id === h.contexto_id)).map(h => h.contexto_id));
        // Propuesta con lo del año anterior: cuenta como algo por guardar solo al llegar a "Guardar y seguir"
        sucio = false;
        pintar();
    }

    function cambio() { sucio = true; pintar(); if (caja.alCambiar) caja.alCambiar(); }
    function soltar(d, i) {
        if (!llevando) return;
        const { id, d: de, i: ie } = llevando;
        llevando = null;
        if (de != null) { semana[de].splice(ie, 1); if (de === d && ie < i) i--; }
        const ya = semana[d].indexOf(id);                          // un curso va una vez por día
        if (ya >= 0) { semana[d].splice(ya, 1); if (ya < i) i--; }
        semana[d].splice(i, 0, id);
        cambio();
    }

    function ficha(id, d, i) {
        const el = document.createElement('div');
        el.className = 'sem-curso' + (d == null && !enSemana(id) ? ' falta' : '');
        const t = document.createElement('span');
        t.textContent = nombre(id); t.title = nombre(id);
        el.appendChild(t);
        const cur = cursos.find(c => c.id === id);
        if (cur && cur.sigla) {
            const e = document.createElement('i');
            e.className = 'sem-esc'; e.textContent = cur.sigla; e.style.background = cur.color || '#378ADD';
            el.insertBefore(e, t);
        }
        el.dataset.curso = id;
        if (!editable) return el;
        el.draggable = true;
        el.addEventListener('dragstart', e => { llevando = { id, d, i }; e.dataTransfer.effectAllowed = 'move'; e.dataTransfer.setData('text/plain', nombre(id)); });
        el.addEventListener('dragend', () => { llevando = null; marcar(null); });
        if (d != null) {
            const x = document.createElement('button');
            x.className = 'sem-quitar'; x.textContent = '✕'; x.title = 'Quitar del ' + DIAS[d].toLowerCase();
            x.onclick = () => { semana[d].splice(i, 1); cambio(); };
            el.appendChild(x);
        }
        return el;
    }
    // Una línea marca dónde va a caer, sin mover los demás
    function marcar(col, i) {
        document.querySelectorAll('.sem-aqui, .sem-aqui-fin').forEach(x => x.classList.remove('sem-aqui', 'sem-aqui-fin'));
        if (!col) return;
        const fichas = col.querySelectorAll('.sem-curso');
        if (fichas[i]) fichas[i].classList.add('sem-aqui'); else col.classList.add('sem-aqui-fin');
    }
    const lugarEn = (col, y) => {
        const f = [...col.querySelectorAll('.sem-curso')];
        const i = f.findIndex(x => { const r = x.getBoundingClientRect(); return y < r.top + r.height / 2; });
        return i < 0 ? f.length : i;
    };
    function columnas(destino, viva) {
        destino.replaceChildren(...DIAS.map((n, d) => {
            const col = document.createElement('div');
            col.className = 'sem-dia';
            const h = document.createElement('div');
            h.className = 'sem-nombre'; h.textContent = n;
            col.appendChild(h);
            semana[d].forEach((id, i) => {
                const f = ficha(id, d, i);
                if (!viva) { f.draggable = false; f.querySelector('.sem-quitar')?.remove(); }
                col.appendChild(f);
            });
            if (viva && editable) {
                col.addEventListener('dragover', e => { if (!llevando) return; e.preventDefault(); marcar(col, lugarEn(col, e.clientY)); });
                col.addEventListener('dragleave', e => { if (!col.contains(e.relatedTarget)) marcar(null); });
                col.addEventListener('drop', e => { e.preventDefault(); const i = lugarEn(col, e.clientY); marcar(null); soltar(d, i); });
            }
            return col;
        }));
    }
    function pintar() {
        caja.bandeja.hidden = !editable;
        caja.bandeja.replaceChildren(...cursos.map(c => ficha(c.id)));
        columnas(caja.dias, true);
    }

    async function guardar() {
        if (!base) throw new Error('Falta preparar la base: corre supabase/horario_anio.sql en Supabase.');
        const mias = filas.filter(h => Horario.anioDe(h) === anio);
        const nuevas = [], cambian = [], quedan = new Set();
        semana.forEach((ids, d) => ids.forEach((id, i) => {
            const h = mias.find(x => x.contexto_id === id && Number(x.dia_semana) === d);
            if (!h) nuevas.push({ contexto_id: id, dia_semana: d, orden: i, anio, activo: true });
            else { quedan.add(h.id); if (h.orden !== i) cambian.push([h.id, i]); }
        }));
        const sobran = mias.filter(h => !quedan.has(h.id)).map(h => h.id);
        const revisar = r => { if (r.error) throw r.error; };
        try {
            // Lo que sobra se quita al final: si algo falla antes, no se pierde ninguna clase.
            if (nuevas.length) revisar(await sb.from('horario').insert(nuevas));
            for (const [id, orden] of cambian) revisar(await sb.from('horario').update({ orden }).eq('id', id));
            if (sobran.length) revisar(await sb.from('horario').delete().in('id', sobran));
        } finally {
            const r = await Horario.leer(sb);                       // lo que quedó de verdad, también si algo falló
            if (!r.error) filas = r.data || [];
            Horario.avisar();
        }
        sucio = false;
    }

    window.Semana = {
        iniciar, cargar, guardar, pintarResumen: c => columnas(c, false),
        sucio: () => sucio, base: () => base, clases: () => semana.reduce((t, d) => t + d.length, 0),
        guardada: () => filas.some(h => Horario.anioDe(h) === anio),
        sinHorario: () => cursos.filter(c => !enSemana(c.id)).map(c => ctxDisplay(c.nombre)),
    };
})();
