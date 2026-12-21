// ═══════════════════════════════════════════════════════════════════════
// ⚙️ Configuración · Cursos (deuda OK, etapa 2, 2026-12-21): los cursos y talleres de un año, con su escuela y la
// jefatura. Un año sin cursos parte con los del último año que los tenga, todos marcados, como propuesta: no se guarda
// hasta "Guardar y seguir". ＋ Agregar curso elige el nivel (prekínder a 4° medio); si ese nivel ya tiene curso nace el
// paralelo (el que estaba pasa a ser A, el nuevo B). ＋ Agregar taller: nombre e ícono. Un nombre que ya existió se
// vuelve a usar, con su historia. El nombre técnico (contextos.nombre) nunca cambia; solo el nombre visible.
//
//   Cursos.iniciar(sb, { caja, alCambiar })
//   await Cursos.cargar(anio, editable, escuelas)   → lanza si no se pudo leer
//   await Cursos.guardar()                          → lanza si no se pudo guardar
//   Cursos.escuelas(escuelas) · Cursos.delAnio() → [{ id, nombre }] · Cursos.usadas() → ids de escuela
//   Cursos.sucio() · Cursos.guardada() · Cursos.falta()
// ═══════════════════════════════════════════════════════════════════════
(function () {
    const BASICA = ['PRIMERO', 'SEGUNDO', 'TERCERO', 'CUARTO', 'QUINTO', 'SEXTO', 'SEPTIMO', 'OCTAVO'];
    const VISIBLE = ['Primero', 'Segundo', 'Tercero', 'Cuarto', 'Quinto', 'Sexto', 'Séptimo', 'Octavo'];
    const TECLA = ['1️⃣', '2️⃣', '3️⃣', '4️⃣', '5️⃣', '6️⃣', '7️⃣', '8️⃣'];
    const NIVELES = [
        { k: 'PK', grupo: 'Parvularia', corto: 'Prekínder', nombre: 'PREKINDER', label: 'Prekínder', icono: '🧸' },
        { k: 'K', grupo: 'Parvularia', corto: 'Kínder', nombre: 'KINDER', label: 'Kínder', icono: '🎈' },
        ...BASICA.map((n, i) => ({ k: 'B' + (i + 1), grupo: 'Básica', corto: (i + 1) + '°', nombre: n, label: VISIBLE[i], icono: TECLA[i] })),
        ...[0, 1, 2, 3].map(i => ({ k: 'M' + (i + 1), grupo: 'Media', corto: (i + 1) + '° medio', nombre: BASICA[i] + ' MEDIO', label: (i + 1) + '° medio', icono: TECLA[i] })),
    ];
    const ICONOS_TALLER = ['🎸', '🥁', '🎹', '🎺', '🎻', '🪈', '🎤', '🎶', '🎨', '🎭', '⚽', '📚', '🌱', '🧩'];
    const TIPO = { curso: 'curso', taller: 'taller', recreo: 'taller', jefatura: 'jefatura' };
    let sb = null, caja = {}, anio = 0, editable = false, sucio = false, guardada = false, falta = false;
    let todos = [], lista = [], escuelas = [], filasAnio = [], pedido = 0, nuevo = 0, panel = null;

    function iniciar(cliente, opciones) { sb = cliente; caja = opciones; }
    const nivel = k => NIVELES.find(n => n.k === k);
    const orden = c => {
        const i = NIVELES.findIndex(n => n.k === c.nivel);
        return i >= 0 ? i * 10 + ((c.paralelo || 'A').charCodeAt(0) - 64) : 1000 + ctxOrden(c.nombre);
    };
    const ordenar = () => lista.sort((a, b) => orden(a) - orden(b) || a.label.localeCompare(b.label));

    async function cargar(a, puede, esc) {
        const n = ++pedido;
        const [cx, ca] = await Promise.all([
            sb.from('contextos').select('id, nombre, tipo, icono, label, nivel, paralelo, activo'),
            sb.from('contexto_anios').select('anio, contexto_id, escuela_id, jefatura'),
        ]);
        if (n !== pedido) return;
        anio = a; editable = puede; sucio = false; panel = null; escuelas = esc || [];
        falta = !!(cx.error || ca.error);
        if (falta) { todos = []; lista = []; guardada = false; pintar(); return; }
        todos = (cx.data || []).filter(c => c.nombre !== 'GENERAL');
        const filas = ca.data || [];
        guardada = filas.some(f => Number(f.anio) === a);
        const antes = filas.map(f => Number(f.anio)).filter(x => x <= a);
        const rige = guardada ? a : (antes.length ? Math.max(...antes) : null);
        filasAnio = filas.filter(f => Number(f.anio) === a);
        const deRige = filas.filter(f => Number(f.anio) === rige);
        lista = todos.filter(c => deRige.some(f => f.contexto_id === c.id)).map(c => {
            const f = deRige.find(x => x.contexto_id === c.id);
            return { id: c.id, nombre: c.nombre, tipo: c.tipo, icono: c.icono || ctxIcono(c.nombre), label: c.label || ctxNombreVisible(c.nombre),
                nivel: c.nivel, paralelo: c.paralelo, sigue: true, escuela_id: f.escuela_id, jefatura: !!f.jefatura };
        });
        if (rige == null) lista = todos.filter(c => c.activo !== false).map(c => ({ id: c.id, nombre: c.nombre, tipo: c.tipo,
            icono: c.icono || ctxIcono(c.nombre), label: c.label || ctxNombreVisible(c.nombre), nivel: c.nivel, paralelo: c.paralelo,
            sigue: true, escuela_id: null, jefatura: false }));
        ponerEscuelas(escuelas);
        ordenar();
        pintar();
    }

    // Cada curso queda en una escuela del año; con una sola, en esa.
    function ponerEscuelas(esc) {
        escuelas = esc || [];
        lista.forEach(c => { if (!escuelas.some(e => e.id === c.escuela_id)) c.escuela_id = escuelas[0] ? escuelas[0].id : null; });
    }

    function cambio() { sucio = true; pintar(); if (caja.alCambiar) caja.alCambiar(); }
    const mismoNivel = k => lista.filter(c => c.sigue && c.nivel === k);

    function agregarNivel(k) {
        const n = nivel(k), hay = mismoNivel(k);
        if (!hay.length) {
            const quieto = lista.find(c => c.nivel === k && !c.sigue);
            if (quieto) { quieto.sigue = true; panel = null; cambio(); return; }
            usarOCrear(n.nombre, { tipo: 'curso', icono: n.icono, label: n.label, nivel: k, paralelo: null });
            return;
        }
        panel = { tipo: 'paralelo', k };
        pintar();
    }
    // El que no tiene letra pasa a ser A; el nuevo, la primera letra libre.
    function letras(k) {
        const hay = mismoNivel(k), sinLetra = hay.filter(c => !c.paralelo);
        const usadas = new Set(hay.map(c => c.paralelo).filter(Boolean));
        if (sinLetra.length) usadas.add('A');
        let nueva = 'A';
        while (usadas.has(nueva)) nueva = String.fromCharCode(nueva.charCodeAt(0) + 1);
        return { nueva, sinLetra };
    }
    // Si ese paralelo ya existió (también el que no tenía letra y fue A), vuelve con su historia.
    function previoDe(k, nueva) {
        const n = nivel(k), marcados = mismoNivel(k);
        return [...lista, ...todos].find(c => c.nivel === k && !marcados.some(m => m.id === c.id)
            && (c.paralelo === nueva || (nueva === 'A' && c.nombre === n.nombre)));
    }
    function crearParalelo(k) {
        const n = nivel(k), { nueva, sinLetra } = letras(k);
        const previo = previoDe(k, nueva);
        const nombreTec = previo ? previo.nombre : n.nombre + ' ' + nueva;
        if (choca(nombreTec, 'curso')) { panel.error = 'Ya existe un taller con ese nombre.'; pintar(); return; }
        sinLetra.forEach(c => { c.paralelo = 'A'; c.label = n.label + ' A'; c.cambia = true; });
        usarOCrear(nombreTec, { tipo: 'curso', icono: n.icono, label: n.label + ' ' + nueva, nivel: k, paralelo: nueva });
    }
    const RESERVADOS = ['GENERAL', 'PERSONAL'];
    const choca = (nombreTec, tipo) => RESERVADOS.includes(nombreTec)
        || todos.some(c => c.nombre === nombreTec && TIPO[c.tipo] !== TIPO[tipo]);
    // Un nombre que ya existió vuelve con su historia; si no, nace al guardar.
    function usarOCrear(nombreTec, v) {
        const ya = lista.find(c => c.nombre === nombreTec);
        if (ya) { ya.sigue = true; Object.assign(ya, { label: v.label, paralelo: v.paralelo, cambia: true }); panel = null; ordenar(); cambio(); return; }
        const t = todos.find(c => c.nombre === nombreTec);
        if (choca(nombreTec, v.tipo)) { panel.error = 'Ese nombre ya lo usa otro curso o taller.'; pintar(); return; }
        lista.push(t
            ? { id: t.id, nombre: t.nombre, tipo: t.tipo, icono: t.icono || v.icono, label: v.label, nivel: v.nivel, paralelo: v.paralelo,
                sigue: true, escuela_id: escuelas[0] ? escuelas[0].id : null, jefatura: false, cambia: true, revive: t.activo === false }
            : { id: 'nuevo-' + (++nuevo), nueva: true, nombre: nombreTec, ...v, sigue: true, escuela_id: escuelas[0] ? escuelas[0].id : null, jefatura: false });
        panel = null; ordenar(); cambio();
    }

    const el = (tag, cls, txt) => { const e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; };

    function pintarPanel(c) {
        if (!panel) return;
        const p = el('div', 'cur-panel');
        if (panel.tipo === 'curso') {
            let grupo = '';
            let fila = null;
            NIVELES.forEach(n => {
                if (n.grupo !== grupo) { grupo = n.grupo; p.appendChild(el('div', 'cur-grupo', grupo)); fila = el('div', 'cur-niveles'); p.appendChild(fila); }
                const hay = mismoNivel(n.k).length;
                const b = el('button', 'cur-nivel' + (hay ? ' usado' : ''), n.corto);
                b.type = 'button';
                b.title = hay ? `Ya tienes ${hay === 1 ? 'un curso' : hay + ' cursos'} de ${n.label}` : n.label;
                if (hay) b.appendChild(el('span', 'cur-cuenta', String(hay)));
                b.onclick = () => agregarNivel(n.k);
                fila.appendChild(b);
            });
            p.appendChild(el('div', 'cur-ayuda', 'Gris con número = ya tienes ese curso'));
        } else if (panel.tipo === 'paralelo') {
            const n = nivel(panel.k), { nueva, sinLetra } = letras(panel.k);
            p.appendChild(el('div', 'cur-dice', `Ya tienes ${n.label}. Quedarán:`));
            mismoNivel(panel.k).forEach(c => {
                const f = el('div', 'cur-fila');
                f.append(el('span', 'cur-ico', c.icono), el('span', 'cur-nom', sinLetra.includes(c) ? n.label + ' A' : c.label));
                if (sinLetra.includes(c)) f.appendChild(el('span', 'cur-tenue', 'el que ya tenías, con toda su historia'));
                p.appendChild(f);
            });
            const f = el('div', 'cur-fila');
            f.append(el('span', 'cur-ico', n.icono), el('span', 'cur-nom', n.label + ' ' + nueva),
                previoDe(panel.k, nueva) ? el('span', 'cur-tenue', 'vuelve, con su historia') : el('span', 'cur-nuevo', 'nuevo'));
            p.appendChild(f);
            const pie = el('div', 'cur-pie');
            const si = el('button', 'cur-si', 'Crear ' + n.label + ' ' + nueva); si.type = 'button';
            si.onclick = () => crearParalelo(panel.k);
            const no = el('button', 'cur-no', 'Cancelar'); no.type = 'button';
            no.onclick = () => { panel = null; pintar(); };
            pie.append(si, no);
            p.appendChild(pie);
        } else if (panel.tipo === 'taller') {
            const w = el('div', 'cur-taller');
            const l1 = el('label', 'cur-campo'); l1.appendChild(el('span', null, 'Nombre'));
            const inp = el('input'); inp.value = panel.nombre || ''; inp.maxLength = 40;
            inp.addEventListener('input', () => { panel.nombre = inp.value; panel.error = ''; });
            l1.appendChild(inp);
            const l2 = el('div', 'cur-campo'); l2.appendChild(el('span', null, 'Ícono'));
            const ics = el('div', 'cur-iconos');
            ICONOS_TALLER.forEach(i => {
                const b = el('button', 'cur-icono' + (panel.icono === i ? ' activo' : ''), i); b.type = 'button';
                b.onclick = () => { panel.icono = i; panel.error = ''; pintar(); };
                ics.appendChild(b);
            });
            l2.appendChild(ics);
            w.append(l1, l2);
            p.appendChild(w);
            const pie = el('div', 'cur-pie');
            const si = el('button', 'cur-si', 'Crear taller'); si.type = 'button';
            si.onclick = () => {
                const nom = (panel.nombre || '').trim();
                if (!nom) { panel.error = 'Escribe el nombre del taller.'; pintar(); return; }
                if (!panel.icono) { panel.error = 'Elige un ícono.'; pintar(); return; }
                usarOCrear(nom.toUpperCase(), { tipo: 'taller', icono: panel.icono, label: nom, nivel: null, paralelo: null });
            };
            const no = el('button', 'cur-no', 'Cancelar'); no.type = 'button';
            no.onclick = () => { panel = null; pintar(); };
            pie.append(si, no);
            p.appendChild(pie);
            setTimeout(() => { if (!inp.value) inp.focus(); }, 0);
        }
        if (panel.error) p.appendChild(el('div', 'cur-error', panel.error));
        c.appendChild(p);
    }

    function pintar() {
        const c = caja.caja;
        c.replaceChildren();
        if (falta) { c.appendChild(el('p', 'esc-nota', 'Falta preparar la base: corre supabase/cursos_anio.sql en Supabase.')); return; }
        if (editable) {
            const bar = el('div', 'cur-botones');
            const b1 = el('button', 'cur-agregar' + (panel && panel.tipo !== 'taller' ? ' activo' : ''), '＋ Agregar curso'); b1.type = 'button';
            b1.onclick = () => { panel = panel && panel.tipo !== 'taller' ? null : { tipo: 'curso' }; pintar(); };
            const b2 = el('button', 'cur-agregar' + (panel && panel.tipo === 'taller' ? ' activo' : ''), '＋ Agregar taller'); b2.type = 'button';
            b2.onclick = () => { panel = panel && panel.tipo === 'taller' ? null : { tipo: 'taller' }; pintar(); };
            bar.append(b1, b2);
            c.appendChild(bar);
            pintarPanel(c);
        }
        const varias = escuelas.length > 1;
        const tabla = el('div', 'cur-lista');
        lista.forEach(cur => {
            const f = el('div', 'cur-fila' + (cur.sigue ? '' : ' fuera'));
            const chk = el('input'); chk.type = 'checkbox'; chk.checked = cur.sigue; chk.disabled = !editable;
            chk.title = cur.sigue ? 'Sigue este año' : 'No sigue este año';
            chk.onchange = () => { cur.sigue = chk.checked; if (!cur.sigue) cur.jefatura = false; cambio(); };
            f.append(chk, el('span', 'cur-ico', cur.icono || ''), el('span', 'cur-nom', cur.label));
            if (cur.nueva) f.appendChild(el('span', 'cur-nuevo', 'nuevo'));
            const jef = el('button', 'cur-jef' + (cur.jefatura ? ' si' : ''), 'jefatura'); jef.type = 'button';
            jef.title = cur.jefatura ? 'Tu jefatura este año (clic para quitar)' : 'Marcar como tu jefatura';
            jef.disabled = !editable || !cur.sigue;
            jef.onclick = () => { const v = !cur.jefatura; lista.forEach(x => { x.jefatura = false; }); cur.jefatura = v; cambio(); };
            if (cur.tipo !== 'curso') jef.style.visibility = 'hidden';
            f.appendChild(jef);
            if (varias) {
                const s = el('select', 'cur-esc'); s.disabled = !editable || !cur.sigue; s.title = 'Escuela';
                escuelas.forEach(e => { const o = el('option', null, e.sigla); o.value = e.id; s.appendChild(o); });
                s.value = cur.escuela_id || '';
                s.onchange = () => { cur.escuela_id = s.value; cambio(); };
                f.appendChild(s);
            }
            f.appendChild(el('span', 'cur-tipo', TIPO[cur.tipo] || cur.tipo));
            tabla.appendChild(f);
        });
        c.appendChild(tabla);
    }

    async function guardar() {
        if (falta) throw new Error('Falta preparar la base: corre supabase/cursos_anio.sql en Supabase.');
        if (!lista.some(c => c.sigue)) throw new Error('Marca al menos un curso o taller.');
        const revisar = r => { if (r.error) throw r.error; return r.data; };
        for (const c of lista.filter(x => x.sigue || x.cambia)) {
            if (c.nueva) {
                const d = revisar(await sb.from('contextos').insert({ nombre: c.nombre, tipo: c.tipo, icono: c.icono, label: c.label,
                    nivel: c.nivel, paralelo: c.paralelo, activo: true }).select('id').single());
                c.id = d.id; c.nueva = false;
            } else if (c.cambia || c.revive) {
                revisar(await sb.from('contextos').update({ label: c.label, paralelo: c.paralelo, icono: c.icono, activo: true }).eq('id', c.id));
            }
            c.cambia = c.revive = false;
        }
        const siguen = lista.filter(c => c.sigue);
        revisar(await sb.from('contexto_anios').upsert(siguen.map(c => ({ anio, contexto_id: c.id, escuela_id: c.escuela_id, jefatura: !!c.jefatura })),
            { onConflict: 'anio,contexto_id' }));
        // Lo que sale del año se quita al final: sus clases de ese año también (la historia no se toca).
        const sigue = id => siguen.some(c => c.id === id);
        const clases = (revisar(await sb.from('horario').select('id, contexto_id').eq('anio', anio)) || []).filter(h => !sigue(h.contexto_id));
        if (clases.length) revisar(await sb.from('horario').delete().in('id', clases.map(h => h.id)));
        const salen = filasAnio.map(f => f.contexto_id).filter(id => !sigue(id));
        if (salen.length) revisar(await sb.from('contexto_anios').delete().eq('anio', anio).in('contexto_id', salen));
        filasAnio = siguen.map(c => ({ anio, contexto_id: c.id, escuela_id: c.escuela_id, jefatura: !!c.jefatura }));
        guardada = true; sucio = false;
        copiaAlDia();
        await CtxDatos.cargar();
        Horario.avisar();
        pintar();
    }

    // La copia del equipo queda al día al tiro (nombres e íconos nuevos), aunque no haya señal para releerla.
    function copiaAlDia() {
        const d = JSON.parse(JSON.stringify(CtxDatos.datos() || { ctx: [], anios: [], escuelas: [], escAnios: [] }));
        lista.filter(c => !c.nueva).forEach(c => {
            const v = { id: c.id, nombre: c.nombre, tipo: c.tipo, icono: c.icono, label: c.label, nivel: c.nivel, paralelo: c.paralelo, activo: true };
            const i = d.ctx.findIndex(x => x.id === c.id);
            if (i >= 0) d.ctx[i] = v; else d.ctx.push(v);
        });
        d.anios = d.anios.filter(a => Number(a.anio) !== anio).concat(filasAnio);
        d.escuelas = (d.escuelas || []).filter(e => !escuelas.some(x => x.id === e.id))
            .concat(escuelas.map(e => ({ id: e.id, nombre: e.nombre, sigla: e.sigla, color: e.color })));
        d.escAnios = (d.escAnios || []).filter(e => Number(e.anio) !== anio).concat(escuelas.map(e => ({ anio, escuela_id: e.id })));
        CtxDatos.guardar(d);
    }

    window.Cursos = {
        niveles: NIVELES,
        iniciar, cargar, guardar,
        escuelas: esc => { ponerEscuelas(esc); pintar(); },
        delAnio: () => lista.filter(c => c.sigue && !c.nueva).map(c => {
            const e = escuelas.length > 1 && escuelas.find(x => x.id === c.escuela_id);
            return e ? { id: c.id, nombre: c.nombre, sigla: e.sigla, color: e.color } : { id: c.id, nombre: c.nombre };
        }),
        usadas: () => [...new Set(filasAnio.map(f => f.escuela_id).filter(Boolean))],
        sucio: () => sucio, guardada: () => guardada, falta: () => falta,
    };
})();
