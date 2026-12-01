// ═══════════════════════════════════════════════════════════════════════
// comun/pedidos-cancion.js — 🙋 Canciones pedidas SIN CURSO (deuda GT, DECISIÓN del PO 2026-11-10)
// Una lista general, aparte de los pedidos de cada curso (que viven en la sesión del Entrenador).
// Se guardan como filas de `pendientes` con categoría 'pedido_cancion' del contexto General:
//   activo = pedida · completado = cargada en la Biblioteca · descartado = descartada.
// Uso:
//   PedidosCancion.crear(sb, 'Go away - Weezer')   → fila nueva (o lanza error)
//   PedidosCancion.listar(sb)                      → las pedidas (activas), de la más antigua a la más nueva
//   PedidosCancion.cargada(sb, id) · PedidosCancion.descartar(sb, id)
//   PedidosCancion.partes(texto)                   → { nombre, artista } (separados por " - ")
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
        const p = String(texto || '').trim().split(/\s+[-–—]\s+/);
        return { nombre: (p[0] || '').trim(), artista: p.slice(1).join(' - ').trim() };
    }
    async function crear(sb, texto) {
        const t = String(texto || '').replace(/\s+/g, ' ').trim();
        if (!t) throw new Error('Falta la canción');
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
    async function pedirDeGrupo(sb, { contextoId, ctxNombre, nombre, artista, pidio, cardId, grupoId }) {
        nombre = String(nombre || '').trim(); artista = String(artista || '').trim();
        if (!nombre && !artista) throw new Error('Falta la canción');
        const { data: ses, error } = await sb.from(PED_TABLA).select('id, pedidos').eq('contexto_id', contextoId).limit(1).maybeSingle();
        if (error) throw error;
        if (!ses) return crear(sb, [nombre, artista].filter(Boolean).join(' - ') + ` (${[ctxNombre, pidio].filter(Boolean).join(' · ')})`);
        const pedidos = Array.isArray(ses.pedidos) ? ses.pedidos : [];
        const pedido = { id: nid(), nombre, artista, pidio: pidio || '', url: '', fecha: new Date().toLocaleDateString('sv'),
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
    // Ventana para anotarla (página de reemplazo y grupos del Plan): canción y artista → pedirDeGrupo
    function ventana({ titulo, alGuardar }) {
        document.getElementById('pc-ventana')?.remove();
        const m = document.createElement('div');
        m.id = 'pc-ventana';
        m.style.cssText = 'position:fixed;inset:0;z-index:9500;background:rgba(15,23,42,.45);display:flex;align-items:center;justify-content:center';
        m.innerHTML = `<div style="background:#fff;border-radius:14px;width:min(440px,94vw);padding:18px 20px;display:flex;flex-direction:column;gap:12px;font-family:system-ui,sans-serif;color:#1e293b;box-shadow:0 20px 50px rgba(0,0,0,.25)">
            <div style="font-weight:800;font-size:1.1rem">🙋 Canción que pidió el grupo</div>
            <div style="font-size:.9rem;color:#64748b;margin-top:-6px">${String(titulo || '').replace(/</g, '&lt;')}</div>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:.8rem;font-weight:700;color:#64748b">Canción
                <input class="pc-nom" maxlength="120" autocomplete="off" style="font:inherit;font-size:1rem;font-weight:400;color:#1e293b;border:1px solid #cbd5e1;border-radius:8px;padding:9px 10px"></label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:.8rem;font-weight:700;color:#64748b">Artista
                <input class="pc-art" maxlength="120" autocomplete="off" style="font:inherit;font-size:1rem;font-weight:400;color:#1e293b;border:1px solid #cbd5e1;border-radius:8px;padding:9px 10px"></label>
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
            ocupado = true; err.textContent = ''; $('.pc-si').textContent = 'Anotando…';
            try { await alGuardar({ nombre, artista }); cerrar(); }
            catch (e) { err.textContent = 'No se pudo anotar. Revisa la conexión.'; ocupado = false; $('.pc-si').textContent = 'Anotar'; }
        };
        $('.pc-no').onclick = cerrar;
        $('.pc-si').onclick = guardar;
        m.addEventListener('mousedown', e => { if (e.target === m) cerrar(); });
        m.addEventListener('keydown', e => { e.stopPropagation(); if (e.key === 'Escape') cerrar(); if (e.key === 'Enter') guardar(); });
        $('.pc-nom').addEventListener('input', () => { err.textContent = ''; });
        setTimeout(() => $('.pc-nom').focus(), 30);
    }

    window.PedidosCancion = {
        CAT, crear, listar, partes, pedirDeGrupo, pendientesDeGrupos, alGrupo, ventana,
        cargada: (sb, id) => cerrar(sb, id, 'completado'),
        descartar: (sb, id) => cerrar(sb, id, 'descartado'),
    };
})();
