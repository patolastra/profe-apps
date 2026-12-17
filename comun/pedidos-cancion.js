// ═══════════════════════════════════════════════════════════════════════
// comun/pedidos-cancion.js — 🙋 Canciones pedidas SIN CURSO (deuda GT, DECISIÓN del PO 2026-11-10)
// Una lista general, aparte de los pedidos de cada curso (que viven en la sesión del Entrenador).
// Se guardan como filas de `pendientes` con categoría 'pedido_cancion' del contexto General:
//   activo = pedida · completado = cargada en la Biblioteca · descartado = descartada.
// Uso:
//   PedidosCancion.crear(sb, 'Go away - Weezer')   → fila nueva (o lanza error)
//   PedidosCancion.listar(sb)                      → las pedidas (activas), de la más antigua a la más nueva
//   PedidosCancion.cargada(sb, id) · PedidosCancion.descartar(sb, id)
//   PedidosCancion.partes(texto)                   → { nombre, artista, pidio, url } (1ª línea "canción - artista"; las demás, opcionales, "pidió: …" y "enlace: …")
//   PedidosCancion.abrir(sb, { curso } | { cursos, curso })  → 🙋 la ventana de pedir (deuda NY): con el curso fijo (Plan) o eligiéndolo (Biblioteca)
// Cada cambio se avisa por el canal 'profe-repertorio-pedidos' ({ tipo: 'generales' }).
// Lo usan: comun/anotar.js (/rep), LIBRO (grupos de trabajo) y REPERTORIO (página de pedidos).
// KH: también los pedidos de un grupo de trabajo (pedirDeGrupo · pendientesDeGrupos · alGrupo · ventana), en la página
// de reemplazo y en los grupos del Plan; van a los pedidos del curso, no a esta lista (salvo que el curso no tenga sesión).
// ═══════════════════════════════════════════════════════════════════════
(function () {
    'use strict';
    const CAT = 'pedido_cancion';
    let genId = null;
    const canal = 'BroadcastChannel' in window ? new BroadcastChannel('profe-repertorio-pedidos') : null;
    const avisar = () => { try { canal?.postMessage({ tipo: 'generales' }); } catch (_) {} };

    async function general(sb) {
        if (genId) return genId;
        const { data, error } = await sb.from('contextos').select('id').eq('nombre', 'GENERAL').maybeSingle();
        if (error) throw error;
        genId = data?.id || null;
        if (!genId) throw new Error('No encontré el contexto General');
        return genId;
    }
    function partes(texto) {
        const [linea, ...resto] = String(texto || '').trim().split('\n');
        const p = (' ' + linea).split(/\s+[-–—]\s+/);   // "- Artista" = solo el artista
        const extra = k => (resto.find(l => l.startsWith(k + ': ')) || '').slice(k.length + 2).trim();
        return { nombre: (p[0] || '').trim(), artista: p.slice(1).join(' - ').trim(), pidio: extra('pidió'), url: extra('enlace') };
    }
    const una = t => String(t || '').replace(/\s+/g, ' ').trim();
    async function crear(sb, texto, { pidio, url } = {}) {
        let t = una(texto);
        if (!t) throw new Error('Falta la canción');
        if (una(pidio)) t += '\npidió: ' + una(pidio);
        if (una(url)) t += '\nenlace: ' + una(url);
        const contexto_id = await general(sb);
        const { data, error } = await sb.from('pendientes')
            .insert({ contexto_id, sesion_id: null, categoria: CAT, texto: t, estado: 'activo' })
            .select('id, texto, created_at').single();
        if (error) throw error;
        avisar();
        return data;
    }
    async function listar(sb) {
        const { data, error } = await sb.from('pendientes').select('id, texto, created_at')
            .eq('categoria', CAT).eq('estado', 'activo').order('created_at');
        if (error) throw error;
        return data || [];
    }
    async function cerrar(sb, id, estado) {
        const cambios = { estado };
        if (estado === 'completado') cambios.completado_en = new Date().toISOString();
        const { error } = await sb.from('pendientes').update(cambios).eq('id', id);
        if (error) throw error;
        avisar();
    }

    // ── 🙋 Canción pedida por un grupo de trabajo (deuda KH, 2026-11-30) ──
    // Va a los pedidos de la sesión del curso en el Entrenador (`repertorio_sesiones_entrenamiento.pedidos`) con la
    // actividad y el grupo (`card_id`, `grupo_id`): al cargarla en la Biblioteca se suma sola al repertorio del grupo
    // (`alGrupo`). Sin sesión del curso, va a la lista general sin curso, con el curso y el grupo en el texto.
    const PED_TABLA = 'repertorio_sesiones_entrenamiento';
    const nid = () => 'p' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
    // Enlace: sin "https://" se le agrega; solo http(s). '' = no sirve
    function enlace(u) {
        u = String(u || '').trim();
        if (!u) return '';
        if (!/^[a-z][a-z0-9+.-]*:/i.test(u)) u = 'https://' + u;
        try { const x = new URL(u); return /^https?:$/.test(x.protocol) && x.hostname.includes('.') ? u : ''; } catch (_) { return ''; }
    }
    // Sirve para un grupo (cardId + grupoId), para un curso (NY) o sin curso (contextoId vacío → lista general)
    async function pedir(sb, { contextoId, ctxNombre, nombre, artista, pidio, url, cardId, grupoId }) {
        nombre = String(nombre || '').trim(); artista = String(artista || '').trim();
        if (!nombre && !artista) throw new Error('Falta la canción');
        url = enlace(url);
        let ses = null;
        if (contextoId) {
            const { data, error } = await sb.from(PED_TABLA).select('id, pedidos').eq('contexto_id', contextoId).limit(1).maybeSingle();
            if (error) throw error;
            ses = data;
        }
        if (!ses) return crear(sb, nombre + (artista ? ' - ' + artista : ''), { pidio: [ctxNombre, pidio].filter(Boolean).join(' · '), url });
        const pedidos = Array.isArray(ses.pedidos) ? ses.pedidos : [];
        const pedido = { id: nid(), nombre, artista, pidio: pidio || '', url, fecha: new Date().toLocaleDateString('sv'),
            estado: 'pendiente', card_id: cardId || null, grupo_id: grupoId || null };
        pedidos.push(pedido);
        const { error: e2 } = await sb.from(PED_TABLA).update({ pedidos }).eq('id', ses.id);
        if (e2) throw e2;
        try { canal?.postMessage({ tipo: 'pedidos', sesionId: ses.id, pedidos }); } catch (_) {}
        return pedido;
    }
    // Pedidos aún sin cargar de los grupos de un curso → [{ id, nombre, artista, card_id, grupo_id }]
    async function pendientesDeGrupos(sb, contextoId) {
        const { data, error } = await sb.from(PED_TABLA).select('pedidos').eq('contexto_id', contextoId).limit(1).maybeSingle();
        if (error || !data) return [];
        return (Array.isArray(data.pedidos) ? data.pedidos : []).filter(p => p && p.estado === 'pendiente' && p.card_id && p.grupo_id);
    }
    // Al cargar la canción: se suma al repertorio del grupo (armado en la actividad o de una evaluación del Libro)
    async function alGrupo(sb, pedido, cancionId) {
        if (!pedido?.card_id || !pedido.grupo_id || !cancionId) return false;
        const { data: c, error } = await sb.from('plan_cards').select('id, grupos').eq('id', pedido.card_id).maybeSingle();
        if (error || !c) return false;
        if (Array.isArray(c.grupos)) {
            const gs = c.grupos.map(g => ({ ...g }));
            const g = gs.find(x => x.id === pedido.grupo_id);
            if (!g) return false;
            g.canciones = Array.isArray(g.canciones) ? g.canciones.slice() : [];
            if (!g.canciones.some(x => x.cancion_id === cancionId && !x.asset_id)) g.canciones.push({ cancion_id: cancionId });
            const { error: e2 } = await sb.from('plan_cards').update({ grupos: gs, updated_at: new Date().toISOString() }).eq('id', c.id);
            return !e2;
        }
        const { data: g, error: e3 } = await sb.from('libro_evaluacion_grupos').select('id, tipicos, cancion_id, tipico').eq('id', pedido.grupo_id).maybeSingle();
        if (e3 || !g) return false;
        const tip = Array.isArray(g.tipicos) ? g.tipicos.filter(x => x && (x.cancion_id || (x.texto || '').trim()))
            : g.cancion_id ? [{ cancion_id: g.cancion_id }] : (g.tipico || '').trim() ? [{ texto: g.tipico.trim() }] : [];
        if (!tip.some(x => x.cancion_id === cancionId)) tip.push({ cancion_id: cancionId });
        const { error: e4 } = await sb.from('libro_evaluacion_grupos').update({ tipicos: tip, cancion_id: null, tipico: null }).eq('id', g.id);
        return !e4;
    }
    // Ventana para anotarla. Página de reemplazo y grupos del Plan: canción y artista → pedirDeGrupo.
    // Con `completa` (NY, desde abrir): también quién la pidió, el enlace y —si vienen `cursos`— el curso.
    const esc = t => String(t || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
    const CAMPO = 'font:inherit;font-size:1rem;font-weight:400;color:#1e293b;background:#fff;border:1px solid #cbd5e1;border-radius:8px;padding:9px 10px;width:100%;box-sizing:border-box';
    const ROT = 'display:flex;flex-direction:column;gap:4px;font-size:.8rem;font-weight:700;color:#64748b';
    const campo = (rot, cls, max, extra = '') => `<label style="${ROT}">${rot}
                <input class="${cls}" aria-label="${rot}" maxlength="${max}" autocomplete="off" ${extra} style="${CAMPO}"></label>`;
    function ventana({ cabecera = '🙋 Canción que pidió el grupo', titulo, completa, cursos, curso, alGuardar }) {
        document.getElementById('pc-ventana')?.remove();
        const m = document.createElement('div');
        m.id = 'pc-ventana';
        m.style.cssText = 'position:fixed;inset:0;z-index:9500;background:rgba(15,23,42,.45);display:flex;align-items:center;justify-content:center';
        m.innerHTML = `<div style="background:#fff;border-radius:14px;width:min(440px,94vw);padding:18px 20px;display:flex;flex-direction:column;gap:12px;font-family:system-ui,sans-serif;color:#1e293b;box-shadow:0 20px 50px rgba(0,0,0,.25)">
            <div style="font-weight:800;font-size:1.1rem">${esc(cabecera)}</div>
            ${titulo ? `<div style="font-size:.9rem;color:#64748b;margin-top:-6px">${esc(titulo)}</div>` : ''}
            ${cursos ? `<select class="pc-cur" aria-label="Curso que la pidió" style="${CAMPO}"><option value="">🌐 Sin curso</option>${
                cursos.map(c => `<option value="${esc(c.id)}"${c.id === curso ? ' selected' : ''}>${esc(c.nombre)}</option>`).join('')}</select>` : ''}
            ${campo('Canción', 'pc-nom', 120)}
            ${campo('Artista', 'pc-art', 120)}
            ${completa ? campo('Quién la pidió (opcional)', 'pc-quien', 80) + campo('Enlace (opcional)', 'pc-url', 500) : ''}
            <div class="pc-err" style="color:#b91c1c;font-size:.85rem;min-height:1.1em"></div>
            <div style="display:flex;gap:8px;justify-content:flex-end">
                <button class="pc-no" style="font:inherit;font-weight:600;border:1px solid #cbd5e1;background:#fff;border-radius:8px;padding:8px 14px;cursor:pointer">Cancelar</button>
                <button class="pc-si" style="font:inherit;font-weight:700;border:none;background:#534ab7;color:#fff;border-radius:8px;padding:8px 16px;cursor:pointer">Anotar</button></div></div>`;
        document.body.appendChild(m);
        const $ = s => m.querySelector(s), err = $('.pc-err');
        const cerrar = () => m.remove();
        let ocupado = false;
        const guardar = async () => {
            if (ocupado) return;
            const nombre = $('.pc-nom').value.trim(), artista = $('.pc-art').value.trim();
            if (!nombre && !artista) { err.textContent = 'Escribe la canción o el artista.'; $('.pc-nom').focus(); return; }
            const pidio = completa ? $('.pc-quien').value.trim() : '', url = completa ? $('.pc-url').value.trim() : '';
            if (url && !enlace(url)) { err.textContent = 'Ese enlace no parece una dirección web.'; $('.pc-url').focus(); return; }
            ocupado = true; err.textContent = ''; $('.pc-si').textContent = 'Anotando…';
            try {
                const aviso = await alGuardar({ nombre, artista, pidio, url, curso: cursos ? $('.pc-cur').value : curso });
                if (typeof aviso !== 'string') { cerrar(); return; }
                err.style.color = '#15803d'; err.textContent = aviso; $('.pc-si').textContent = '✓ Anotada';   // se ve un momento y se cierra sola
                setTimeout(cerrar, 1300);
            }
            catch (e) { err.textContent = 'No se pudo anotar. Revisa la conexión.'; ocupado = false; $('.pc-si').textContent = 'Anotar'; }
        };
        $('.pc-no').onclick = cerrar;
        $('.pc-si').onclick = guardar;
        m.addEventListener('mousedown', e => { if (e.target === m) cerrar(); });
        m.addEventListener('keydown', e => { e.stopPropagation(); if (e.key === 'Escape') cerrar(); if (e.key === 'Enter') guardar(); });
        m.addEventListener('input', () => { if (!ocupado) err.textContent = ''; });
        setTimeout(() => $('.pc-nom').focus(), 30);
    }

    // 🙋 Pedir canción (deuda NY): `curso` { id, nombre } fijo, o `cursos` [{ id, nombre }] para elegir (curso = id elegido al abrir)
    function abrir(sb, { curso = null, cursos = null } = {}) {
        ventana({ cabecera: '🙋 Pedir canción' + (!cursos && curso ? ' · ' + curso.nombre : ''), completa: true, cursos,
            curso: cursos ? curso : curso?.id, alGuardar: async d => {
                const c = cursos ? cursos.find(x => x.id === d.curso) : curso;
                const r = await pedir(sb, { contextoId: c?.id, ctxNombre: c?.nombre, nombre: d.nombre, artista: d.artista, pidio: d.pidio, url: d.url });
                const enCurso = r && 'estado' in r;   // sin sesión del curso queda en la lista general, con el curso anotado
                return !c ? 'Quedó en los pedidos, sin curso.' : enCurso ? `Quedó en los pedidos de ${c.nombre}.`
                    : `Quedó en los pedidos sin curso, a nombre de ${c.nombre}.`;
            } });
    }

    window.PedidosCancion = {
        CAT, crear, listar, partes, abrir, pedir, pedirDeGrupo: pedir, pendientesDeGrupos, alGrupo, ventana,
        cargada: (sb, id) => cerrar(sb, id, 'completado'),
        descartar: (sb, id) => cerrar(sb, id, 'descartado'),
    };
})();
