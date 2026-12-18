// ═══════════════════════════════════════════════════════════════════════
// 🌱 EVALUACIÓN DOCENTE · Prueba: Temario, Problemas de aula y Pruebas anteriores (deuda NZ, pasos 2 y 3)
// Pruebas oficiales completas: cada pregunta es un recorte del PDF original, nada transcrito. Se responde, se ve la clave
// oficial, se marca para repasar y se anota. Temario oficial 2026 con su estado (Repasar / Lo sé) y una nota por tema, y las
// preguntas anteriores de cada tema (clasificación de Claude, el profe la cambia). Problemas de aula = las del Dominio 4.
// Datos: pruebas-datos.js y temas-datos.js; imágenes y audios en el depósito privado.
// Base: `evaluacion_docente`, una fila por pregunta (tipo 'pregunta', datos { preg, letra, repasar, tema }) y por tema
// (tipo 'tema', datos { tema, estado }), con la nota en contenido e identidad fija: dos equipos nunca crean dos filas de lo mismo.
// Va antes de reflexiones.js, que le pasa la base con Pruebas.iniciar().
// ═══════════════════════════════════════════════════════════════════════
window.Pruebas = (() => {
    const BUCKET = 'curso-archivos', CARPETA = 'evaluacion-docente/', BORRADOR = 'evdoc_preg:';
    const el = id => document.getElementById(id);
    const html = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    let sb, propios, estado, alCambiar, actual = null, cadena = Promise.resolve();
    // 'AAAA-NN' (pregunta) → { letra, repasar, tema, nota } · 'T1.1' (tema) → { estado, nota }; más updated_at, created_at, sucio, timer
    const R = new Map();

    const TEMAS = TEMARIO.flatMap(d => d.temas.map(t => ({ ...t, dom: d })));
    const tema = id => TEMAS.find(t => t.id === id);
    const esTema = k => k[0] === 'T';
    const clave = (p, n) => `${p.id}-${String(n).padStart(2, '0')}`;
    const uuid = k => esTema(k) ? `00000000-0000-4000-8001-0000000000${k.slice(1).replace('.', '')}` : `00000000-0000-4000-8000-${k.slice(0, 4)}000000${k.slice(5)}`;
    const de = k => { const p = PRUEBAS.find(x => x.id === k.slice(0, 4)), n = +k.slice(5); return { p, n, correcta: p.pauta[n - 1] }; };
    const todas = p => [...p.pauta].map((_, i) => clave(p, i + 1));
    const TODAS = PRUEBAS.flatMap(todas);
    const leer = k => R.get(k) || {};
    const temaDe = k => leer(k).tema || CLASIFICACION[k.slice(0, 4)][+k.slice(5) - 1];
    const deTema = id => TODAS.filter(k => temaDe(k) === id);
    const DE_AULA = id => id.startsWith('4.');
    const porRepasar = () => TODAS.filter(k => leer(k).repasar);
    const respondidas = ks => ks.filter(k => leer(k).letra).length;
    const sabidos = () => TEMAS.filter(t => leer('T' + t.id).estado === 'se').length;

    // ── Columna ──
    const filas = () => {
        const fila = (id, nom, n, dice) => `<button class="fila${actual === id || (id === 'temario' && actual?.startsWith('tema:')) ? ' activa' : ''}" data-prueba="${id}" title="${html(dice)}"><span class="nom">${html(nom)}</span><span class="n">${n}</span></button>`;
        const aula = TODAS.filter(k => DE_AULA(temaDe(k)));
        return '<h2>Prueba</h2>'
            + fila('temario', 'Temario', sabidos() ? `${sabidos()} de ${TEMAS.length}` : '', 'Temario oficial 2026, con las preguntas anteriores de cada tema')
            + fila('aula', 'Problemas de aula', respondidas(aula) ? `${respondidas(aula)} de ${aula.length}` : '', 'Las preguntas de enseñanza y aprendizaje (Dominio 4), de todas las pruebas')
            + fila('repasar', 'Para repasar', (porRepasar().length + TEMAS.filter(t => leer('T' + t.id).estado === 'repasar').length) || '', 'Los temas y las preguntas que marcaste')
            + '<h2>Pruebas anteriores</h2>' + PRUEBAS.map(p => {
                const r = respondidas(todas(p));
                return fila(p.id, p.nom, r ? `${r} de ${p.pauta.length}` : '', `Prueba ${p.nom} · ${p.pauta.length} preguntas`);
            }).join('');
    };

    // ── Página ──
    const filaTema = t => {
        const ks = deTema(t.id), e = leer('T' + t.id).estado, r = respondidas(ks);
        return `<button class="trow" data-tema="${t.id}"><span class="cod">${t.id}</span><span class="tnom">${html(t.nom)}</span>
            <span class="est${e ? ' ' + e : ''}">${e === 'se' ? 'Lo sé' : e === 'repasar' ? 'Repasar' : ''}</span>
            <span class="cuenta">${ks.length} preguntas${r ? ` · ${r} respondidas` : ''}</span></button>`;
    };
    async function abrir(id) {
        guardarTodo(); actual = id;
        const p = PRUEBAS.find(x => x.id === id);
        let ks = [], arriba = '', titulo;
        if (p) { titulo = `Prueba ${p.nom}`; ks = todas(p); }
        else if (id === 'temario') {
            titulo = 'Temario';
            arriba = '<p class="intro">Temario oficial 2026 de la prueba de Música, Educación Básica.</p>'
                + TEMARIO.map(d => `<h3 class="dom">Dominio ${d.n} · ${html(d.nom)}</h3>` + d.temas.map(t => filaTema({ ...t, dom: d })).join('')).join('');
        } else if (id.startsWith('tema:')) {
            const t = tema(id.slice(5)); ks = deTema(t.id);
            titulo = `${t.id} ${t.nom}`;
            arriba = `<button class="volver" data-prueba="temario">← Temario</button>
                <p class="intro">Dominio ${t.dom.n} · ${html(t.dom.nom)} · texto oficial</p>
                <ul class="puntos">${t.puntos.map(x => `<li>${html(x)}</li>`).join('')}</ul>
                <div class="testado" data-k="T${t.id}"><button data-est="repasar">Repasar</button><button data-est="se">Lo sé</button></div>
                <textarea class="nota" data-k="T${t.id}" rows="1" placeholder="Mi nota sobre este tema…" aria-label="Mi nota sobre este tema"></textarea>
                <h3 class="sub">Preguntas de pruebas anteriores · ${ks.length}<span class="quien">clasificadas por Claude</span></h3>`;
        } else if (id === 'aula') {
            titulo = 'Problemas de aula';
            ks = TEMAS.filter(t => DE_AULA(t.id)).flatMap(t => deTema(t.id));
            arriba = '<p class="intro">Preguntas de enseñanza y aprendizaje (Dominio 4), de todas las pruebas.</p>';
        } else {
            titulo = 'Para repasar'; ks = porRepasar();
            const ts = TEMAS.filter(t => leer('T' + t.id).estado === 'repasar');
            arriba = ts.length ? ts.map(filaTema).join('') + (ks.length ? '<h3 class="sub">Preguntas</h3>' : '') : '';
            if (!ks.length && !ts.length) arriba = '<p class="vacio">Aquí quedan los temas y las preguntas que marques con Repasar.</p>';
        }
        el('titulo').textContent = titulo;
        el('lista').innerHTML = arriba + (ks.length ? '<div class="nums"></div>' : '') + ks.map(armar).join('');
        if (id.startsWith('tema:')) pintarTema('T' + id.slice(5));
        ks.forEach(pintar); numeros();
        await Privados.preparar(BUCKET, ks.flatMap(k => [CARPETA + k + '.webp', de(k).p.audio.includes(de(k).n) ? CARPETA + k + '.mp3' : null]));
        if (actual !== id) return;
        el('lista').querySelectorAll('[data-src]').forEach(x => { x.src = Privados.url(BUCKET, CARPETA + x.dataset.src); });
    }
    const varias = () => !PRUEBAS.some(p => p.id === actual);
    function armar(k) {
        const { p, n } = de(k);
        return `<section class="preg" data-k="${k}" id="preg-${k}">
            ${varias() ? `<div class="de">Prueba ${html(p.nom)} · pregunta ${n} · <label>tema <select class="tema" aria-label="Tema de esta pregunta">${TEMAS.map(t => `<option value="${t.id}">${t.id} ${html(t.nom)}</option>`).join('')}</select></label><span class="quien">según Claude</span></div>` : ''}
            <img data-src="${k}.webp" loading="lazy" width="${p.ancho}" height="${p.alto[n - 1]}" alt="Pregunta ${n} de la prueba ${html(p.nom)}">
            ${p.audio.includes(n) ? `<audio controls preload="none" data-src="${k}.mp3"></audio>` : ''}
            ${p.sinAudio.includes(n) ? '<p class="sin">El audio de esta pregunta no está publicado.</p>' : ''}
            <div class="resp">${[...'ABCD'].map(l => `<button class="letra" data-l="${l}" aria-label="Alternativa ${l}">${l}</button>`).join('')}
                <span class="dice" role="status"></span><button class="otra">Responder de nuevo</button><button class="rep">Repasar</button></div>
            <textarea class="nota" rows="1" placeholder="Mi nota…" aria-label="Mi nota"></textarea></section>`;
    }
    const caja = k => el('preg-' + k);
    function pintar(k) {
        if (esTema(k)) { pintarTema(k); return; }
        const c = caja(k); if (!c) return;
        const r = leer(k), ok = de(k).correcta;
        c.querySelectorAll('.letra').forEach(b => {
            b.className = 'letra' + (r.letra ? (b.dataset.l === ok ? ' bien' : b.dataset.l === r.letra ? ' mal' : '') : '');
            b.disabled = !!r.letra;
        });
        c.querySelector('.dice').textContent = !r.letra ? '' : r.letra === ok ? 'Correcta' : `Correcta: ${ok}`;
        c.querySelector('.otra').classList.toggle('hay', !!r.letra);
        c.querySelector('.rep').classList.toggle('si', !!r.repasar);
        c.querySelector('.rep').setAttribute('aria-pressed', !!r.repasar);
        const s = c.querySelector('select.tema');
        if (s) { s.value = temaDe(k); c.querySelector('.de .quien').style.visibility = r.tema ? 'hidden' : ''; }
        notaAlDia(c.querySelector('.nota'), r.nota);
    }
    function pintarTema(k) {
        const z = el('lista').querySelector(`.testado[data-k="${k}"]`); if (!z) return;
        const e = leer(k).estado;
        z.querySelectorAll('[data-est]').forEach(b => { b.classList.toggle('si', b.dataset.est === e); b.setAttribute('aria-pressed', b.dataset.est === e); });
        notaAlDia(el('lista').querySelector(`textarea[data-k="${k}"]`), leer(k).nota);
    }
    function notaAlDia(t, v) {
        if (!t) return;
        if (document.activeElement !== t && t.value !== (v || '')) t.value = v || '';
        alto(t);
    }
    const alto = t => { t.style.height = 'auto'; t.style.height = t.scrollHeight + 2 + 'px'; };
    function numeros() {
        const z = el('lista').querySelector('.nums'); if (!z) return;
        z.innerHTML = [...el('lista').querySelectorAll('.preg')].map((c, i) => {
            const k = c.dataset.k, r = leer(k), { p, n, correcta } = de(k);
            return `<button data-ir="${k}" class="${r.letra ? (r.letra === correcta ? 'bien' : 'mal') : ''}${r.repasar ? ' rep' : ''}" title="${varias() ? `Prueba ${p.nom} · ` : ''}Pregunta ${n}">${varias() ? i + 1 : n}</button>`;
        }).join('');
    }

    // ── Acciones ──
    function clic(e) {
        const ir = e.target.closest('[data-ir]'); if (ir) { caja(ir.dataset.ir).scrollIntoView({ block: 'start' }); return; }
        const pr = e.target.closest('[data-prueba]'); if (pr) { irA(pr.dataset.prueba); return; }
        const tm = e.target.closest('[data-tema]'); if (tm) { irA('tema:' + tm.dataset.tema); return; }
        const es = e.target.closest('[data-est]');
        if (es) { const k = es.closest('.testado').dataset.k; cambiar(k, { estado: leer(k).estado === es.dataset.est ? null : es.dataset.est }); return; }
        const k = e.target.closest('.preg')?.dataset.k; if (!k) return;
        const l = e.target.closest('.letra');
        if (l) cambiar(k, { letra: l.dataset.l });
        else if (e.target.closest('.otra')) cambiar(k, { letra: null });
        else if (e.target.closest('.rep')) cambiar(k, { repasar: !leer(k).repasar });
    }
    const irA = async id => { await abrir(id); alCambiar(); el('principal').scrollTop = 0; };
    function cambiar(k, x) {
        const r = R.get(k) || {}; R.set(k, r);
        Object.assign(r, x, { sucio: true }); r.created_at ||= new Date().toISOString();
        aBorrador(k); pintar(k); numeros(); alCambiar(); estado('Sin guardar…');
        clearTimeout(r.timer); r.timer = setTimeout(() => guardar(k), 800);
    }

    // ── Guardar: primero en el equipo, después en la base ──
    const CAMPOS = ['letra', 'repasar', 'tema', 'estado', 'nota', 'created_at'];
    const aBorrador = k => {
        const r = leer(k), b = { base: r.updated_at }; CAMPOS.forEach(c => { b[c] = r[c]; });
        try { localStorage.setItem(BORRADOR + k, JSON.stringify(b)); return true; } catch (_) { return false; }
    };
    const fila = (k, r, ahora) => esTema(k)
        ? { id: uuid(k), tipo: 'tema', contenido: r.nota || '', datos: { tema: k.slice(1), estado: r.estado || null }, created_at: r.created_at, updated_at: ahora }
        : { id: uuid(k), tipo: 'pregunta', contenido: r.nota || '', datos: { preg: k, letra: r.letra || null, repasar: !!r.repasar, tema: r.tema || null }, created_at: r.created_at, updated_at: ahora };
    function guardar(k) {
        const r = leer(k); clearTimeout(r.timer);
        if (r.sucio) cadena = cadena.then(async () => {
            if (!r.sucio) return;
            r.sucio = false;
            const ahora = new Date().toISOString(); let error = null;
            propios.anotar(ahora); estado('Guardando…');
            try { ({ error } = await sb.from('evaluacion_docente').upsert(fila(k, r, ahora))); } catch (x) { error = x; }
            if (error) { r.sucio = true; estado(aBorrador(k) ? 'Quedó guardado en este equipo; se sube cuando haya conexión.' : 'No se pudo guardar. Copia tu texto antes de cerrar.', true); return; }
            r.updated_at = ahora;
            if (r.sucio) aBorrador(k); else { try { localStorage.removeItem(BORRADOR + k); } catch (_) {} }
            if (!pendiente()) estado('Guardado');
        }).catch(() => {});
        return cadena;
    }
    const guardarTodo = () => { [...R.keys()].forEach(guardar); return cadena; };
    const pendiente = () => [...R.values()].some(r => r.sucio);

    // ── Cargar y poner al día ──
    const claveDe = f => f.tipo === 'tema' ? (tema(f.datos?.tema) ? 'T' + f.datos.tema : null)
        : (f.datos?.preg && PRUEBAS.some(p => p.id === f.datos.preg.slice(0, 4)) ? f.datos.preg : null);
    function aplicar(f) {
        const k = claveDe(f), r = k && leer(k);
        if (!k || r.sucio || TiempoReal.mismaHora(r.updated_at, f.updated_at)) return;
        const t = esTema(k) ? el('lista').querySelector(`textarea[data-k="${k}"]`) : caja(k)?.querySelector('.nota');
        if (t && document.activeElement === t) { t.addEventListener('blur', () => setTimeout(() => aplicar(f), 100), { once: true }); return; }
        R.set(k, { ...f.datos, nota: f.contenido || '', created_at: f.created_at, updated_at: f.updated_at });
        pintar(k);
    }
    // Lo que quedó en este equipo sin subir manda; si la nota también cambió en otro equipo, quedan las dos.
    function sumarBorradores() {
        let ks = []; try { ks = Object.keys(localStorage).filter(x => x.startsWith(BORRADOR)); } catch (_) {}
        ks.forEach(x => {
            const k = x.slice(BORRADOR.length), r = leer(k); if (r.sucio) return;
            let b; try { b = JSON.parse(localStorage.getItem(x)); } catch (_) { return; }
            const otra = r.updated_at && !TiempoReal.mismaHora(b.base, r.updated_at) && r.nota && r.nota !== b.nota;
            const n = { updated_at: r.updated_at || b.base, sucio: true };
            CAMPOS.forEach(c => { n[c] = b[c]; });
            if (otra) n.nota = [r.nota, b.nota].filter(Boolean).join('\n\n');
            R.set(k, n);
            pintar(k);
        });
    }
    async function cargar() {
        let data = null, error = null;
        try { ({ data, error } = await sb.from('evaluacion_docente').select('id, tipo, contenido, datos, created_at, updated_at').in('tipo', ['pregunta', 'tema'])); } catch (x) { error = x; }
        if (!error) data.forEach(aplicar);
        sumarBorradores(); numeros(); alCambiar();
        if (actual === 'temario' || actual === 'repasar') abrir(actual);
        if (!error) guardarTodo();
        else if (actual) estado('No se pudo cargar lo que ya respondiste. Lo nuevo queda en este equipo.', true);
    }
    function iniciar(o) {
        ({ sb, propios, estado, alCambiar } = o);
        el('lista').addEventListener('click', clic);
        el('lista').addEventListener('input', e => {
            if (!e.target.matches('.nota') || !actual) return;
            alto(e.target); cambiar(e.target.dataset.k || e.target.closest('.preg').dataset.k, { nota: e.target.value });
        });
        el('lista').addEventListener('change', e => {
            if (!e.target.matches('select.tema')) return;
            const k = e.target.closest('.preg').dataset.k, v = e.target.value;
            cambiar(k, { tema: v === CLASIFICACION[k.slice(0, 4)][+k.slice(5) - 1] ? null : v });
        });
        // Un solo audio a la vez
        el('lista').addEventListener('play', e => el('lista').querySelectorAll('audio').forEach(a => { if (a !== e.target) a.pause(); }), true);
    }
    return { iniciar, cargar, filas, abrir, cerrar: () => { actual = null; }, aplicar: f => { aplicar(f); numeros(); alCambiar(); }, guardarTodo, pendiente,
        get actual() { return actual; },
        lugar: () => {
            const c = document.activeElement?.closest?.('.preg') || [...document.querySelectorAll('.preg')].find(x => x.getBoundingClientRect().bottom > innerHeight / 3);
            return [el('titulo').textContent, c && `pregunta ${c.dataset.k}`].filter(Boolean).join(' · ');
        } };
})();
