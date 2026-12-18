// ═══════════════════════════════════════════════════════════════════════
// 🌱 EVALUACIÓN DOCENTE · Pruebas (deuda NZ, paso 2, 2026-12-17)
// Las pruebas oficiales completas: cada pregunta es un recorte del PDF original, nada transcrito. Se responde, se ve la
// clave oficial, se marca para repasar y se anota. Datos en pruebas-datos.js; imágenes y audios en el depósito privado.
// Cada pregunta contestada es una fila de `evaluacion_docente` (tipo 'pregunta', datos { preg, letra, repasar }, nota en
// contenido) con una identidad fija por pregunta: dos equipos nunca crean dos filas de la misma.
// Va antes de reflexiones.js, que le pasa la base con Pruebas.iniciar().
// ═══════════════════════════════════════════════════════════════════════
window.Pruebas = (() => {
    const BUCKET = 'curso-archivos', CARPETA = 'evaluacion-docente/', BORRADOR = 'evdoc_preg:';
    const el = id => document.getElementById(id);
    const html = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    let sb, propios, estado, alCambiar, actual = null, cadena = Promise.resolve();
    const R = new Map();        // '2024-42' → { letra, repasar, nota, updated_at, created_at, sucio, timer }

    const clave = (p, n) => `${p.id}-${String(n).padStart(2, '0')}`;
    const uuid = k => `00000000-0000-4000-8000-${k.slice(0, 4)}000000${k.slice(5)}`;
    const de = k => { const p = PRUEBAS.find(x => x.id === k.slice(0, 4)), n = +k.slice(5); return { p, n, correcta: p.pauta[n - 1] }; };
    const todas = p => [...p.pauta].map((_, i) => clave(p, i + 1));
    const leer = k => R.get(k) || {};
    const porRepasar = () => PRUEBAS.flatMap(todas).filter(k => leer(k).repasar);

    // ── Columna ──
    const filas = () => {
        const fila = (id, nom, n, dice) => `<button class="fila${actual === id ? ' activa' : ''}" data-prueba="${id}" title="${html(dice)}"><span class="nom">${html(nom)}</span><span class="n">${n}</span></button>`;
        return '<h2>Pruebas anteriores</h2>' + PRUEBAS.map(p => {
            const r = todas(p).filter(k => leer(k).letra).length;
            return fila(p.id, p.nom, r ? `${r} de ${p.pauta.length}` : '', `Prueba ${p.nom} · ${p.pauta.length} preguntas`);
        }).join('') + fila('repasar', 'Para repasar', porRepasar().length || '', 'Las preguntas que marcaste, de todas las pruebas');
    };

    // ── Página ──
    async function abrir(id) {
        guardarTodo(); actual = id;
        const p = PRUEBAS.find(x => x.id === id), ks = p ? todas(p) : porRepasar();
        el('titulo').textContent = p ? `Prueba ${p.nom}` : 'Para repasar';
        el('lista').innerHTML = (ks.length ? `<div class="nums"></div>` : '<p class="vacio">Aquí quedan las preguntas que marques con Repasar.</p>')
            + ks.map(armar).join('');
        ks.forEach(pintar); numeros();
        await Privados.preparar(BUCKET, ks.flatMap(k => [CARPETA + k + '.webp', de(k).p.audio.includes(de(k).n) ? CARPETA + k + '.mp3' : null]));
        if (actual !== id) return;
        el('lista').querySelectorAll('[data-src]').forEach(x => { x.src = Privados.url(BUCKET, CARPETA + x.dataset.src); });
    }
    function armar(k) {
        const { p, n } = de(k);
        return `<section class="preg" data-k="${k}" id="preg-${k}">
            ${actual === 'repasar' ? `<div class="de">Prueba ${html(p.nom)}</div>` : ''}
            <img data-src="${k}.webp" loading="lazy" width="${p.ancho}" height="${p.alto[n - 1]}" alt="Pregunta ${n} de la prueba ${html(p.nom)}">
            ${p.audio.includes(n) ? `<audio controls preload="none" data-src="${k}.mp3"></audio>` : ''}
            ${p.sinAudio.includes(n) ? '<p class="sin">El audio de esta pregunta no está publicado.</p>' : ''}
            <div class="resp">${[...'ABCD'].map(l => `<button class="letra" data-l="${l}" aria-label="Alternativa ${l}">${l}</button>`).join('')}
                <span class="dice" role="status"></span><button class="otra">Responder de nuevo</button><button class="rep">Repasar</button></div>
            <textarea class="nota" rows="1" placeholder="Mi nota…" aria-label="Mi nota"></textarea></section>`;
    }
    const caja = k => el('preg-' + k);
    function pintar(k) {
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
        const t = c.querySelector('.nota');
        if (document.activeElement !== t && t.value !== (r.nota || '')) t.value = r.nota || '';
        alto(t);
    }
    const alto = t => { t.style.height = 'auto'; t.style.height = t.scrollHeight + 2 + 'px'; };
    function numeros() {
        const z = el('lista').querySelector('.nums'); if (!z) return;
        z.innerHTML = [...el('lista').querySelectorAll('.preg')].map(c => {
            const k = c.dataset.k, r = leer(k), { n, correcta } = de(k);
            return `<button data-ir="${k}" class="${r.letra ? (r.letra === correcta ? 'bien' : 'mal') : ''}${r.repasar ? ' rep' : ''}" title="${actual === 'repasar' ? `Prueba ${de(k).p.nom} · ` : ''}Pregunta ${n}">${n}</button>`;
        }).join('');
    }

    // ── Acciones ──
    function clic(e) {
        const ir = e.target.closest('[data-ir]'); if (ir) { caja(ir.dataset.ir).scrollIntoView({ block: 'start' }); return; }
        const k = e.target.closest('.preg')?.dataset.k; if (!k) return;
        const l = e.target.closest('.letra');
        if (l) cambiar(k, { letra: l.dataset.l });
        else if (e.target.closest('.otra')) cambiar(k, { letra: null });
        else if (e.target.closest('.rep')) cambiar(k, { repasar: !leer(k).repasar });
    }
    function cambiar(k, x) {
        const r = R.get(k) || {}; R.set(k, r);
        Object.assign(r, x, { sucio: true }); r.created_at ||= new Date().toISOString();
        aBorrador(k); pintar(k); numeros(); alCambiar(); estado('Sin guardar…');
        clearTimeout(r.timer); r.timer = setTimeout(() => guardar(k), 800);
    }

    // ── Guardar: primero en el equipo, después en la base ──
    const aBorrador = k => { const r = leer(k); try { localStorage.setItem(BORRADOR + k, JSON.stringify({ letra: r.letra, repasar: r.repasar, nota: r.nota, created_at: r.created_at, base: r.updated_at })); return true; } catch (_) { return false; } };
    function guardar(k) {
        const r = leer(k); clearTimeout(r.timer);
        if (r.sucio) cadena = cadena.then(async () => {
            if (!r.sucio) return;
            r.sucio = false;
            const ahora = new Date().toISOString(); let error = null;
            propios.anotar(ahora); estado('Guardando…');
            try {
                ({ error } = await sb.from('evaluacion_docente').upsert({ id: uuid(k), tipo: 'pregunta', contenido: r.nota || '',
                    datos: { preg: k, letra: r.letra || null, repasar: !!r.repasar }, created_at: r.created_at, updated_at: ahora }));
            } catch (x) { error = x; }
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
    function aplicar(f) {
        const k = f.datos?.preg, r = leer(k);
        if (!k || !PRUEBAS.some(p => p.id === k.slice(0, 4)) || r.sucio || TiempoReal.mismaHora(r.updated_at, f.updated_at)) return;
        const t = caja(k)?.querySelector('.nota');
        if (t && document.activeElement === t) { t.addEventListener('blur', () => setTimeout(() => aplicar(f), 100), { once: true }); return; }
        R.set(k, { letra: f.datos.letra, repasar: f.datos.repasar, nota: f.contenido || '', created_at: f.created_at, updated_at: f.updated_at });
        pintar(k);
    }
    // Lo que quedó en este equipo sin subir manda en la respuesta; si la nota también cambió en otro equipo, quedan las dos.
    function sumarBorradores() {
        let ks = []; try { ks = Object.keys(localStorage).filter(x => x.startsWith(BORRADOR)); } catch (_) {}
        ks.forEach(x => {
            const k = x.slice(BORRADOR.length), r = leer(k); if (r.sucio) return;
            let b; try { b = JSON.parse(localStorage.getItem(x)); } catch (_) { return; }
            const otra = r.updated_at && !TiempoReal.mismaHora(b.base, r.updated_at) && r.nota && r.nota !== b.nota;
            R.set(k, { letra: b.letra, repasar: b.repasar, nota: otra ? [r.nota, b.nota].filter(Boolean).join('\n\n') : b.nota,
                created_at: b.created_at, updated_at: r.updated_at || b.base, sucio: true });
            pintar(k);
        });
    }
    async function cargar() {
        let data = null, error = null;
        try { ({ data, error } = await sb.from('evaluacion_docente').select('id, contenido, datos, created_at, updated_at').eq('tipo', 'pregunta')); } catch (x) { error = x; }
        if (!error) data.forEach(aplicar);
        sumarBorradores(); numeros(); alCambiar();
        if (!error) guardarTodo();
        else if (actual) estado('No se pudo cargar lo que ya respondiste. Lo nuevo queda en este equipo.', true);
    }
    function iniciar(o) {
        ({ sb, propios, estado, alCambiar } = o);
        el('lista').addEventListener('click', clic);
        el('lista').addEventListener('input', e => {
            if (!e.target.matches('.nota')) return;
            alto(e.target); cambiar(e.target.closest('.preg').dataset.k, { nota: e.target.value });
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
