// ═══════════════════════════════════════════════════════════════════════
// ⚙️ Configuración · Listas (deuda OK, etapa 3, 2026-12-21): los estudiantes de cada curso de un año, un curso a la
// vez (opción A del PO). Un año sin listas parte con los del año anterior un nivel más arriba (1° → 2° … 7° → 8°;
// 8° egresa); con paralelos, cada uno va a su misma letra o al A. Se quita, se mueve a otro paralelo, se agrega
// (escribiendo o pegando la lista del colegio, que muestra quién es nuevo y quién ya no está).
// Un año de prueba (antes de su primer día de clases) se guarda entero de nuevo, con el n° de lista por apellido.
// Un año en curso sigue las reglas del Libro: nadie se borra (queda retirado) y el que llega toma el número siguiente.
// Los talleres no van aquí: se arman en el Libro. Orientación y Enlaces toman la lista del curso de jefatura.
//
//   Listas.iniciar(sb, { caja, alCambiar })
//   await Listas.cargar(anio, editable, filaAnio, filasAnios)
//   await Listas.guardar(filaAnio)                → lanza si no se pudo guardar
//   Listas.sucio() · Listas.guardada() · Listas.falta()
// ═══════════════════════════════════════════════════════════════════════
(function () {
    let sb = null, caja = {}, anio = 0, editable = false, prueba = false, sucio = false, guardada = false, falta = '';
    let cursos = [], jefaturas = [], jefCurso = null, listas = {}, origen = {}, sel = null, panel = null, pedido = 0, k = 0;
    let estudiantes = [], subenDe = [], ctxPrev = {}, filasAnios = [];
    const creados = new Set();
    const hoy = () => new Date().toLocaleDateString('sv');
    const norm = s => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
    const palabras = s => norm(s).split(/[^a-zñ]+/).filter(Boolean);
    const nombreDe = e => `${e.nombre} ${e.apellido || ''}`.trim();
    const clave = e => palabras(nombreDe(e)).sort().join(' ');
    const porApellido = (a, b) => norm(a.est.apellido).localeCompare(norm(b.est.apellido)) || norm(a.est.nombre).localeCompare(norm(b.est.nombre));
    const curso = id => cursos.find(c => c.id === id);
    const activa = e => !e.quitar && !(e.mat && e.mat.estado === 'retirado');
    const nivelI = n => CTX_NIVELES.indexOf(n);

    let leidas = '';                                         // las matrículas del año tal como se leyeron
    const huella = l => l.map(m => [m.id, m.contexto_id, m.estado].join()).sort().join('|');
    function iniciar(cliente, opciones) { sb = cliente; caja = opciones; }
    function cambio() { sucio = true; pintar(); if (caja.alCambiar) caja.alCambiar(); }
    const entrada = (est, mat, de) => ({ k: ++k, est: { id: est.id || null, nombre: est.nombre, apellido: est.apellido || '' }, mat: mat || null, quitar: false, de: de || '' });

    async function cargar(a, puede, fila, filas) {
        const n = ++pedido;
        filasAnios = filas || [];
        const prev = (filas || []).find(f => Number(f.anio) === a - 1);
        const leer = [
            sb.from('contextos').select('id, nombre, tipo, icono, label, nivel, paralelo'),
            sb.from('contexto_anios').select('anio, contexto_id, jefatura').in('anio', [a, a - 1]),
            fila ? sb.from('libro_matriculas').select('id, estudiante_id, contexto_id, posicion, estado, estudiante:libro_estudiantes(id, nombre, apellido)').eq('anio_id', fila.id) : null,
            prev ? sb.from('libro_matriculas').select('estudiante_id, contexto_id, estudiante:libro_estudiantes(id, nombre, apellido)').eq('anio_id', prev.id).eq('estado', 'activo') : null,
            sb.from('libro_estudiantes').select('id, nombre, apellido'),
        ];
        const [cx, ca, my, mp, es] = await Promise.all(leer.map(q => q || Promise.resolve({ data: [] })));
        if (n !== pedido) return;
        anio = a; sucio = false; panel = null; listas = {}; origen = {};
        prueba = Prueba.es(a, filas);                       // hasta su primer día de clases
        editable = puede && a >= new Date().getFullYear();
        const error = [cx, ca, my, mp, es].find(r => r.error);
        if (error) throw error.error;
        const ctx = cx.data || [], filasY = (ca.data || []).filter(f => Number(f.anio) === a), filasP = (ca.data || []).filter(f => Number(f.anio) === a - 1);
        falta = filasY.length ? '' : 'Falta guardar los cursos.';
        const orden = c => { const i = nivelI(c.nivel); return i >= 0 ? i * 10 + ((c.paralelo || 'A').charCodeAt(0) - 64) : 1000 + ctxOrden(c.nombre); };
        const enY = c => filasY.find(f => f.contexto_id === c.id);
        cursos = ctx.filter(c => c.tipo === 'curso' && enY(c)).map(c => ({ ...c, label: c.label || ctxNombreVisible(c.nombre), icono: c.icono || ctxIcono(c.nombre) }))
            .sort((x, y) => orden(x) - orden(y));
        jefaturas = ctx.filter(c => c.tipo === 'jefatura' && enY(c));
        const fj = filasY.find(f => f.jefatura);
        jefCurso = fj ? fj.contexto_id : null;
        ctxPrev = {}; ctx.filter(c => filasP.some(f => f.contexto_id === c.id)).forEach(c => { ctxPrev[c.id] = c; });
        estudiantes = es.data || [];
        cursos.forEach(c => { listas[c.id] = []; });
        const mats = my.data || [];
        leidas = huella(mats);
        guardada = mats.length > 0;
        mats.forEach(m => { if (listas[m.contexto_id] && m.estudiante) listas[m.contexto_id].push(entrada(m.estudiante, { id: m.id, posicion: m.posicion, estado: m.estado })); });
        subenDe = (mp.data || []).filter(m => m.estudiante && ctxPrev[m.contexto_id]);
        if (!guardada && !falta) cursos.forEach(c => { listas[c.id] = suben(c); });
        if (!sel || !curso(sel)) sel = cursos[0] ? cursos[0].id : null;
        pintar();
    }

    // Los del año anterior que suben a este curso: del nivel de abajo, misma letra o, si esa letra no está, al primero.
    function suben(c) {
        const i = nivelI(c.nivel);
        if (i < 1) return [];
        const mismos = cursos.filter(x => x.nivel === c.nivel);
        const yaEstan = new Set(Object.values(listas).flat().map(e => e.est.id));
        return subenDe.filter(m => {
            const cp = ctxPrev[m.contexto_id];
            if (!cp || cp.nivel !== CTX_NIVELES[i - 1] || yaEstan.has(m.estudiante.id)) return false;
            const destino = mismos.find(x => x.paralelo && x.paralelo === cp.paralelo) || mismos[0];
            return destino.id === c.id;
        }).map(m => entrada(m.estudiante, null, ctxPrev[m.contexto_id].label || ctxNombreVisible(ctxPrev[m.contexto_id].nombre)));
    }

    // ── Pegar la lista del colegio ──
    function separar(linea) {
        let t = linea.replace(/^\s*\d+[\s.)\-–]*/, '').trim();
        const titulo = s => s.toLowerCase().replace(/(^|[\s-])([a-zñáéíóúü])/g, (m, a, b) => a + b.toUpperCase());
        if (!t) return null;
        let nombre, apellido;
        const cols = t.split('\t').map(x => x.trim()).filter(Boolean).filter(x => !/^\d+$/.test(x));
        if (cols.length >= 3) { apellido = cols[0] + ' ' + cols[1]; nombre = cols.slice(2).join(' '); }
        else if (cols.length === 2) { apellido = cols[0]; nombre = cols[1]; }
        else if (t.includes(',')) { [apellido, nombre] = t.split(',').map(x => x.trim()); }
        else {
            const w = t.split(/\s+/);
            if (w.length < 2) return null;
            // En Chile van dos apellidos: con 3 palabras o más, dos son apellidos. La lista del colegio (en mayúsculas y
            // con 3 o más palabras) parte por los apellidos; lo demás, por el nombre.
            const nApe = w.length >= 3 ? 2 : 1;
            if (t === t.toUpperCase() && w.length >= 3) { apellido = w.slice(0, nApe).join(' '); nombre = w.slice(nApe).join(' '); }
            else { nombre = w.slice(0, w.length - nApe).join(' '); apellido = w.slice(w.length - nApe).join(' '); }
        }
        if (!nombre) return null;
        const mayus = t === t.toUpperCase();
        return { nombre: mayus ? titulo(nombre) : nombre, apellido: mayus ? titulo(apellido || '') : (apellido || '') };
    }
    // Calza si las palabras de uno están todas en el otro (la lista del colegio trae los dos nombres y apellidos).
    function calza(e, w) {
        const p = palabras(nombreDe(e));
        return p.length && (p.every(x => w.includes(x)) || w.every(x => p.includes(x)));
    }
    function revisarPegado(texto) {
        const actual = listas[sel].filter(e => !e.quitar && !(e.mat && e.mat.estado === 'retirado'));
        const usados = new Set(), duda = new Set(), r = { siguen: [], nuevos: [], traer: [], fuera: [], dudas: [] };
        const enOtros = cursos.filter(c => c.id !== sel).flatMap(c => listas[c.id].filter(e => !e.quitar && !(e.mat && e.mat.estado === 'retirado')).map(e => ({ e, c })));
        const enAnio = new Set(Object.values(listas).flat().filter(activa).map(e => e.est.id).filter(Boolean));
        texto.split(/\r?\n/).forEach(l => {
            const p = separar(l);
            if (!p) return;
            const w = palabras(nombreDe(p));
            // Con dos que calzan, se prefiere el de nombre exacto; si sigue la duda, no se aplica: se avisa.
            const uno = l => { const exacto = l.length > 1 ? l.filter(x => clave(x.est || x) === clave(p)) : []; return exacto.length === 1 ? exacto : l; };
            const aqui = uno(actual.filter(e => !usados.has(e.k) && calza(e.est, w)));
            if (aqui.length === 1) { usados.add(aqui[0].k); r.siguen.push(aqui[0]); return; }
            const otro = uno(enOtros.filter(x => !usados.has(x.e.k) && calza(x.e.est, w)).map(x => Object.assign(x, { est: x.e.est })));
            if (otro.length === 1) { usados.add(otro[0].e.k); r.traer.push(otro[0]); return; }
            const conocido = uno(estudiantes.filter(e => !enAnio.has(e.id) && !usados.has(e.id) && calza(e, w)));
            if (aqui.length > 1 || otro.length > 1 || conocido.length > 1) { r.dudas.push(nombreDe(p)); aqui.forEach(e => duda.add(e.k)); return; }
            if (conocido.length === 1) { usados.add(conocido[0].id); r.nuevos.push({ est: conocido[0], conocido: true }); return; }
            if (r.nuevos.some(n => clave(n.est) === clave(p))) return;
            r.nuevos.push({ est: p });
        });
        r.fuera = actual.filter(e => !usados.has(e.k) && !duda.has(e.k));   // con duda, nadie sale
        return r;
    }
    function aplicarPegado(r) {
        r.fuera.forEach(quitar);
        r.traer.forEach(x => { listas[x.c.id] = listas[x.c.id].filter(e => e !== x.e); if (x.e.mat && !prueba) { x.e.quitar = true; listas[x.c.id].push(x.e); } listas[sel].push(entrada(x.e.est)); });
        r.nuevos.forEach(n => listas[sel].push(entrada(n.est)));
        panel = null; cambio();
    }

    // En un año en curso, el que ya tenía matrícula queda retirado al guardar; el recién agregado simplemente sale.
    function quitar(e) {
        const l = listas[sel];
        if (e.mat && e.mat.estado === 'activo' && !prueba) e.quitar = true;
        else l.splice(l.indexOf(e), 1);
    }
    function mover(e, destino) {
        quitar(e);
        listas[destino].push(entrada(e.est));
        cambio();
    }
    function agregar(est) {
        const ya = !est.id && estudiantes.filter(x => clave(x) === clave(est));
        if (ya && ya.length === 1) est = ya[0];   // el mismo nombre exacto: el estudiante que ya existe
        const enAnio = Object.values(listas).flat().find(x => x.est.id && x.est.id === est.id && activa(x));
        if (enAnio) return 'Ya está en ' + curso(Object.keys(listas).find(id => listas[id].includes(enAnio))).label + '.';
        listas[sel].push(entrada(est));
        panel = null; cambio();
        return '';
    }

    // ── Guardar ──
    async function guardar(fila) {
        if (falta) throw new Error(falta);
        const { data: fy, error: e0 } = await sb.from('contexto_anios').select('contexto_id').eq('anio', anio);
        if (e0) throw e0;
        if (cursos.some(c => listas[c.id].length && !fy.some(f => f.contexto_id === c.id)))
            throw new Error('Falta volver a abrir las listas: los cursos del año cambiaron.');
        // El Libro ya usa este año desde el 1 de enero: si allí cambió una matrícula, no se guarda encima
        const { data: antes, error: eA } = await sb.from('libro_matriculas').select('*').eq('anio_id', fila.id);
        if (eA) throw eA;
        if (huella(antes) !== leidas) throw new Error('Falta volver a abrir Configuración: las listas cambiaron en otra parte.');
        const todas = cursos.flatMap(c => listas[c.id].map(e => ({ e, c })));
        const nuevos = todas.filter(x => !x.e.est.id || x.e.est.crear);
        nuevos.forEach(x => { if (!x.e.est.id) { x.e.est.id = crypto.randomUUID(); x.e.est.crear = true; } });
        const crear = nuevos.filter(x => x.e.est.crear);
        if (crear.length) {
            const { error } = await sb.from('libro_estudiantes').upsert(crear.map(x => ({ id: x.e.est.id, nombre: x.e.est.nombre, apellido: x.e.est.apellido })), { onConflict: 'id', ignoreDuplicates: true });
            if (error) throw error;
            crear.forEach(x => { delete x.e.est.crear; creados.add(x.e.est.id); });
        }
        if (prueba) {
            // Año de prueba: los activos se guardan de nuevo, con el n° de lista por apellido. Los retirados en el Libro se
            // quedan como están, con su número. Sin fecha de ingreso: así el Libro los muestra también antes de marzo.
            const filas = [];
            cursos.forEach(c => {
                const ocupadas = new Set(antes.filter(m => m.estado === 'retirado' && m.contexto_id === c.id).map(m => m.posicion));
                let pos = 0;
                listas[c.id].filter(activa).sort(porApellido).forEach(e => {
                    do pos++; while (ocupadas.has(pos));
                    filas.push({ estudiante_id: e.est.id, anio_id: fila.id, contexto_id: c.id, posicion: pos, estado: 'activo', fecha_ingreso: null });
                });
            });
            const { error: e1 } = await sb.from('libro_matriculas').delete().eq('anio_id', fila.id).eq('estado', 'activo');
            if (e1) throw e1;
            if (filas.length) {
                const { error: e2 } = await sb.from('libro_matriculas').insert(filas);
                if (e2) {                                       // no entraron: vuelven las que estaban
                    const activas = antes.filter(m => m.estado === 'activo');
                    if (activas.length) await sb.from('libro_matriculas').insert(activas);
                    throw e2;
                }
            }
        } else {
            // Año en curso: como el Libro. Primero los retiros (nadie queda dos veces activo), después los que llegan.
            const retirar = todas.filter(x => x.e.quitar && x.e.mat).map(x => x.e.mat.id);
            if (retirar.length) {
                const { error } = await sb.from('libro_matriculas').update({ estado: 'retirado', fecha_retiro: hoy() }).in('id', retirar);
                if (error) throw error;
            }
            const filas = [];
            cursos.forEach(c => {
                let pos = listas[c.id].reduce((mx, e) => Math.max(mx, e.mat ? e.mat.posicion : 0), 0);
                listas[c.id].filter(e => !e.mat).forEach(e => filas.push({ estudiante_id: e.est.id, anio_id: fila.id, contexto_id: c.id,
                    posicion: ++pos, estado: 'activo', fecha_ingreso: hoy() }));
            });
            if (filas.length) { const { error } = await sb.from('libro_matriculas').insert(filas); if (error) throw error; }
        }
        // Los que se crearon aquí y después se quitaron no quedan sueltos
        const enListas = new Set(todas.map(x => x.e.est.id));
        const sueltos = [...creados].filter(id => !enListas.has(id));
        if (sueltos.length && !(await sb.from('libro_estudiantes').delete().in('id', sueltos)).error) sueltos.forEach(id => creados.delete(id));
        // Orientación y Enlaces: la lista del curso de jefatura del año (en un año en curso, solo si aún no tienen)
        if (jefCurso) {
            const { data: hay } = await sb.from('libro_contexto_poblacion').select('contexto_id').eq('anio_id', fila.id);
            const poner = jefaturas.filter(j => prueba || !(hay || []).some(h => h.contexto_id === j.id))
                .map(j => ({ anio_id: fila.id, contexto_id: j.id, poblacion_ctx_id: jefCurso }));
            if (poner.length) { const { error } = await sb.from('libro_contexto_poblacion').upsert(poner, { onConflict: 'anio_id,contexto_id' }); if (error) throw error; }
        }
        await cargar(anio, editable, fila, filasAnios.some(f => f.id === fila.id) ? filasAnios : [...filasAnios, fila]);
        guardada = true;
    }

    // ── Dibujo ──
    const el = (tag, cls, txt) => { const e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; };
    const vigentes = id => listas[id].filter(e => !e.quitar && !(e.mat && e.mat.estado === 'retirado'));
    function pintar() {
        const c = caja.caja;
        if (!c) return;
        c.innerHTML = '';
        if (falta) { c.append(el('p', 'cur-tenue', falta)); return; }
        if (!cursos.length) { c.append(el('p', 'cur-tenue', 'Este año no tiene cursos. Los talleres se arman en el Libro.')); return; }
        const caja2 = el('div', 'lis');
        const col = el('div', 'lis-cursos');
        cursos.forEach(cu => {
            const b = el('button', 'lis-curso' + (cu.id === sel ? ' activo' : ''));
            b.append(el('span', '', cu.icono + ' ' + cu.label), el('span', 'lis-n', String(vigentes(cu.id).length)));
            b.onclick = () => { sel = cu.id; panel = null; pintar(); };
            col.append(b);
        });
        caja2.append(col, pintarLista());
        c.append(caja2);
    }
    function pintarLista() {
        const cu = curso(sel), l = listas[sel], d = el('div', 'lis-lista');
        if (editable) {
            const barra = el('div', 'lis-barra');
            const bA = el('button', 'cur-agregar' + (panel && panel.tipo === 'agregar' ? ' activo' : ''), '＋ Agregar');
            bA.onclick = () => { panel = panel && panel.tipo === 'agregar' ? null : { tipo: 'agregar' }; pintar(); const i = caja.caja.querySelector('.lis-agregar input'); if (i) i.focus(); };
            const bP = el('button', 'cur-agregar' + (panel && panel.tipo === 'pegar' ? ' activo' : ''), 'Pegar lista');
            bP.onclick = () => { panel = panel && panel.tipo === 'pegar' ? null : { tipo: 'pegar' }; pintar(); const t = caja.caja.querySelector('.lis-pegar textarea'); if (t) t.focus(); };
            const des = [...new Set(l.filter(e => e.de && !e.mat).map(e => e.de))];
            barra.append(bA, bP, el('span', 'cur-tenue lis-de', des.length ? 'vienen de ' + des.join(' y ') + ' ' + (anio - 1) : ''));
            d.append(barra);
            if (panel && panel.tipo === 'agregar') d.append(pintarAgregar());
            if (panel && panel.tipo === 'pegar') d.append(pintarPegar());
        }
        const orden = prueba ? l.slice().sort(porApellido)
            : l.slice().sort((a, b) => (a.mat ? 0 : 1) - (b.mat ? 0 : 1) || (a.mat && b.mat ? a.mat.posicion - b.mat.posicion : 0));
        const activos = orden.filter(e => !e.quitar && !(e.mat && e.mat.estado === 'retirado'));
        const fuera = orden.filter(e => !activos.includes(e));
        let sig = l.reduce((mx, e) => Math.max(mx, e.mat ? e.mat.posicion : 0), 0);
        [...activos, ...fuera].forEach((e, i) => {
            const f = el('div', 'lis-fila' + (activos.includes(e) ? '' : ' fuera'));
            const num = prueba ? i + 1 : e.mat ? e.mat.posicion : ++sig;
            f.append(el('span', 'lis-num', activos.includes(e) || e.mat ? String(num) : ''), el('span', 'cur-nom', nombreDe(e.est)));
            if (e.quitar) f.append(el('span', 'cur-tenue', 'se retira al guardar'));
            else if (e.mat && e.mat.estado === 'retirado') f.append(el('span', 'cur-tenue', 'retirado'));
            else if (!e.mat && !e.de && (!e.est.id || e.est.crear)) f.append(el('span', 'cur-nuevo', 'nuevo'));
            if (editable && activos.includes(e)) {
                const acc = el('span', 'lis-acc');
                cursos.filter(x => x.nivel && x.nivel === cu.nivel && x.id !== sel).forEach(x => {
                    const b = el('button', '', '→ ' + (x.paralelo || x.label)); b.title = 'Mover a ' + x.label;
                    b.onclick = () => mover(e, x.id); acc.append(b);
                });
                const q = el('button', '', '✕'); q.title = 'Quitar';
                q.onclick = () => { quitar(e); cambio(); };
                acc.append(q);
                f.append(acc);
            } else if (editable && e.quitar) {
                const acc = el('span', 'lis-acc'), b = el('button', '', 'Deshacer');
                // Si se había movido a otro paralelo, la copia nueva sale de allá
                b.onclick = () => { cursos.forEach(c => { listas[c.id] = listas[c.id].filter(x => x.mat || x.est.id !== e.est.id); }); e.quitar = false; cambio(); };
                acc.append(b); f.append(acc);
            }
            d.append(f);
        });
        if (!activos.length) {
            d.append(el('p', 'cur-tenue lis-vacio', 'Sin estudiantes.'));
            const traer = editable ? suben(cu) : [];
            if (traer.length) {
                const b = el('button', 'cur-agregar lis-traer', `Traer los que suben (${traer.length})`);
                b.onclick = () => { listas[sel].push(...traer); cambio(); };
                d.append(b);
            }
        }
        return d;
    }
    function pintarAgregar() {
        const p = el('div', 'cur-panel lis-agregar');
        const fila = el('div', 'cur-taller');
        const campo = (txt) => { const l = el('label', 'cur-campo', txt), i = el('input'); l.append(i); fila.append(l); return i; };
        const iN = campo('Nombres'), iA = campo('Apellidos');
        const sug = el('div', 'lis-sug'), err = el('div', 'cur-error');
        const enAnio = new Set(Object.values(listas).flat().filter(activa).map(e => e.est.id).filter(Boolean));
        const buscar = () => {
            sug.innerHTML = '';
            const w = palabras(iN.value + ' ' + iA.value);
            if (!w.length) return;
            estudiantes.filter(e => !enAnio.has(e.id) && w.every(x => palabras(nombreDe(e)).some(y => y.startsWith(x)))).slice(0, 6).forEach(e => {
                const prev = subenDe.find(m => m.estudiante.id === e.id), cp = prev && ctxPrev[prev.contexto_id];
                const b = el('button', 'lis-uno', nombreDe(e) + (cp ? ` · ${cp.label || ctxNombreVisible(cp.nombre)} ${anio - 1}` : ''));
                b.onclick = () => { err.textContent = agregar(e); };
                sug.append(b);
            });
        };
        const listo = () => {
            const est = { nombre: iN.value.trim().replace(/\s+/g, ' '), apellido: iA.value.trim().replace(/\s+/g, ' ') };
            if (!est.nombre || !est.apellido) { err.textContent = 'Escribe nombres y apellidos.'; return; }
            err.textContent = agregar(est);
        };
        [iN, iA].forEach(i => { i.oninput = buscar; i.onkeydown = ev => { if (ev.key === 'Enter') listo(); }; });
        const pie = el('div', 'cur-pie'), si = el('button', 'cur-si', 'Agregar'), no = el('button', 'cur-no', 'Cancelar');
        si.onclick = listo; no.onclick = () => { panel = null; pintar(); };
        pie.append(si, no);
        p.append(fila, sug, err, pie);
        return p;
    }
    function pintarPegar() {
        const p = el('div', 'cur-panel lis-pegar');
        if (!panel.r) {
            const t = el('textarea'); t.rows = 8; t.placeholder = 'Un estudiante por línea';
            t.value = panel.texto || '';
            const pie = el('div', 'cur-pie'), si = el('button', 'cur-si', 'Revisar'), no = el('button', 'cur-no', 'Cancelar');
            si.onclick = () => { panel.texto = t.value; panel.r = revisarPegado(t.value); pintar(); };
            no.onclick = () => { panel = null; pintar(); };
            pie.append(si, no);
            p.append(t, pie);
            return p;
        }
        const r = panel.r;
        const grupo = (tit, nombres) => {
            if (!nombres.length) return;
            const g = el('div', 'lis-grupo');
            g.append(el('div', 'cur-grupo', `${tit} (${nombres.length})`), el('div', '', nombres.join(' · ')));
            p.append(g);
        };
        p.append(el('div', 'cur-dice', `Siguen ${r.siguen.length}.`));
        grupo('Nuevos', r.nuevos.map(n => nombreDe(n.est) + (n.conocido ? ' (ya estuvo en la escuela)' : '')));
        grupo('Vienen de otro curso', r.traer.map(x => `${nombreDe(x.e.est)} (${x.c.label})`));
        grupo('Más de uno calza: agrégalos a mano', r.dudas);
        grupo(prueba ? 'Ya no están: salen de la lista' : 'Ya no están: quedan retirados', r.fuera.map(e => nombreDe(e.est)));
        const pie = el('div', 'cur-pie'), si = el('button', 'cur-si', 'Aplicar'), atras = el('button', 'cur-no', 'Volver'), no = el('button', 'cur-no', 'Cancelar');
        si.onclick = () => aplicarPegado(r);
        atras.onclick = () => { panel.r = null; pintar(); };
        no.onclick = () => { panel = null; pintar(); };
        pie.append(si, atras, no);
        p.append(pie);
        return p;
    }

    window.Listas = {
        iniciar, cargar, guardar,
        sucio: () => sucio, guardada: () => guardada, falta: () => !!falta, prueba: () => prueba,
        cuantos: () => cursos.reduce((n, c) => n + vigentes(c.id).length, 0),
        _separar: separar,
    };
})();
