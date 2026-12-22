// ═══════════════════════════════════════════════════════════════════════
// Calendario — eventos con fecha del Dashboard (deuda JZ, 2026-11-30)
// Evaluaciones, actividades, feriados, licencias, días administrativos y otros, de un curso o
// de todo el colegio, de un día o varios (tabla `calendario_eventos`). Las evaluaciones del
// Libro (`libro_evaluaciones`) se leen solas: no se escriben dos veces.
// Etapa 1: solo se ven. Feriado, licencia y administrativo = días sin clases.
//
// Uso:
//   Calendario.conectar(sb)
//   await Calendario.cargar('2026-01-01', '2026-12-31')
//   Calendario.delDia('2026-12-08')      → [evento…] (los del Libro con libro: true)
//   Calendario.sinClases('2026-12-08')   → el evento que deja el día sin clases, o null
//   Calendario.tipo('feriado')           → { id, nombre, fondo, texto, borde, sinClases, reemplazo }
//                                          reemplazo (KG): el administrativo; el día se pinta, pero la clase existe (la hace un colega)
//   Calendario.sinClases('2026-12-08', cid) → el evento que deja sin clases a ese curso ese día (media jornada: solo
//                                           los cursos marcados en `clases`; sin cid: solo un día completo)
//   Calendario.texto(evento)             → "Navidad" · "Administrativo (mañana)" · "Licencia"
//   Calendario.editar(evento | { fecha }, { cursos: () => [{ id, texto }], clasesDelDia: iso => [{ id, texto }] })
//     opc.alGuardar(evento, nuevo) (opcional, KF): se llama después de guardar (el Dashboard ofrece los links de reemplazo)
//   Calendario.alCambiar(cb)             → se llama al guardar, borrar o llegar un cambio de otro equipo
//   Calendario.vacaciones('2026-07-01')  → el Feriado de todo el colegio cuyo título parte con "Vacaciones" que cubre
//                                          ese día, o null (LD: el día se ve solo como vacaciones, sin cursos)
//   Calendario.avisosClases(sb, [{ el, fecha, cid }]) → bajo el encabezado de cada clase de la bitácora, por qué no hubo
//                                          clase o la hizo un colega (LI: Cursos PC y celular, 🕘 Historial del Plan)
//   const motivo = await Calendario.motivos(sb) → motivo(iso, cid) = por qué ese curso no tuvo clase ese día, o null:
//                                          { texto, nota, hayClase, marca, escribe, fuera } (hayClase: el administrativo, la hace un
//                                          colega; marca: "feriado" | "vacaciones" | "licencia médica"; escribe: la licencia; fuera:
//                                          fuera del año escolar). Lo mismo que pinta el Dashboard (OA, OE)
//   Calendario.motivosCopia()            → lo mismo al tiro, con la última copia del equipo (celular sin señal)
//   Calendario.quitarSinClases(sb, entradas, motivo, cid) → las entradas de una bitácora sin las clases vacías de fuera
//                                          del año escolar (OA). A las demás de un día sin clases les anota E.marca y, si es
//                                          feriado o vacaciones y está vacía, E.libre = se ve en una sola línea, sin escribir
//                                          (OE; con texto, audios o archivos se ve completa)
//   Calendario.marcar(E, motivo, cid)    → lo mismo para una entrada, sin mirar archivos (celular sin señal)
//   Calendario.marcaHtml(E)              → ' (feriado)' en itálica para poner junto a la fecha, o ''
//   Calendario.diaLibre('2026-12-25')     → { evento, vacaciones, emoji } si es vacaciones o un feriado de todo el colegio
//                                          (💤), una licencia médica (🤒, LJ) o fuera del año escolar (LL: 📋 Sin clases
//                                          tras el 2º semestre hasta el 31/12; ☀️ Vacaciones de verano hasta el 1er
//                                          semestre; evento.sintetico), o null (LD: esos días se ven sin cursos)
//   Calendario.emojiVacaciones(evento)   → HTML: ❄️ invierno · bandera dibujada septiembre (Iconos.chile) · 🏖️ otras
// ═══════════════════════════════════════════════════════════════════════
(function () {
    'use strict';
    const TIPOS = [
        { id: 'evaluacion',     nombre: 'Evaluación',     fondo: '#e6f1fb', texto: '#0c447c', borde: '#b5d4f4' },
        { id: 'actividad',      nombre: 'Actividad',      fondo: '#e1f5ee', texto: '#085041', borde: '#9fe1cb' },
        { id: 'feriado',        nombre: 'Feriado',        fondo: '#fcebeb', texto: '#791f1f', borde: '#f7c1c1', sinClases: true },
        { id: 'licencia',       nombre: 'Licencia médica',       fondo: '#faeeda', texto: '#633806', borde: '#fac775', sinClases: true },
        { id: 'administrativo', nombre: 'Administrativo', fondo: '#eeedfe', texto: '#3c3489', borde: '#cecbf6', sinClases: true, reemplazo: true },   // KG: la clase la hace un colega (no se saltan pendientes)
        { id: 'otro',           nombre: 'Otro',           fondo: '#f1efe8', texto: '#444441', borde: '#d3d1c7' },
    ];
    const tipo = id => TIPOS.find(t => t.id === id) || TIPOS[TIPOS.length - 1];
    // KB: jornada ('completa' | 'manana' | 'tarde') y clases (cursos sin clase ese día; null = todos). Si las columnas
    // aún no existen en Supabase, se lee sin ellas (todo es jornada completa).
    let COLS = 'id, tipo, titulo, fecha, fecha_fin, contexto_id, nota, jornada, clases, updated_at';
    const COLS_BASE = 'id, tipo, titulo, fecha, fecha_fin, contexto_id, nota, updated_at';
    let conJornada = true;
    const JORNADA = { manana: 'mañana', tarde: 'tarde' };
    const conTitulo = t => !['licencia', 'administrativo'].includes(t);   // KB: licencia y administrativo no piden título
    // LJ: la licencia médica es siempre de día completo (uno o varios días); solo el administrativo tiene media jornada
    const conMedia = t => tipo(t).sinClases && t !== 'feriado' && t !== 'licencia';
    function texto(e) {
        const t = tipo(e.tipo);
        const base = (conTitulo(e.tipo) && e.titulo) || (t.sinClases ? t.nombre : e.titulo || t.nombre);
        return base + (conMedia(e.tipo) && JORNADA[e.jornada] ? ` (${JORNADA[e.jornada]})` : '');
    }

    let sb = null;
    let eventos = [];        // de calendario_eventos
    let libro = [];          // de libro_evaluaciones (solo lectura)
    let anios = [];          // LL: { anio, s1_inicio, s2_fin } de libro_anios (⚙️ Configuración)
    let rango = null;
    let falta = false;       // la tabla aún no existe en Supabase
    const oyentes = [];
    const avisar = () => oyentes.forEach(cb => { try { cb(); } catch (e) { console.error(e); } });

    function conectar(cliente) {
        if (sb || !cliente) return;
        sb = cliente;
        // LL: ⚙️ Configuración guardó otras fechas del año → se vuelve a leer
        try { new BroadcastChannel('profe-semestres').onmessage = () => { if (rango) cargar(rango[0], rango[1]).then(avisar); }; } catch (_) {}
        if (window.TiempoReal) TiempoReal.alVolver(() => { if (rango) cargar(rango[0], rango[1]).then(avisar); });
    }
    // Al instante entre equipos: solo cuando la tabla ya existe (un canal fallido haría que
    // TiempoReal creyera la conexión cortada para siempre)
    let escuchando = false;
    function escuchar() {
        if (escuchando || !window.TiempoReal) return;
        escuchando = true;
        {
            TiempoReal.escuchar('calendario_eventos', ({ evento, nuevo, viejo }) => {
                const id = (nuevo && nuevo.id) || (viejo && viejo.id);
                eventos = eventos.filter(e => e.id !== id);
                if (evento !== 'DELETE' && nuevo) eventos.push(nuevo);
                avisar();
            });
        }
    }

    async function cargar(desde, hasta) {
        rango = [desde, hasta];
        if (!sb) return;
        const leer = cols => sb.from('calendario_eventos').select(cols).lte('fecha', hasta).or(`fecha.gte.${desde},fecha_fin.gte.${desde}`);
        let [ev, lb, an] = await Promise.all([
            leer(COLS),
            sb.from('libro_evaluaciones').select('id, nombre, fecha, contexto_id, estado')
                .gte('fecha', desde).lte('fecha', hasta),
            sb.from('libro_anios').select('anio, s1_inicio, s2_fin'),
        ]);
        if (!an.error) anios = an.data || [];
        if (ev.error && conJornada) {        // aún sin las columnas de la jornada (KB)
            const ev2 = await leer(COLS_BASE);
            if (!ev2.error) { ev = ev2; conJornada = false; COLS = COLS_BASE; }
        }
        falta = !!ev.error;
        if (!ev.error) { eventos = ev.data || []; escuchar(); }
        if (!lb.error) libro = (lb.data || []).map(x => ({
            id: 'libro:' + x.id, libro: true, tipo: 'evaluacion', titulo: x.nombre,
            fecha: x.fecha, fecha_fin: null, contexto_id: x.contexto_id, nota: '',
        }));
    }

    const cubre = (e, iso) => e.fecha <= iso && (e.fecha_fin || e.fecha) >= iso;
    const orden = (a, b) => (tipo(b.tipo).sinClases ? 1 : 0) - (tipo(a.tipo).sinClases ? 1 : 0)
        || TIPOS.indexOf(tipo(a.tipo)) - TIPOS.indexOf(tipo(b.tipo))
        || String(a.titulo).localeCompare(String(b.titulo));
    function delDia(iso) { return eventos.filter(e => cubre(e, iso)).concat(libro.filter(e => cubre(e, iso))).sort(orden); }
    // Un día sin clases para un curso (cid) o, sin cid, el día completo (todos los cursos)
    const afecta = (e, cid) => !Array.isArray(e.clases) || !e.clases.length ? true : cid ? e.clases.includes(cid) : false;
    function sinClases(iso, cid) { return eventos.find(e => cubre(e, iso) && tipo(e.tipo).sinClases && afecta(e, cid)) || null; }
    // LD: vacaciones = Feriado de todo el colegio con título "Vacaciones…" (los anota ⚙️ Configuración)
    const esVacaciones = e => e && e.tipo === 'feriado' && !e.contexto_id && /^vacaciones/i.test(String(e.titulo || '').trim());
    function vacaciones(iso) { return eventos.find(e => cubre(e, iso) && esVacaciones(e)) || null; }
    // HTML: la bandera es un dibujo propio (Iconos.chile; Windows no dibuja banderas)
    const emojiVacaciones = e => /invierno/i.test(e?.titulo || '') ? '❄️' : /septiembre/i.test(e?.titulo || '') ? (window.Iconos?.chile || '🇨🇱') : '🏖️';
    // LD: día libre de todo el colegio = vacaciones o un feriado completo (💤); el día se ve sin cursos
    // LL: fuera del año escolar (fechas de ⚙️ Configuración). Del día siguiente al término del 2º semestre hasta el
    // 31 de diciembre: 📋 Sin clases (hay trabajo administrativo); del 1 de enero al día antes del inicio del 1er
    // semestre: ☀️ Vacaciones de verano. Un año sin esas fechas no cambia nada.
    function fueraDeAnio(iso, lista = anios) {
        const a = lista.find(x => String(x.anio) === iso.slice(0, 4));
        const ev = (titulo, vac) => ({ id: null, sintetico: true, tipo: vac ? 'feriado' : 'otro', titulo, fecha: iso, contexto_id: null, nota: '' });
        if (a && a.s2_fin && iso > a.s2_fin) return { evento: ev('Sin clases', false), vacaciones: false, finAnio: true, emoji: '📋' };
        if (a && a.s1_inicio && iso < a.s1_inicio) return { evento: ev('Vacaciones de verano', true), vacaciones: true, emoji: '☀️' };
        const ant = lista.find(x => String(x.anio) === String(+iso.slice(0, 4) - 1));
        if (!(a && a.s1_inicio) && ant && ant.s2_fin) return { evento: ev('Vacaciones de verano', true), vacaciones: true, emoji: '☀️' };
        return null;
    }
    function diaLibre(iso) {
        const fa = fueraDeAnio(iso);
        if (fa) return fa;
        const v = vacaciones(iso);
        if (v) return { evento: v, vacaciones: true, emoji: emojiVacaciones(v) };
        const f = eventos.find(e => cubre(e, iso) && e.tipo === 'feriado' && !e.contexto_id && afecta(e));
        if (f) return { evento: f, vacaciones: false, emoji: '💤' };
        const l = eventos.find(e => cubre(e, iso) && e.tipo === 'licencia');   // LJ: licencia médica, días completos
        return l ? { evento: l, vacaciones: false, licencia: true, emoji: '🤒' } : null;
    }

    // ── Etapa 2: un día sin clases recién anotado saca los pendientes de sus clases ──
    // Los principales van a la siguiente clase real de su curso (Pendientes.proximaClase ya salta
    // los días sin clases) y sus subpendientes con ellos. Al borrar el evento no vuelven.
    async function moverPendientes(desde, hasta, clases) {
        if (!window.Pendientes?.proximaClase) return 0;
        try {
            let q = sb.from('sesiones').select('id').gte('fecha', desde).lte('fecha', hasta);
            if (Array.isArray(clases) && clases.length) q = q.in('contexto_id', clases);
            const { data: ses } = await q;
            const ids = (ses || []).map(s => s.id);
            if (!ids.length) return 0;
            const { data: pend } = await sb.from('pendientes').select('id, contexto_id')
                .in('sesion_id', ids).eq('categoria', 'tarea_proxima').eq('estado', 'activo').is('padre_id', null);
            const porCurso = {};
            (pend || []).forEach(p => (porCurso[p.contexto_id] ||= []).push(p.id));
            let n = 0;
            for (const [cid, lista] of Object.entries(porCurso)) {
                const dest = await Pendientes.proximaClase(cid, { despuesDe: hasta });
                if (!dest.sesion_id) continue;
                const r = await sb.from('pendientes').update({ sesion_id: dest.sesion_id }).in('id', lista);
                if (r.error) continue;
                await sb.from('pendientes').update({ sesion_id: dest.sesion_id }).in('padre_id', lista);
                n += lista.length;
            }
            return n;
        } catch (e) { console.error(e); return 0; }
    }
    function mensaje(txt) {
        if (window.TiempoReal?.aviso) TiempoReal.aviso(txt); else alert(txt);
    }

    // Un día sin clases que cubre la fecha (consulta directa: para el Plan, sin cargar el año)
    async function buscarSinClases(iso, cid) {
        if (!sb) return null;
        const q = cols => sb.from('calendario_eventos').select(cols)
            .in('tipo', TIPOS.filter(t => t.sinClases).map(t => t.id))
            .lte('fecha', iso).or(`fecha_fin.gte.${iso},fecha.eq.${iso}`);
        let r = await q(COLS);
        if (r.error && COLS !== COLS_BASE) r = await q(COLS_BASE);
        return r.error ? null : (r.data || []).find(e => afecta(e, cid || null) || (!cid && afecta(e))) || null;
    }

    // ── Ventana del evento ────────────────────────────────────────────────
    let estilo = false;
    function ponerEstilo() {
        if (estilo) return; estilo = true;
        const s = document.createElement('style');
        s.textContent = `
.calv-fondo{position:fixed;inset:0;background:rgba(15,23,42,.35);z-index:9000;display:flex;align-items:center;justify-content:center}
.calv{background:#fff;border-radius:12px;width:min(440px,94vw);padding:16px 18px;box-shadow:0 12px 32px rgba(0,0,0,.18);font-size:.88rem;color:#1e293b;display:flex;flex-direction:column;gap:12px}
.calv-tit{font-weight:800;font-size:.95rem}
.calv-tipos{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}
.calv-tipos button{font:inherit;font-size:.8rem;font-weight:600;border:1px solid #e2e8f0;background:#fff;border-radius:8px;padding:6px 4px;cursor:pointer;color:#475569}
.calv-tipos button.activo{border-width:2px;padding:5px 3px}
.calv label{display:flex;flex-direction:column;gap:4px;font-size:.72rem;font-weight:700;color:#64748b}
.calv input,.calv select,.calv textarea{font:inherit;font-size:.88rem;font-weight:400;color:#1e293b;border:1px solid #e2e8f0;border-radius:8px;padding:7px 9px}
.calv textarea{resize:vertical;min-height:48px}
.calv-fechas{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.calv-pie{display:flex;gap:8px;align-items:center}
.calv-pie .esp{flex:1}
.calv-pie button{font:inherit;font-size:.82rem;font-weight:600;border-radius:8px;padding:7px 14px;cursor:pointer;border:1px solid #e2e8f0;background:#fff;color:#334155}
.calv-pie .guardar{background:#2563eb;border-color:#2563eb;color:#fff}
.calv-pie .borrar{color:#b91c1c;border-color:transparent;background:none;padding-left:0}
.calv-error{color:#b91c1c;font-size:.78rem;min-height:1em}
.calv-jornada{display:flex;gap:6px}
.calv-jornada button{font:inherit;font-size:.8rem;font-weight:600;border:1px solid #e2e8f0;background:#fff;border-radius:8px;padding:5px 12px;cursor:pointer;color:#475569}
.calv-jornada button.activo{border:2px solid #3c3489;padding:4px 11px;color:#3c3489;background:#eeedfe}
.calv-clases{display:flex;flex-direction:column;gap:3px;font-size:.85rem;font-weight:400;color:#1e293b}
.calv-clases label{flex-direction:row;align-items:center;gap:6px;font-size:.85rem;font-weight:400;color:#1e293b}
.calv [hidden]{display:none!important}`;
        document.head.appendChild(s);
    }

    function editar(ev, opc = {}) {
        if (!sb) return;
        ponerEstilo();
        const nuevo = !ev.id;
        const d = { tipo: 'actividad', titulo: '', fecha: ev.fecha, fecha_fin: null, contexto_id: null, nota: '', ...ev };
        const cursos = (opc.cursos ? opc.cursos() : []);
        const fondo = document.createElement('div');
        fondo.className = 'calv-fondo';
        fondo.innerHTML = `<div class="calv" role="dialog" aria-label="Evento">
  <div class="calv-tit">${nuevo ? 'Nuevo evento' : 'Evento'}</div>
  <div class="calv-tipos">${TIPOS.map(t => `<button type="button" data-t="${t.id}">${t.nombre}</button>`).join('')}</div>
  <label class="calv-l-titulo">Título<input class="calv-titulo" maxlength="120"></label>
  <div class="calv-l-jornada"><label>Jornada</label><div class="calv-jornada"><button type="button" data-j="completa">Completa</button><button type="button" data-j="manana">Mañana</button><button type="button" data-j="tarde">Tarde</button></div></div>
  <div class="calv-l-clases"><label>Clases que no haces ese día</label><div class="calv-clases"></div></div>
  <label class="calv-curso">Curso<select>${['<option value="">Todo el colegio</option>']
      .concat(cursos.map(c => `<option value="${c.id}">${c.texto}</option>`)).join('')}</select></label>
  <div class="calv-fechas"><label>Desde<input type="date" class="calv-desde"></label><label>Hasta<input type="date" class="calv-hasta"></label></div>
  <label>Nota<textarea class="calv-nota" rows="2"></textarea></label>
  <div class="calv-error"></div>
  <div class="calv-pie"><button type="button" class="borrar"${nuevo ? ' hidden' : ''}>Borrar</button><span class="esp"></span>
    <button type="button" class="cancelar">Cancelar</button><button type="button" class="guardar">Guardar</button></div>
</div>`;
        const $ = s => fondo.querySelector(s);
        const inTit = $('.calv-titulo'), selCurso = $('.calv-curso select'), inDesde = $('.calv-desde'),
              inHasta = $('.calv-hasta'), inNota = $('.calv-nota'), err = $('.calv-error');
        let t = d.tipo, jornada = d.jornada || 'completa';
        const clasesSel = new Set(Array.isArray(d.clases) ? d.clases : []);
        // Media jornada (KB): las clases de ese día, para marcar las que no se hacen
        const pintarClases = () => {
            const media = conMedia(t) && jornada !== 'completa' && conJornada;
            $('.calv-l-jornada').hidden = !(conMedia(t) && conJornada);
            $('.calv-l-clases').hidden = !media;
            fondo.querySelectorAll('.calv-jornada button').forEach(b => b.classList.toggle('activo', b.dataset.j === jornada));
            if (media) {
                const L = opc.clasesDelDia ? opc.clasesDelDia(inDesde.value) : [];
                $('.calv-clases').innerHTML = L.length ? L.map(c => `<label><input type="checkbox" value="${c.id}"${clasesSel.has(c.id) ? ' checked' : ''}> ${c.texto}</label>`).join('')
                    : '<span style="color:#64748b">Ese día no tiene clases en el horario.</span>';
            }
            $('.calv-fechas label:last-child').hidden = media;     // media jornada = un solo día
        };
        const pintarTipo = () => {
            const ti = tipo(t);
            fondo.querySelectorAll('.calv-tipos button').forEach(b => {
                const on = b.dataset.t === t, bt = tipo(b.dataset.t);
                b.classList.toggle('activo', on);
                b.style.background = on ? bt.fondo : '#fff';
                b.style.color = on ? bt.texto : '#475569';
                b.style.borderColor = on ? bt.texto : '#e2e8f0';
            });
            $('.calv-curso').hidden = !!ti.sinClases;    // los días sin clases son de todo el colegio
            $('.calv-l-titulo').hidden = !conTitulo(t);  // licencia y administrativo: sin título, con su jornada (KB)
            pintarClases();
            inTit.placeholder = { evaluacion: 'Prueba de flauta', actividad: 'Acto de Navidad', feriado: 'Navidad',
                licencia: 'Licencia médica', administrativo: 'Día administrativo', otro: '' }[t] || '';
        };
        fondo.querySelector('.calv-tipos').addEventListener('click', e => {
            const b = e.target.closest('button[data-t]'); if (!b) return;
            t = b.dataset.t; pintarTipo(); inTit.focus();
        });
        inTit.value = d.titulo || '';
        selCurso.value = d.contexto_id || '';
        inDesde.value = d.fecha || '';
        inHasta.value = d.fecha_fin || d.fecha || '';
        inNota.value = d.nota || '';
        [inDesde, inHasta].forEach(f => f.addEventListener('click', () => { try { f.showPicker(); } catch (_) {} }));   // Mejora 9
        inDesde.addEventListener('change', () => { if (!inHasta.value || inHasta.value < inDesde.value) inHasta.value = inDesde.value; pintarClases(); });
        fondo.querySelector('.calv-jornada').addEventListener('click', e => {
            const b = e.target.closest('button[data-j]'); if (!b) return;
            jornada = b.dataset.j; pintarClases();
        });
        fondo.querySelector('.calv-clases').addEventListener('change', e => {
            if (e.target.type !== 'checkbox') return;
            if (e.target.checked) clasesSel.add(e.target.value); else clasesSel.delete(e.target.value);
        });
        pintarTipo();

        // KR: lo escrito no se pierde por un clic fuera o un Esc sin querer
        const estado = () => JSON.stringify([t, inTit.value, selCurso.value, inDesde.value, inHasta.value, inNota.value, jornada, [...clasesSel].sort()]);
        const inicial = estado();
        const cerrar = () => { fondo.remove(); document.removeEventListener('keydown', teclas, true); };
        const cerrarSiNada = () => {
            if (estado() === inicial || confirm(nuevo ? '¿Descartar el evento?' : '¿Descartar los cambios?')) cerrar();
        };
        const teclas = e => {
            if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); cerrarSiNada(); }
            else if (e.key === 'Enter' && (e.target.tagName !== 'TEXTAREA' || e.ctrlKey || e.metaKey)) { e.preventDefault(); guardar(); }   // KT: Ctrl + Enter también en la nota
        };
        document.addEventListener('keydown', teclas, true);
        fondo.addEventListener('mousedown', e => { if (e.target === fondo && estado() === inicial) cerrar(); });
        $('.cancelar').onclick = cerrar;

        let ocupado = false;
        async function guardar() {
            if (ocupado) return;
            err.textContent = '';
            if (!inDesde.value) { err.textContent = 'Falta la fecha.'; return; }
            if (inHasta.value && inHasta.value < inDesde.value) { err.textContent = '"Hasta" no puede ser antes de "Desde".'; return; }
            const ti = tipo(t);
            const media = conMedia(t) && jornada !== 'completa' && conJornada;
            const fila = {
                tipo: t,
                titulo: conTitulo(t) ? inTit.value.trim() || (ti.sinClases ? ti.nombre : '') : '',
                fecha: inDesde.value,
                fecha_fin: !media && inHasta.value && inHasta.value !== inDesde.value ? inHasta.value : null,
                contexto_id: ti.sinClases ? null : (selCurso.value || null),
                nota: inNota.value.trim(),
                updated_at: new Date().toISOString(),
                ...(conJornada ? { jornada: conMedia(t) ? jornada : 'completa', clases: media ? [...clasesSel] : null } : {}),
            };
            if (conTitulo(t) && !fila.titulo) { err.textContent = 'Escribe un título.'; inTit.focus(); return; }
            if (media && !fila.clases.length) { err.textContent = 'Marca las clases que no haces ese día.'; return; }
            ocupado = true;
            const r = nuevo
                ? await sb.from('calendario_eventos').insert(fila).select(COLS).single()
                : await sb.from('calendario_eventos').update(fila).eq('id', d.id).select(COLS).single();
            ocupado = false;
            if (r.error) {
                err.textContent = falta ? 'Falta crear la tabla del calendario en Supabase.' : 'No se pudo guardar. Revisa la conexión.';
                return;
            }
            eventos = eventos.filter(e => e.id !== r.data.id).concat(r.data);
            cerrar(); avisar();
            if (opc.alGuardar) try { opc.alGuardar(r.data, nuevo); } catch (_) {}   // 🔗 reemplazos (KF)
            if (ti.sinClases && !ti.reemplazo) {   // KG: el administrativo se entrega planificado: sus pendientes se quedan
                const n = await moverPendientes(r.data.fecha, r.data.fecha_fin || r.data.fecha, r.data.clases);
                if (n) mensaje(`${n} pendiente${n === 1 ? '' : 's'} de esos días se ${n === 1 ? 'movió' : 'movieron'} a la siguiente clase.`);
            }
        }
        $('.guardar').onclick = guardar;
        $('.borrar').onclick = async () => {
            if (!confirm('¿Borrar este evento?')) return;
            const r = await sb.from('calendario_eventos').delete().eq('id', d.id);
            if (r.error) { err.textContent = 'No se pudo borrar. Revisa la conexión.'; return; }
            eventos = eventos.filter(e => e.id !== d.id);
            cerrar(); avisar();
        };
        document.body.appendChild(fondo);
        inTit.focus();
    }

    // ── LI: en la bitácora, cada clase que no se hizo (o la hizo un colega) dice por qué ──
    // items = [{ el, fecha, cid }]: el aviso va justo después de `el` (el encabezado de la clase).
    // Consulta aparte (no toca lo cargado por el Dashboard).
    function avisoTexto(e) {
        const jor = JORNADA[e.jornada] ? ` (${JORNADA[e.jornada]})` : '';
        if (e.tipo === 'administrativo') return `Administrativo${jor} · la clase la hizo un colega`;
        if (e.tipo === 'licencia') return 'Licencia médica';
        if (esVacaciones(e)) return String(e.titulo).trim();
        return 'Feriado' + (e.titulo ? ' · ' + String(e.titulo).trim() : '') + jor;
    }
    // OA: una sola respuesta para toda la bitácora, la misma del Dashboard (eventos + fuera del año escolar)
    const COPIA_MOTIVOS = 'profe_cal_motivos';
    function armarMotivo(d) {
        const lista = (d?.eventos || []).slice().sort(orden);
        return (iso, cid) => {
            const fa = fueraDeAnio(iso, d?.anios || []);
            if (fa) return { texto: fa.evento.titulo, nota: '', hayClase: false, fuera: true };
            const e = lista.find(e => cubre(e, iso) && (!e.contexto_id || !cid || e.contexto_id === cid) && afecta(e, cid || null));
            return e ? { texto: avisoTexto(e), nota: e.nota || '', hayClase: !!tipo(e.tipo).reemplazo, escribe: e.tipo === 'licencia',
                marca: e.tipo === 'licencia' ? 'licencia médica' : e.tipo === 'feriado' ? (esVacaciones(e) ? 'vacaciones' : 'feriado') : '' } : null;
        };
    }
    function motivosCopia() {
        try { return armarMotivo(JSON.parse(localStorage.getItem(COPIA_MOTIVOS))); } catch (_) { return () => null; }
    }
    async function motivos(cliente) {
        const c = cliente || sb;
        if (!c) return motivosCopia();
        try {
            const q = cols => c.from('calendario_eventos').select(cols).in('tipo', TIPOS.filter(t => t.sinClases).map(t => t.id));
            let [ev, an] = await Promise.all([q(COLS), c.from('libro_anios').select('anio, s1_inicio, s2_fin')]);
            if (ev.error && COLS !== COLS_BASE) ev = await q(COLS_BASE);
            if (ev.error || an.error) return motivosCopia();
            const d = { eventos: ev.data || [], anios: an.data || [] };
            try { localStorage.setItem(COPIA_MOTIVOS, JSON.stringify(d)); } catch (_) {}
            return armarMotivo(d);
        } catch (_) { return motivosCopia(); }
    }
    // Una clase vacía de un día sin clases (la sesión la crea sola el Dashboard con el horario)
    const claseVacia = E => E.tipo === 'clase' && !String(E.contenido || '').trim() && !(E.audios || []).length && !E.pendiente;
    const claseSobra = (E, motivo, cid) => claseVacia(E) && !!motivo(E.fecha, E.cid || E.ctx || cid)?.fuera;
    // OE: por qué no hubo clase, junto a la fecha; feriado y vacaciones sin nada escrito, en una sola línea
    function marcar(E, motivo, cid) {
        const m = E.tipo === 'clase' ? motivo(E.fecha, E.cid || E.ctx || cid) : null;
        E.marca = m?.marca || ''; E.marcaTexto = E.marca ? m.texto + (m.nota ? ' · ' + m.nota : '') : '';
        E.libre = !!E.marca && !m.escribe && claseVacia(E);
        return E;
    }
    const escHtml = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    const marcaHtml = E => E.marca ? ` <span class="cal-marca" title="${escHtml(E.marcaTexto)}">(${E.marca})</span>` : '';
    function estiloMarca() {
        if (document.getElementById('cal-aviso-estilo')) return;
        const st = document.createElement('style');
        st.id = 'cal-aviso-estilo';
        st.textContent = '.cal-aviso-clase{display:inline-block;margin:0 0 8px;font-size:13px;font-style:italic;color:#64748b;background:#f1f5f9;border-radius:6px;padding:3px 10px}'
            + '.cal-marca{font-style:italic;font-weight:400;font-size:min(.8em,17px);color:#64748b}'
            + '.cal-libre,.cal-libre .cal-marca{font-style:italic;font-weight:400;color:#64748b}.cal-libre .nom{color:inherit}.fila.cal-libre .cal-marca{font-size:inherit}';
        document.head.appendChild(st);
    }
    async function quitarSinClases(cliente, entradas, motivo, cid) {
        estiloMarca();
        entradas.forEach(E => marcar(E, motivo, cid));
        const sobran = entradas.filter(E => E.libre || claseSobra(E, motivo, cid));
        if (!sobran.length) return entradas;
        const { data, error } = await (cliente || sb).from('curso_archivos').select('sesion_id, contexto_id, fecha')
            .in('contexto_id', [...new Set(sobran.map(E => E.cid || E.ctx || cid))]);
        if (error) { sobran.forEach(E => { E.libre = false; }); return entradas; }      // sin saber si tiene fotos o archivos, no se esconde
        const con = E => (data || []).some(a => a.sesion_id ? a.sesion_id === E.sesionId
            : a.contexto_id === (E.cid || E.ctx || cid) && a.fecha === E.fecha);
        sobran.forEach(E => { if (E.libre && con(E)) E.libre = false; });
        const fuera = new Set(sobran.filter(E => !E.libre && !E.marca && !con(E)));
        return entradas.filter(E => !fuera.has(E));
    }
    async function avisosClases(cliente, items) {
        const c = cliente || sb;
        items = (items || []).filter(x => x && x.el && x.fecha);
        if (!c || !items.length) return;
        const motivo = await motivos(c);
        estiloMarca();
        items.forEach(x => {
            const sig = x.el.nextElementSibling;
            if (sig && sig.classList.contains('cal-aviso-clase')) sig.remove();
            const m = motivo(x.fecha, x.cid);
            if (!m || m.marca) return;      // OE: feriado, vacaciones y licencia ya van junto a la fecha
            const d = document.createElement('div');
            d.className = 'cal-aviso-clase';
            d.textContent = m.texto;
            if (m.nota) d.title = m.nota;
            x.el.insertAdjacentElement('afterend', d);
        });
    }

    window.Calendario = {
        TIPOS, tipo, texto, conectar, cargar, delDia, sinClases, buscarSinClases, editar, vacaciones, esVacaciones, emojiVacaciones, diaLibre,
        avisosClases, motivos, motivosCopia, claseSobra, quitarSinClases, marcar, marcaHtml,
        alCambiar: cb => oyentes.push(cb),
        get falta() { return falta; },
    };
})();
